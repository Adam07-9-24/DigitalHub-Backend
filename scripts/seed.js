require("dotenv").config();
const bcrypt = require("bcryptjs");
const { Op } = require("sequelize");
const db = require("../src/config/database");
const { Role, User, Category, Product } = require("../src/models");
const { credentials } = require("../src/validators/input");
async function seed() {
 const accounts = [["ADMIN", process.env.SEED_ADMIN_EMAIL, process.env.SEED_ADMIN_PASSWORD], ["CUSTOMER", process.env.SEED_CUSTOMER_EMAIL, process.env.SEED_CUSTOMER_PASSWORD]];
 if (accounts.some(([,email,password]) => !email || !password)) throw new Error("Configura los correos y contraseñas SEED_ADMIN y SEED_CUSTOMER antes de ejecutar el seed");
 const validated = accounts.map(([role,email,password]) => ({ role, ...credentials({ nombre: role, email, password }, true) }));
 if (validated[0].email === validated[1].email) throw new Error("Los usuarios de demostración deben tener correos diferentes");
 await db.transaction(async transaction => {
  const roles = {}; for (const nombre of ["ADMIN", "CUSTOMER"]) [roles[nombre]] = await Role.findOrCreate({where:{nombre},defaults:{nombre},transaction});
  const definitions = [["Laptops",["laptop", "notebook"]],["Smartphones",["iphone", "smartphone", "galaxy"]],["Audio",["audifono", "audífono", "auricular", "audio"]],["Accesorios",["teclado", "mouse", "ratón"]],["Monitores",["monitor"]],["Almacenamiento",["ssd", "almacenamiento"]]];
  for (const [nombre, terms] of definitions) { const [category] = await Category.findOrCreate({where:{nombre},defaults:{nombre},transaction}); for (const term of terms) await Product.update({CategoryId:category.id},{where:{CategoryId:null,nombre:{[Op.like]:`%${term}%`}},transaction}); }
  for (const account of validated) { const existing = await User.findOne({where:{email:account.email},include:Role,transaction}); if (existing) { if (existing.Role?.nombre !== account.role) throw new Error("Un correo de seed ya existe con otro rol"); continue; } await User.create({nombre:account.nombre,email:account.email,passwordHash:await bcrypt.hash(account.password,12),RoleId:roles[account.role].id},{transaction}); }
 });
 console.log("Datos iniciales preparados");
}
seed().catch(e => {console.error("Seed no completado:", e.name, e.message);process.exitCode=1;}).finally(()=>db.close());
