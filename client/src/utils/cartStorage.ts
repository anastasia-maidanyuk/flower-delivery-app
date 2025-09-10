import type { Flower } from "../types/flower";

/**
 * CartItem — це Flower + quantity + isFavorite + created_at
 * Ми не успадковуємо created_at напряму, щоб мати можливість зробити його опційним
 */
export interface CartItem extends Omit<Flower, "created_at"> {
  quantity: number;
  isFavorite?: boolean;
  created_at?: string | number | Date;
}

const CART_KEY = "cart";

/** Отримати корзину з localStorage */
export function getCart(): CartItem[] {
  const data = localStorage.getItem(CART_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

/** Зберегти корзину в localStorage */
export function saveCart(cart: CartItem[]): void {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/** Додати квітку в корзину */
export function addToCart(flower: Flower): void {
  const cart = getCart();
  const existing = cart.find((item) => item.id === flower.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      ...flower,
      quantity: 1,
      created_at: flower.created_at,
      isFavorite: false,
    });
  }

  saveCart(cart);
}

/** Оновити кількість товару в корзині */
export function updateQuantity(id: number, quantity: number): void {
  const cart = getCart().map((item) =>
    item.id === id ? { ...item, quantity } : item
  );
  saveCart(cart);
}

/** Видалити товар з корзини */
export function removeFromCart(id: number): void {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
}

/** Очистити корзину */
export function clearCart(): void {
  localStorage.removeItem(CART_KEY);
}
