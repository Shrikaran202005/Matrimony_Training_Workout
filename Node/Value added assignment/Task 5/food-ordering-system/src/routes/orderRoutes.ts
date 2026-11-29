import { Router } from 'express';
import {
  getOrders,
  createOrder,
  modifyOrder,
  cancelOrder
} from '../controllers/orderController';

const router = Router();

router.get('/', getOrders);
router.post('/', createOrder);
router.put('/:id', modifyOrder);
router.delete('/:id', cancelOrder);

export default router;