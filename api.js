const path = require('path');
const Products = require('./product');
const autoCatch = require('./lib/auto-catch');

function handleRoot(req, res) {
  res.sendFile(path.join(__dirname, '/index.html'));
}

async function listProducts(req, res) {
  const { offset = 0, limit = 25, tag } = req.query;
  const result = await Products.list({
    offset: Number(offset),
    limit: Number(limit),
    tag
  });
  res.json(result);
}

async function getProduct(req, res, next) {
  const { id } = req.params;
  const product = await Products.get(id);
  if (!product) return next();
  res.json(product);
}

async function createProduct(req, res) {
  const payload = req.body;
  console.log('Creating product (placeholder):', payload);
  res.status(201).json({ message: 'Product created (placeholder)', product: payload });
}

async function updateProduct(req, res) {
  const { id } = req.params;
  const payload = req.body;
  console.log(`Updating product ${id} (placeholder):`, payload);
  res.status(200).json({ message: `Product ${id} updated (placeholder)` });
}

async function deleteProduct(req, res) {
  const { id } = req.params;
  console.log(`Deleting product ${id} (placeholder)`);
  res.status(202).json({ message: `Product ${id} deleted (placeholder)` });
}

module.exports = autoCatch({
  handleRoot,
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
});
