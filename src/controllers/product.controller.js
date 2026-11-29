const Product = require("../models/Product");

function handleError(res, error, message) {
  const validationError = error.name === "SequelizeValidationError";
  console.error(message, error.name);
  return res.status(validationError ? 400 : 500).json({
    success: false,
    message: validationError ? "Datos de producto invalidos" : message,
    data: null,
  });
}

function productValues(body = {}) {
  const values = {};
  for (const field of ["nombre", "precio", "descripcion"]) {
    if (Object.prototype.hasOwnProperty.call(body, field)) values[field] = body[field];
  }
  return values;
}

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json({ success: true, message: "Productos obtenidos correctamente", data: products });
  } catch (error) {
    handleError(res, error, "Error al obtener productos");
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Producto no encontrado", data: null });
    res.json({ success: true, message: "Producto obtenido correctamente", data: product });
  } catch (error) {
    handleError(res, error, "Error al obtener producto");
  }
};

exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(productValues(req.body));
    res.status(201).json({ success: true, message: "Producto creado correctamente", data: product });
  } catch (error) {
    handleError(res, error, "Error al crear producto");
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Producto no encontrado", data: null });
    await product.update(productValues(req.body));
    res.json({ success: true, message: "Producto actualizado correctamente", data: product });
  } catch (error) {
    handleError(res, error, "Error al actualizar producto");
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Producto no encontrado", data: null });
    await product.destroy();
    res.json({ success: true, message: "Producto eliminado correctamente", data: null });
  } catch (error) {
    handleError(res, error, "Error al eliminar producto");
  }
};
