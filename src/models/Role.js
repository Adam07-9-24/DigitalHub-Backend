const { DataTypes } = require("sequelize");
const db = require("../config/database");
module.exports = db.define("Role", { nombre: { type: DataTypes.STRING, allowNull: false, unique: true } }, { tableName: "roles" });
