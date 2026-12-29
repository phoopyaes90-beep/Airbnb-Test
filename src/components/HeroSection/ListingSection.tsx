import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import ListingCard from "./ListingCard";
import type { ListingItem } from "../../types/stay&homeType";

type ListingSectionProps = {
  title: string;
  subtitle?: string;
  href?: string;
  items: ListingItem[];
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

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="mx-auto max-w-[1440px] px-8 py-5 font-sans antialiased ">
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
          <ListingCard key={item.id} item={item} onOpenAuth={onOpenAuth} />
        ))}
      </div>
    </section>
  );
};

export default ListingSection;
