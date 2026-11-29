const jwt = require("jsonwebtoken");
const { User, Role } = require("../models");
const { HttpError, asyncHandler } = require("../utils/http");
const authenticate = asyncHandler(async (req, res, next) => { const match = /^Bearer ([^ ]+)$/.exec(req.get("Authorization") || ""); if (!match) throw new HttpError(401, "Autenticación requerida"); let payload; try { payload = jwt.verify(match[1], process.env.JWT_SECRET, { algorithms: ["HS256"] }); } catch { throw new HttpError(401, "Token inválido o expirado"); } const user = await User.findByPk(payload.sub, { include: Role }); if (!user || !user.Role) throw new HttpError(401, "Usuario no autorizado"); req.user = user; next(); });
const authorize = (...roles) => (req, res, next) => { if (!req.user || !roles.includes(req.user.Role.nombre)) return next(new HttpError(403, "Permisos insuficientes")); next(); };
module.exports = { authenticate, authorize };
