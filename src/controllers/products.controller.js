import { ProductsService } from '../services/products.service.js';

export const getAllProducts = async (req, res) => {
  const products = await ProductsService.getAllProducts();
  res.json(products);
};

export const getProductById = async (req, res) => {
  const { id } = req.params;
  const product = await ProductsService.getProductById(id);
  res.json(product);
};

export const createProduct = async (req, res) => {
  const newProduct = await ProductsService.createProduct(req.body);
  res.status(201).json({ message: 'Producto creado exitosamente', product: newProduct });
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  await ProductsService.deleteProduct(id);
  res.json({ message: `Producto con ID ${id} eliminado exitosamente` });
};
