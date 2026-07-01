import { Router } from 'express';
import * as ProductsController from '../controllers/products.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', ProductsController.getAllProducts);
router.get('/:id', ProductsController.getProductById);

router.post('/create', verifyToken, ProductsController.createProduct);
router.delete('/:id', verifyToken, ProductsController.deleteProduct);

export default router;
