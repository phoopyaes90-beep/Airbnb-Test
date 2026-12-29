import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";
import type { ListingItem } from "../../types/stay&homeType";

type ListingCardProps = {
  item: ListingItem;
  onOpenAuth?: () => void;
};

const ListingCard = ({ item, onOpenAuth }: ListingCardProps) => {
  return (
    <Link
      to="/listing/$id"
      params={{ id: String(item.id) }}
      className="group block cursor-pointer font-sans antialiased"
    >
      <div className="relative aspect-[20/19] w-full overflow-hidden rounded-[15px] bg-gray-100">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover"
        />

        {item.isGuestFavorite && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium tracking-[0.01em] text-gray-900 shadow-sm">
            Guest favorite
          </span>
        )}

        <button
          type="button"
          aria-label="Add to wishlist"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onOpenAuth?.();
          }}
          className="absolute right-3 top-3 transition hover:scale-110"
        >
          <Heart
            size={22}
            strokeWidth={2}
            className="fill-black/50 text-white"
          />
        </button>
      </div>

      <div className="mt-2.5 flex flex-col gap-0.5 text-[13px] leading-[18px]">
      <h3 className="break-words text-[14px] font-semibold leading-[19px] tracking-[-0.01em] text-gray-900">
  {item.title}
</h3>


        <p className="truncate font-normal tracking-[0.005em] text-gray-500">
          {item.price}
        </p>
        <p className="flex items-center gap-1 font-normal tabular-nums text-gray-500">
          <Star size={11} className="fill-gray-500 text-gray-500" />
          <span>{item.rating}</span>
        </p>
      </div>
    </Link>
  );
};

export default ListingCard;
