import type { Flower } from "../types/flower";

const API_URL = "https://flower-delivery-5ahf.onrender.com/api";
  
export async function getFlowers(
  shopId?: number,
  sortBy: "price" | "date" = "price",
  order: "asc" | "desc" = "asc"
): Promise<Flower[]> {
  let url = `${API_URL}/flowers?sortBy=${sortBy}&order=${order}`;
  if (shopId) url += `&shopId=${shopId}`;
  
  console.log("Fetching URL:", url); // перевірка
  const res = await fetch(url);
  if (!res.ok) throw new Error("Не вдалося отримати список квітів");
  return res.json();
}


