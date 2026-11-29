import path from 'path';
import { MenuItem } from '../models/MenuItem';
import { readJsonFile } from '../utils/fileHandler';

const MENU_FILE = path.join(__dirname, '../data/menu.json');

export const getAllMenuItems = async (): Promise<MenuItem[]> => {
  return await readJsonFile<MenuItem[]>(MENU_FILE);
};

export const getMenuItemById = async (id: string): Promise<MenuItem | undefined> => {
  const items = await getAllMenuItems();
  return items.find((item) => item.id === id);
};

export const filterMenuByCategory = async (category: string): Promise<MenuItem[]> => {
  const items = await getAllMenuItems();
  const target = category.trim().toLowerCase();
  return items.filter((item) => item.category.toLowerCase() === target);
};