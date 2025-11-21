import type { InventoryItem, Transaction } from './types';

export const inventoryItems: InventoryItem[] = [
  { id: 'item-1', name: 'Tomatoes', quantity: 50, unit: 'kg', lastUpdated: new Date('2023-10-27T10:00:00Z') },
  { id: 'item-2', name: 'Pizza Dough', quantity: 25, unit: 'kg', lastUpdated: new Date('2023-10-27T11:00:00Z') },
  { id: 'item-3', name: 'Mozzarella', quantity: 30, unit: 'kg', lastUpdated: new Date('2023-10-27T09:30:00Z') },
  { id: 'item-4', name: 'Olive Oil', quantity: 15, unit: 'liters', lastUpdated: new Date('2023-10-26T14:00:00Z') },
  { id: 'item-5', name: 'Basil', quantity: 5, unit: 'kg', lastUpdated: new Date('2023-10-27T10:30:00Z') },
  { id: 'item-6', name: 'Flour', quantity: 100, unit: 'kg', lastUpdated: new Date('2023-10-25T08:00:00Z') },
  { id: 'item-7', name: 'Red Wine', quantity: 40, unit: 'bottles', lastUpdated: new Date('2023-10-24T18:00:00Z') },
  { id: 'item-8', name: 'Onions', quantity: 20, unit: 'kg', lastUpdated: new Date('2023-10-27T11:30:00Z') },
];

export const transactions: Transaction[] = [
  { id: 'txn-1', itemId: 'item-1', userName: 'Sanjeev', quantity: 10, type: 'Usage', timestamp: new Date('2023-10-27T10:00:00Z') },
  { id: 'txn-2', itemId: 'item-2', userName: 'Mei', quantity: 5, type: 'Usage', timestamp: new Date('2023-10-27T11:00:00Z') },
  { id: 'txn-3', itemId: 'item-3', userName: 'Sanjeev', quantity: 5, type: 'Usage', timestamp: new Date('2023-10-27T09:30:00Z') },
  { id: 'txn-4', itemId: 'item-6', userName: 'Carlos', quantity: 50, type: 'Delivery', timestamp: new Date('2023-10-25T08:00:00Z') },
  { id: 'txn-5', itemId: 'item-5', userName: 'Mei', quantity: 1, type: 'Waste', timestamp: new Date('2023-10-27T10:30:00Z') },
  { id: 'txn-6', itemId: 'item-7', userName: 'Carlos', quantity: 10, type: 'Delivery', timestamp: new Date('2023-10-24T18:00:00Z') },
  { id: 'txn-7', itemId: 'item-8', userName: 'Sanjeev', quantity: 2, type: 'Usage', timestamp: new Date('2023-10-27T11:30:00Z') },
  { id: 'txn-8', itemId: 'item-1', userName: 'Mei', quantity: 20, type: 'Delivery', timestamp: new Date('2023-10-27T09:00:00Z') },
];
