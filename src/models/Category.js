const { DataTypes } = require("sequelize");
const db = require("../config/database");
module.exports = db.define("Category", { nombre: { type: DataTypes.STRING, allowNull: false, unique: true }, descripcion: DataTypes.TEXT }, { tableName: "categories" });
