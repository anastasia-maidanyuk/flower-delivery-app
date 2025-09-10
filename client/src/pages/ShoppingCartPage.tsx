/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, clearCart, updateQuantity, removeFromCart } from "../utils/cartStorage";
import { createOrder } from "../api/orders";
import type { CartItem } from "../utils/cartStorage";

export default function ShoppingCartPage() {
  const navigate = useNavigate();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // Завантажуємо корзину з localStorage
  useEffect(() => {
    setCart(getCart());
  }, []);

  // Оновлення кількості товару
  const handleQuantityChange = (id: number, quantity: number) => {
    if (quantity < 1) return;
    updateQuantity(id, quantity);
    setCart(getCart());
  };

  // Видалити товар
  const handleRemove = (id: number) => {
    removeFromCart(id);
    setCart(getCart());
  };

  // Підтвердити замовлення
 const handleSubmitOrder = async () => {
  if (!email || !phone || !address) return alert("Заповніть усі поля");
  if (cart.length === 0) return alert("Корзина порожня");

  try {
    const response = await createOrder({
      email,
      phone,
      address,
      items: cart,
    });

    console.log("Створене замовлення:", response);

    clearCart();

    // Редірект на сторінку деталей
    if (response.success && response.orderId) {
      navigate(`/orders/${response.orderId}`);
    } else {
      alert("Не вдалося створити замовлення");
    }
  } catch (err: any) {
    alert(err.message);
  }
};


  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <h1>Корзина</h1>
      {cart.length === 0 ? (
        <p>Корзина порожня</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {cart.map((item) => (
            <div key={item.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
              <h3>{item.name}</h3>
              <p>Ціна: {item.price} ₴</p>
              <p>
                Кількість:{" "}
                <input
                  type="number"
                  value={item.quantity}
                  min={1}
                  onChange={(e) => handleQuantityChange(item.id, Number(e.target.value))}
                />
              </p>
              <button onClick={() => handleRemove(item.id)}>Видалити</button>
            </div>
          ))}
          <h3>Всього: {totalPrice} ₴</h3>
        </div>
      )}

      <h2>Інформація для доставки</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="tel"
          placeholder="Телефон"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <input
          type="text"
          placeholder="Адреса доставки"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      <button
        onClick={handleSubmitOrder}
        style={{ marginTop: "20px", padding: "10px 20px", fontSize: "16px" }}
      >
        Підтвердити замовлення
      </button>
    </div>
  );
}
