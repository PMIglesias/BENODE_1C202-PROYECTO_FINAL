import { ProductModel } from '../models/product.model.js';

export class ProductsService {
  static async getAllProducts() {
    return await ProductModel.getAll();
  }

  static async getProductById(id) {
    const product = await ProductModel.getById(id);
    if (!product) {
      throw { status: 404, message: 'Producto no encontrado' };
    }
    return product;
  }

  static async createProduct(data) {
    if (!data.title || !data.price) {
      throw { status: 400, message: 'Datos incompletos. Se requiere title y price.' };
    }
    return await ProductModel.create(data);
  }

  static async deleteProduct(id) {
    const product = await ProductModel.getById(id);
    if (!product) {
      throw { status: 404, message: 'Producto no encontrado' };
    }
    return await ProductModel.delete(id);
  }
}
