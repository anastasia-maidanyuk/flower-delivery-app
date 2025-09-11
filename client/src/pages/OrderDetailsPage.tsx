import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/OrderDetailsPage.scss";

interface OrderItem {
  flower_id: number;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: number;
  email: string;
  phone: string;
  address: string;
  created_at: string;
  items: OrderItem[];
}

export default function OrderDetailsPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_URL = "https://flower-delivery-5ahf.onrender.com/api";

  useEffect(() => {
    if (!orderId) return;

    fetch(`${API_URL}/orders/${orderId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Не вдалося отримати замовлення");
        return res.json();
      })
      .then(setOrder)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) return <p className="loading">Завантаження...</p>;
  if (error) return <p className="error-message">Помилка: {error}</p>;
  if (!order) return <p>Замовлення не знайдено</p>;

  const totalPrice = order.items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );
  const localDate = new Date(order.created_at).toLocaleString();

  return (
    <div className="order-details-page">
      <h1>Деталі замовлення #{order.id}</h1>

      <div className="order-info">
        <p><strong>Email:</strong> {order.email}</p>
        <p><strong>Телефон:</strong> {order.phone}</p>
        <p><strong>Адреса доставки:</strong> {order.address}</p>
        <p><strong>Дата та час:</strong> {localDate}</p>
      </div>

      <h2>Товари:</h2>
      <div className="order-items">
        {order.items.map((item) => (
          <div key={item.flower_id} className="order-item">
            <span className="item-name">{item.name}</span>
            <span className="item-quantity">
              {item.quantity} × {item.price} ₴
            </span>
          </div>
        ))}
      </div>

      <h3 className="total-price">Всього: {totalPrice} ₴</h3>

      <button className="back-button" onClick={() => navigate("/")}>
        Повернутися до магазину
      </button>
    </div>
  );
}
