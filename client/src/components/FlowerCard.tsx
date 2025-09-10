import type { FlowerWithDate } from "../pages/FlowerShopsPage";
import { addToCart } from "../utils/cartStorage";
import "../styles/FlowerCard.scss";

interface FlowerCardProps {
  flower: FlowerWithDate;
  onToggleFavorite?: () => void;
}

export default function FlowerCard({ flower, onToggleFavorite }: FlowerCardProps) {
  const handleAdd = () => {
    addToCart(flower);
    alert(`${flower.name} додано у корзину`);
  };

  return (
    <div className="flower-card">
      <img src={flower.imageUrl} alt={flower.name} />
      <h3>{flower.name}</h3>
      <p>{flower.price} ₴</p>
      <button onClick={handleAdd}>Add to cart</button>
      <button onClick={onToggleFavorite}>{flower.isFavorite ? "💖" : "♡"}</button>
    </div>
  );
}
