import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, clearCart, updateQuantity, removeFromCart } from "../utils/cartStorage";
import { createOrder } from "../api/orders";
import type { CartItem } from "../utils/cartStorage";
import "../styles/CartPage.scss";

export default function CartPage() {
  const navigate = useNavigate();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [errors, setErrors] = useState<{ email?: string; phone?: string; address?: string }>({});

  useEffect(() => {
    setCart(getCart());
  }, []);

  const handleQuantityChange = (id: number, quantity: number) => {
    if (quantity < 1) return;
    updateQuantity(id, quantity);
    setCart(getCart());
  };

  const handleRemove = (id: number) => {
    removeFromCart(id);
    setCart(getCart());
  };

  // Локальна валідація всієї форми
  const validateForm = (): boolean => {
    const newErrors: { email?: string; phone?: string; address?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?\d{9,12}$/;

    if (!email) newErrors.email = "Email обов'язковий";
    else if (!emailRegex.test(email)) newErrors.email = "Введіть коректний email";

    if (!phone) newErrors.phone = "Телефон обов'язковий";
    else if (!phoneRegex.test(phone)) newErrors.phone = "Введіть коректний номер телефону (9-12 цифр)";

    if (!address) newErrors.address = "Адреса обов'язкова";
    else if (address.trim().length < 5) newErrors.address = "Адреса занадто коротка (мінімум 5 символів)";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Валідація конкретного поля при onBlur
  const handleBlur = (field: "email" | "phone" | "address") => {
    const newErrors = { ...errors };

    if (field === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) newErrors.email = "Email обов'язковий";
      else if (!emailRegex.test(email)) newErrors.email = "Введіть коректний email";
      else delete newErrors.email;
    }

    if (field === "phone") {
      const phoneRegex = /^\+?\d{9,12}$/;
      if (!phone) newErrors.phone = "Телефон обов'язковий";
      else if (!phoneRegex.test(phone)) newErrors.phone = "Введіть коректний номер телефону (9-12 цифр)";
      else delete newErrors.phone;
    }

    if (field === "address") {
      if (!address) newErrors.address = "Адреса обов'язкова";
      else if (address.trim().length < 5) newErrors.address = "Адреса занадто коротка (мінімум 5 символів)";
      else delete newErrors.address;
    }

    setErrors(newErrors);
  };

  // Сабміт з обробкою помилок бекенду
  const handleSubmitOrder = async () => {
    if (cart.length === 0) {
      alert("Корзина порожня");
      return;
    }

    if (!validateForm()) return;

    try {
      const response = await createOrder({ email, phone, address, items: cart });

      if (!response.success) {
        if (response.errors) setErrors(response.errors);
        else alert(response.message || "Помилка при створенні замовлення");
        return;
      }

      clearCart();
      navigate(`/orders/${response.orderId}`);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      alert(err.message || "Помилка сервера");
    }
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-page">
      <h1>Корзина</h1>
      {cart.length === 0 ? (
        <p className="empty-cart">Корзина порожня</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <span className="item-name">{item.name}</span>{" "}
                  <span className="item-price">{item.price} ₴</span>
                </div>
                <div className="item-controls">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={e => handleQuantityChange(item.id, Number(e.target.value))}
                    className="quantity-input"
                  />
                  <button onClick={() => handleRemove(item.id)} className="remove-btn">
                    Видалити
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h3 className="total-price">Всього: {totalPrice} ₴</h3>

          <div className="delivery-info">
            <div className="input-group">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onBlur={() => handleBlur("email")}
                className={errors.email ? "error" : ""}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="input-group">
              <input
                type="tel"
                placeholder="Телефон"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                onBlur={() => handleBlur("phone")}
                className={errors.phone ? "error" : ""}
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            <div className="input-group">
              <input
                type="text"
                placeholder="Адреса доставки"
                value={address}
                onChange={e => setAddress(e.target.value)}
                onBlur={() => handleBlur("address")}
                className={errors.address ? "error" : ""}
              />
              {errors.address && <span className="error-text">{errors.address}</span>}
            </div>
          </div>

          <div className="order-buttons">
            <button onClick={handleSubmitOrder} className="submit-btn">
              Підтвердити замовлення
            </button>
            <button onClick={() => navigate("/")} className="continue-btn">
              Продовжити покупки
            </button>
          </div>
        </>
      )}
    </div>
  );
}
