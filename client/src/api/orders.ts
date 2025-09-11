import type { Order } from "../types/order";
import type { CartItem } from "../utils/cartStorage";

const API_URL = "https://flower-delivery-5ahf.onrender.com/api";

export async function createOrder(
  order: Omit<Order, "id"> & { items: CartItem[] }
): Promise<{ success: boolean; orderId?: number; errors?: Record<string, string>; message?: string }> {
  const orderData = {
    email: order.email,
    phone: order.phone,
    address: order.address,
    created_at: new Date().toISOString(),
    items: order.items.map((item) => ({
      flower_id: item.id,
      quantity: item.quantity,
    })),
  };

  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData),
  });

  const data = await res.json();

  if (!res.ok || !data.success) {
    // Повертаємо помилки бекенду, якщо вони є
    return {
      success: false,
      errors: data.errors || {},
      message: data.message || "Помилка при створенні замовлення",
    };
  }

  return {
    success: true,
    orderId: data.orderId,
  };
}
