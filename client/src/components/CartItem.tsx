import type { CartItem as CartItemType } from "../utils/cartStorage";
import { updateQuantity, removeFromCart } from "../utils/cartStorage";
import { useState } from "react";
import "../styles/CartItem.scss";

interface CartItemProps {
  item: CartItemType;
  onUpdate: () => void;
}

export default function CartItem({ item, onUpdate }: CartItemProps) {
  const [quantity, setQuantity] = useState(item.quantity);

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) return;
    setQuantity(newQuantity);
    updateQuantity(item.id, newQuantity);
    onUpdate();
  };

  const handleRemove = () => {
    removeFromCart(item.id);
    onUpdate();
  };

  return (
    <div className="cart-item">
      <div className="cart-item-left">
        <span className="cart-item-name">{item.name}</span>
        <span className="cart-item-price">{item.price} ₴</span>
      </div>
      <div className="cart-item-right">
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => handleQuantityChange(Number(e.target.value))}
        />
        <button className="remove-btn" onClick={handleRemove}>Видалити</button>
      </div>
    </div>
  );
}
