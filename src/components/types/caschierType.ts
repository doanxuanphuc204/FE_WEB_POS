export enum ETypeOrder {
  cooking = "cooking",
  delivered = "delivered",
}
export type Order = {
  id: string;
  name: string;
  itemsCount: number;
  table: string;
  orderDetail: string;
  status: ETypeOrder;
};
