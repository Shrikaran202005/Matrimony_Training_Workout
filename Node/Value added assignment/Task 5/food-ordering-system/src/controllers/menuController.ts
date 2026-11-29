import { Request, Response } from 'express';
import {
  getAllMenuItems,
  getMenuItemById,
  filterMenuByCategory
} from '../services/menuServices';

export const getMenu = async (req: Request, res: Response) => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const items = category ? await filterMenuByCategory(category) : await getAllMenuItems();
    res.status(200).json(items);
  } catch {
    res.status(500).json({ error: 'Failed to load menu items' });
  }
};

export const getMenuById = async (req: Request, res: Response) => {
  try {
    const item = await getMenuItemById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Menu item not found' });
    }
    res.status(200).json(item);
  } catch {
    res.status(500).json({ error: 'Failed to load menu item' });
  }
};