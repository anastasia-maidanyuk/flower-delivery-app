// routes/orders.ts (Node.js + Express)
import express, { Request, Response } from "express";

const router = express.Router();

router.post("/", (req: Request, res: Response) => {
  const { email, phone, address, items } = req.body;

  // === Валідація ===
  const errors: { email?: string; phone?: string; address?: string } = {};

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\+?\d{9,12}$/;

  if (!email) errors.email = "Email обов'язковий";
  else if (!emailRegex.test(email)) errors.email = "Некоректний email";

  if (!phone) errors.phone = "Телефон обов'язковий";
  else if (!phoneRegex.test(phone)) errors.phone = "Некоректний телефон (9-12 цифр)";

  if (!address) errors.address = "Адреса обов'язкова";
  else if (address.trim().length < 5) errors.address = "Адреса занадто коротка";

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ success: false, message: "Корзина порожня" });
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  // === Якщо все добре, створюємо замовлення ===
  const orderId = Math.floor(Math.random() * 1000000); // приклад генерації ID
  // Тут можна додати збереження в базу

  return res.status(201).json({ success: true, orderId });
});

export default router;
