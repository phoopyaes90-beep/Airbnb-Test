import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../../contexts/authContext";


export function useFavorites() {
  const { user, isAuthenticated } = useAuth();
  const storageKey = user?.id
    ? `favorites_${user.id}`
    : user?.email
      ? `favorites_${user.email}`
      : null;

  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    if (!storageKey || !isAuthenticated) {
      setFavorites([]);
      return;
    }

    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? (JSON.parse(raw) as string[]) : [];
      setFavorites(Array.isArray(parsed) ? parsed : []);
    } catch {
      setFavorites([]);
    }
  }, [storageKey, isAuthenticated]);

  const isFavorite = useCallback(
    (id: string) => isAuthenticated && favorites.includes(id),
    [favorites, isAuthenticated]
  );

  const toggleFavorite = useCallback(
    (id: string): boolean => {
      if (!isAuthenticated || !storageKey) {
        return false;
      }

      setFavorites((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
        localStorage.setItem(storageKey, JSON.stringify(next));
        return next;
      });

      return true;
    },
    [isAuthenticated, storageKey]
  );

  return { favorites, isFavorite, toggleFavorite };
}
