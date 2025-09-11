import type { Shop } from "../types/shop";

const API_URL = "https://flower-delivery-5ahf.onrender.com/api";

export async function getShops(): Promise<Shop[]> {
  const res = await fetch(`${API_URL}/shops`);

  if (!res.ok) {
    throw new Error("Не вдалося отримати список магазинів");
  }

  return res.json();
}