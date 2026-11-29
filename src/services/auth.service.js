const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User, Role } = require("../models");
const { HttpError } = require("../utils/http");
const input = require("../validators/input");
async function register(body) { const { nombre, email, password } = input.credentials(body, true); if (await User.findOne({ where: { email } })) throw new HttpError(409, "El correo ya está registrado"); const role = await Role.findOne({ where: { nombre: "CUSTOMER" } }); if (!role) throw new HttpError(503, "El servicio de registro no está disponible"); try { const user = await User.create({ nombre, email, passwordHash: await bcrypt.hash(password, 12), RoleId: role.id }); return { id: user.id, nombre: user.nombre, email: user.email, Role: { id: role.id, nombre: role.nombre } }; } catch(e) { if (e.name === "SequelizeUniqueConstraintError") throw new HttpError(409, "El correo ya está registrado"); throw e; } }
async function login(body) { const { email, password } = input.credentials(body); const user = await User.scope("withPassword").findOne({ where: { email }, include: Role }); if (!user || !await bcrypt.compare(password, user.passwordHash)) throw new HttpError(401, "Credenciales incorrectas"); const token = jwt.sign({}, process.env.JWT_SECRET, { subject: String(user.id), expiresIn: process.env.JWT_EXPIRES_IN || "1h", algorithm: "HS256" }); return { token, user: { id: user.id, nombre: user.nombre, email: user.email, Role: { id: user.Role.id, nombre: user.Role.nombre } } }; }
module.exports = { register, login };
