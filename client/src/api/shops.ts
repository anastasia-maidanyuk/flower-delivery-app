import type { Shop } from "../types/shop";

const API_URL = "/api";  // Використовуємо відносний шлях

export async function getShops(): Promise<Shop[]> {
  const res = await fetch(`${API_URL}/shops`);

  if (!res.ok) {
    throw new Error("Не вдалося отримати список магазинів");
  }

  return res.json();
}