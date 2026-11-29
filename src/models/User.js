const { DataTypes } = require("sequelize");
const db = require("../config/database");
module.exports = db.define("User", { nombre: { type: DataTypes.STRING, allowNull: false }, email: { type: DataTypes.STRING, allowNull: false, unique: true }, passwordHash: { type: DataTypes.STRING, allowNull: false } }, { tableName: "users", defaultScope: { attributes: { exclude: ["passwordHash"] } }, scopes: { withPassword: { attributes: {} } } });
