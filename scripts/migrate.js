require("dotenv").config();
const { DataTypes } = require("sequelize");
const db = require("../src/config/database");
const { Role, User, Category } = require("../src/models");
async function migrate() {
 await db.authenticate();
 await Role.sync(); await Category.sync(); await User.sync();
 const qi = db.getQueryInterface();
 const columns = await qi.describeTable("products");
 if (!columns.CategoryId) await qi.addColumn("products", "CategoryId", { type: DataTypes.INTEGER, allowNull: true });
 if (!columns.ImageUrl) await qi.addColumn("products", "ImageUrl", { type: DataTypes.STRING(2048), allowNull: true });
 const keys = await qi.getForeignKeyReferencesForTable("products");
 const existing = keys.filter(k => k.columnName === "CategoryId");
 if (existing.length && !existing.some(k => String(k.referencedTableName).toLowerCase() === "categories" && k.referencedColumnName === "id")) throw new Error("CategoryId tiene una referencia incompatible");
 if (!existing.length) await qi.addConstraint("products", { fields: ["CategoryId"], type: "foreign key", name: "products_category_fk", references: { table: "categories", field: "id" }, onDelete: "RESTRICT", onUpdate: "CASCADE" });
 console.log("Migración completada");
}
migrate().catch(e => { console.error("Migración no completada:", e.name, e.message); process.exitCode = 1; }).finally(() => db.close());
