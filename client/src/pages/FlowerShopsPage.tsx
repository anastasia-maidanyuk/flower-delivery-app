// src/pages/FlowerShopsPage.tsx
import { useEffect, useState } from "react";
import type { Flower } from "../types/flower";
import type { Shop } from "../types/shop";
import { getFlowers } from "../api/flowers";
import { getShops } from "../api/shops";
import FlowerCard from "../components/FlowerCard";
import Header from "../components/Header";
import { getFavorites, saveFavorites } from "../utils/favoritesStorage";
import Pagination from "../components/Pagination";

import "../styles/FlowerShopsPage.scss";

export type FlowerWithDate = Omit<Flower, "created_at" | "price"> & {
  price: number;
  created_at: Date;
  isFavorite?: boolean;
  imageUrl: string; // додаємо для картинок
};

export default function FlowerShopsPage() {
  const [flowers, setFlowers] = useState<FlowerWithDate[]>([]);
  const [shops, setShops] = useState<Shop[]>([]);
  const [selectedShop, setSelectedShop] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<"price" | "date">("price");
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Завантаження магазинів
  useEffect(() => {
    getShops().then(setShops).catch(err => setError(err.message));
  }, []);

  // Завантаження квітів
  useEffect(() => {
    setLoading(true);
    setCurrentPage(1);
    getFlowers(selectedShop || undefined)
      .then((f) => {
        const favoriteIds = getFavorites();
        const normalized: FlowerWithDate[] = f.map(flower => ({
          ...flower,
          price: Number(flower.price),
          created_at: new Date(flower.created_at),
          isFavorite: favoriteIds.includes(flower.id),
          imageUrl: flower.imageurl
        }));
        setFlowers(normalized);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [selectedShop]);

  const sortedFlowers = [...flowers].sort((a, b) => {
    if (a.isFavorite && !b.isFavorite) return -1;
    if (!a.isFavorite && b.isFavorite) return 1;

    if (sortBy === "price") return order === "asc" ? a.price - b.price : b.price - a.price;
    return order === "asc"
      ? a.created_at.getTime() - b.created_at.getTime()
      : b.created_at.getTime() - a.created_at.getTime();
  });

  const totalPages = Math.ceil(sortedFlowers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentFlowers = sortedFlowers.slice(startIndex, startIndex + itemsPerPage);

  const handleShopSelect = (shopId: number) => setSelectedShop(shopId);
  const handleShowAllFlowers = () => setSelectedShop(null);

  const handleSortChange = (by: "price" | "date") => {
    if (sortBy === by) setOrder(order === "asc" ? "desc" : "asc");
    else {
      setSortBy(by);
      setOrder("asc");
    }
    setCurrentPage(1);
  };

  const toggleFavorite = (id: number) => {
    setFlowers(prev => {
      const updated = prev.map(f => f.id === id ? { ...f, isFavorite: !f.isFavorite } : f);
      saveFavorites(updated);
      return updated;
    });
  };

  if (error) return <p className="error-message">Помилка: {error}</p>;

  return (
    <div className="flower-shops-page">
      <Header />

      <div className="page-content">
        <div className="shop-filter">
          <h3>Оберіть магазин:</h3>
          <button className={selectedShop === null ? "active" : ""} onClick={handleShowAllFlowers}>Всі магазини</button>
          {shops.map(shop => (
            <button
              key={shop.id}
              className={selectedShop === shop.id ? "active" : ""}
              onClick={() => handleShopSelect(shop.id)}
            >
              {shop.name}
            </button>
          ))}
        </div>

        <div className="sort-buttons">
          <h3>Сортування:</h3>
          <button onClick={() => handleSortChange("price")}>
            За ціною {sortBy === "price" ? (order === "asc" ? "↑" : "↓") : ""}
          </button>
          <button onClick={() => handleSortChange("date")}>
            За датою {sortBy === "date" ? (order === "asc" ? "↑" : "↓") : ""}
          </button>
        </div>

        {loading ? (
          <p>Завантаження...</p>
        ) : (
          <>
            <div className="flower-list">
              {currentFlowers.length === 0 
                ? <p>Квіти не знайдені</p> 
                : currentFlowers.map(flower => (
                    <FlowerCard 
                      key={flower.id} 
                      flower={flower} 
                      onToggleFavorite={() => toggleFavorite(flower.id)} 
                    />
                  ))
              }
            </div>

            <Pagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={setCurrentPage} 
            />
          </>
        )}
      </div>
    </div>
  );
}
