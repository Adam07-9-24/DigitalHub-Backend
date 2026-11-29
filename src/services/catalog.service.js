const { Product, Category } = require("../models");
const { HttpError } = require("../utils/http");
const v = require("../validators/input");
const include = [{ model: Category }];
async function get(model, id, options = {}) { const row = await model.findByPk(v.id(id), options); if (!row) throw new HttpError(404, "Registro no encontrado"); return row; }
async function categoryExists(id) { if (id !== undefined && id !== null && !await Category.findByPk(id)) throw new HttpError(400, "La categoría no existe"); }
module.exports = {
 listProducts: async query => Product.findAll({ include, ...(query.categoryId === undefined ? {} : { where: { CategoryId: v.id(query.categoryId, "Categoría") } }) }),
 getProduct: id => get(Product, id, { include }),
 createProduct: async body => { const values = v.product(body); await categoryExists(values.CategoryId); const row = await Product.create(values); return get(Product, row.id, { include }); },
 updateProduct: async (id, body) => { const values = v.product(body, true); await categoryExists(values.CategoryId); const row = await get(Product, id); await row.update(values); return get(Product, row.id, { include }); },
 deleteProduct: async id => { const row = await get(Product, id); await row.destroy(); },
 listCategories: () => Category.findAll(), getCategory: id => get(Category, id),
 createCategory: body => Category.create(v.category(body)), updateCategory: async (id, body) => { const row = await get(Category, id); return row.update(v.category(body, true)); },
 deleteCategory: async id => { const row = await get(Category, id); if (await Product.count({ where: { CategoryId: row.id } })) throw new HttpError(409, "No se puede eliminar una categoría con productos asociados"); try { await row.destroy(); } catch(e) { if(e.name === "SequelizeForeignKeyConstraintError") throw new HttpError(409, "No se puede eliminar una categoría con productos asociados"); throw e; } },
};
