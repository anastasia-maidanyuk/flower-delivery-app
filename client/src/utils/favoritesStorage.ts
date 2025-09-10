import type { FlowerWithDate } from "../pages/FlowerShopsPage";

const FAVORITES_KEY = "favorites";

// Зберегти фаворити
export function saveFavorites(flowers: FlowerWithDate[]) {
  const favoriteIds = flowers.filter(f => f.isFavorite).map(f => f.id);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
}

// Отримати фаворити з localStorage
export function getFavorites(): number[] {
  const data = localStorage.getItem(FAVORITES_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}
