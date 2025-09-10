import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FlowerShopsPage from "./pages/FlowerShopsPage";
import CartPage from "./pages/CartPage";
import OrderDetailsPage from "./pages/OrderDetailsPage"; // ✅ імпорт

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FlowerShopsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/orders/:orderId" element={<OrderDetailsPage />} />

      </Routes>
    </Router>
  );
}

export default App;

