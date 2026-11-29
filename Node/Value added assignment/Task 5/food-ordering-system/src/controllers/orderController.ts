import { Request, Response } from 'express';
import {
  getAllOrders,
  placeOrder,
  updateOrder,
  deleteOrder
} from '../services/orderServices';

export const getOrders = async (_req: Request, res: Response) => {
  try {
    const orders = await getAllOrders();
    res.status(200).json(orders);
  } catch {
    res.status(500).json({ error: 'Failed to load orders' });
  }
};

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { itemId, quantity } = req.body;
    if (!itemId || typeof quantity !== 'number' || quantity <= 0) {
      return res.status(400).json({ error: 'itemId and positive quantity are required' });
    }

    const created = await placeOrder(itemId, quantity);
    if (!created) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.status(201).json(created);
  } catch {
    res.status(500).json({ error: 'Failed to place order' });
  }
};

export const modifyOrder = async (req: Request, res: Response) => {
  try {
    const { quantity } = req.body;
    if (typeof quantity !== 'number' || quantity <= 0) {
      return res.status(400).json({ error: 'Positive quantity is required' });
    }

    const updated = await updateOrder(req.params.id, quantity);
    if (!updated) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.status(200).json(updated);
  } catch {
    res.status(500).json({ error: 'Failed to update order' });
  }
};

export const cancelOrder = async (req: Request, res: Response) => {
  try {
    const deleted = await deleteOrder(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.status(200).json({ message: 'Order cancelled successfully' });
  } catch {
    res.status(500).json({ error: 'Failed to cancel order' });
  }
};