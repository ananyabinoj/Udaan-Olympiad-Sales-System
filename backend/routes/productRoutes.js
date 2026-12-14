import express from 'express';
import { getProducts, createOrUpdateProduct, listAllProducts } from '../controllers/productController.js';

const router = express.Router();

router.get('/', getProducts);
router.post('/', createOrUpdateProduct);
router.get('/all', listAllProducts);

export default router;
