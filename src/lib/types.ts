export type InventoryItem = {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  lastUpdated: Date;
};

export type Transaction = {
  id: string;
  itemId: string;
  userName: string;
  quantity: number;
  type: 'Delivery' | 'Usage' | 'Waste';
  timestamp: Date;
};
