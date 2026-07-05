export interface InventoryItem {
  productId: string;
  productName: string;
  quantityAvailable: number;
  quantityReserved: number;
  warehouseLocation: string;
  lastUpdated: string;
}
