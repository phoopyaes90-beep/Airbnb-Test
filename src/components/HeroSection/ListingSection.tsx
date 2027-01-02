import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import ListingCard from "./ListingCard";
import type { Hotel } from "../../services/hotelList/schema";
import { useAuth } from "../../contexts/authContext";

type ListingSectionProps = {
  title: string;
  subtitle?: string;
  href?: string;
  items: Hotel[];
  onOpenAuth: () => void;
};

const ListingSection = ({
  title,
  subtitle,
  href = "#",
  items,
  onOpenAuth,
}: ListingSectionProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const authUser = user as
    | { id?: string | number; email?: string | null }
    | null
    | undefined;

  const storageKey = useMemo(() => {
    if (!isAuthenticated || !authUser) return null;
    const identifier = authUser.id ?? authUser.email;
    return identifier ? `favorites_${String(identifier)}` : null;
  }, [authUser, isAuthenticated]);

  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    if (!storageKey) {
      setFavoriteIds([]);
      return;
    }

    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? (JSON.parse(raw) as unknown) : [];
      if (Array.isArray(parsed)) {
        setFavoriteIds(parsed.map((id) => String(id)));
      } else {
        setFavoriteIds([]);
      }
    } catch {
      setFavoriteIds([]);
    }
  }, [storageKey]);

  const handleToggleFavorite = useCallback(
    (id: string) => {
      if (isAuthLoading) return;

      if (!isAuthenticated || !storageKey) {
        onOpenAuth();
        return;
      }

      setFavoriteIds((prev) => {
        const exists = prev.includes(id);
        const next = exists
          ? prev.filter((item) => item !== id)
          : [...prev, id];

        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // Ignore storage quota/access errors
        }

        return next;
      });
    },
    [isAuthLoading, isAuthenticated, onOpenAuth, storageKey]
  );

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="mx-auto max-w-[1440px] px-8 py-5 font-sans antialiased">
      <div className="mb-5 flex items-start justify-between">
        <div>
          <a
            href={href}
            className="group flex items-center gap-2 text-[22px] font-semibold leading-7 tracking-[-0.015em] text-gray-900"
          >
            <span>{title}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 transition group-hover:bg-gray-200">
              <ArrowRight size={15} strokeWidth={2.5} />
            </span>
          </a>

          {subtitle && (
            <p className="mt-1 text-sm font-normal leading-5 tracking-[0.005em] text-gray-500">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label="Scroll left"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition hover:border-gray-400 hover:text-gray-900"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label="Scroll right"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-900 transition hover:border-gray-400"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="grid grid-cols-1 gap-4 pb-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
      >
        {items.map((item) => (
          <ListingCard
            key={item.id}
            item={item}
            onOpenAuth={onOpenAuth}
            isFavorite={isAuthenticated && favoriteIds.includes(item.id)}
            onToggleFavorite={() => handleToggleFavorite(item.id)}
          />
        ))}
      </div>
    </section>
  );
};

export default ListingSection;
