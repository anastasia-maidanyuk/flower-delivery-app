import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// 1. Отримати всі магазини
app.get("/api/shops", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM shops");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching shops:", err);
    res.status(500).json({ error: "Cannot fetch shops" });
  }
});

// 2. Отримати квіти (з фільтрацією по магазину + сортуванням)
app.get("/api/flowers", async (req, res) => {
  try {
    const { shopId, sortBy, order } = req.query;

    // Перевірка сортування
    const validSort = sortBy === "date" ? "created_at" : "price";
    const sortOrder = order === "desc" ? "DESC" : "ASC";

    let query = "SELECT * FROM flowers";
    const params = [];

    // Якщо переданий shopId → додаємо WHERE
    if (shopId) {
      query += " WHERE shop_id = $1";
      params.push(shopId);
    }

    query += ` ORDER BY ${validSort} ${sortOrder}`;

    const result = await db.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching flowers:", err);
    res.status(500).json({ error: "Cannot fetch flowers" });
  }
});

app.use(cors({
  origin: 'https://flower-client-g2j5.onrender.com',
  credentials: true
}));

// 3. Зберегти замовлення
app.post("/api/orders", async (req, res) => {
  try {
    const { email, phone, address, items } = req.body;

    const orderRes = await db.query(
      "INSERT INTO orders (email, phone, address) VALUES ($1, $2, $3) RETURNING id",
      [email, phone, address]
    );
    const orderId = orderRes.rows[0].id;

    for (const item of items) {
      await db.query(
        "INSERT INTO order_items (order_id, flower_id, quantity) VALUES ($1, $2, $3)",
        [orderId, item.flower_id, item.quantity]
      );
    }

    res.json({ success: true, orderId });
  } catch (err) {
    console.error("Error creating order:", err);
    res.status(500).json({ error: "Cannot create order" });
  }
});

// 4. Отримати замовлення за ID
app.get("/api/orders/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;

    // Отримуємо саме замовлення
    const orderRes = await db.query(
      "SELECT * FROM orders WHERE id = $1",
      [orderId]
    );
    if (orderRes.rows.length === 0) {
      return res.status(404).json({ error: "Замовлення не знайдено" });
    }
    const order = orderRes.rows[0];

    // Отримуємо товари замовлення
    const itemsRes = await db.query(
      `SELECT oi.flower_id, f.name, f.price, oi.quantity
       FROM order_items oi
       JOIN flowers f ON f.id = oi.flower_id
       WHERE oi.order_id = $1`,
      [orderId]
    );

    order.items = itemsRes.rows;

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Не вдалося отримати замовлення" });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));