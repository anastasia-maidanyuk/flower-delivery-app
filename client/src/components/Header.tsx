import { Link } from "react-router-dom";
import "../styles/Header.scss";

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">🌸 Flower Shop</Link>
        </div>
        <nav className="nav-links">
          <Link to="/" className="nav-link">Магазин</Link>
          <Link to="/cart" className="nav-link">Корзина</Link>
        </nav>
      </div>
    </header>
  );
}
