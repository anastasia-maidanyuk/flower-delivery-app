export interface Flower {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  imageurl: any;
  created_at: string | number | Date;
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  shop_id?: number;
}
