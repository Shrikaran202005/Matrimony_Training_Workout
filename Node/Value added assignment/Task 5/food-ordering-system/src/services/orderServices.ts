import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { Order } from '../models/Order';
import { getMenuItemById } from './menuServices';
import { readJsonFile, writeJsonFile } from '../utils/fileHandler';

const ORDERS_FILE = path.join(__dirname, '../data/orders.json');

export const getAllOrders = async (): Promise<Order[]> => {
  return await readJsonFile<Order[]>(ORDERS_FILE);
};

export const placeOrder = async (itemId: string, quantity: number): Promise<Order | null> => {
  if (!itemId || quantity <= 0) {
    return null;
  }

  const menuItem = await getMenuItemById(itemId);
  if (!menuItem) {
    return null;
  }

  const orders = await getAllOrders();
  const newOrder: Order = {
    orderId: uuidv4(),
    itemId: menuItem.id,
    quantity,
    totalPrice: menuItem.price * quantity
  };

  orders.push(newOrder);
  await writeJsonFile(ORDERS_FILE, orders);
  return newOrder;
};

export const updateOrder = async (orderId: string, quantity: number): Promise<Order | null> => {
  if (quantity <= 0) {
    return null;
  }

  const orders = await getAllOrders();
  const orderIndex = orders.findIndex((order) => order.orderId === orderId);
  if (orderIndex === -1) {
    return null;
  }

  const menuItem = await getMenuItemById(orders[orderIndex].itemId);
  if (!menuItem) {
    return null;
  }

  orders[orderIndex].quantity = quantity;
  orders[orderIndex].totalPrice = menuItem.price * quantity;

  await writeJsonFile(ORDERS_FILE, orders);
  return orders[orderIndex];
};

export const deleteOrder = async (orderId: string): Promise<boolean> => {
  const orders = await getAllOrders();
  const remainingOrders = orders.filter((order) => order.orderId !== orderId);

  if (remainingOrders.length === orders.length) {
    return false;
  }

  await writeJsonFile(ORDERS_FILE, remainingOrders);
  return true;
};