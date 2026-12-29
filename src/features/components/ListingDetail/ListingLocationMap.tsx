import { useState } from "react";
import {
  Home,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Search,
  X,
} from "lucide-react";

interface ListingLocationMapProps {
  locationLabel?: string;
  queryLocation?: string;
  note?: string;
}

export const ListingLocationMap = ({
  locationLabel = "Amphoe Mueang Chiang Mai, Chang Wat Chiang Mai, Thailand",
  queryLocation = "Chiang Mai, Thailand",
  note = "Exact location will be provided after booking.",
}: ListingLocationMapProps) => {
  const [searchText, setSearchText] = useState("");
  const [activeQuery, setActiveQuery] = useState(queryLocation);
  const [zoom, setZoom] = useState(14);
  const [isExpanded, setIsExpanded] = useState(false);

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeQuery
  )}&z=${zoom}&output=embed`;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchText.trim();
    if (!trimmed) {
      setActiveQuery(queryLocation);
      return;
    }
    setActiveQuery(`${trimmed} near ${queryLocation}`);
  };

  const handleClear = () => {
    setSearchText("");
    setActiveQuery(queryLocation);
  };

  return (
    <section
      id="location"
      aria-label="Where you'll be"
      className="mt-12 border-t border-gray-200 pt-12"
    >
      <h2 className="text-[22px] font-semibold leading-7 text-[#222222]">
        Where you'll be
      </h2>
      <p className="mt-4 text-[17px] leading-6 text-[#222222]">
        {locationLabel}
      </p>

      {/* Map Frame */}
      <div
        className={`relative mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-[#e5e3df] transition-[height] duration-300 ${
          isExpanded ? "h-[600px]" : "h-[460px] sm:h-[490px]"
        }`}
      >
        {/* Real Google Maps Embed */}
        <iframe
          title="Listing location map"
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />

        {/* Approximate Radius Circle + Center Home Pin */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="flex h-48 w-48 items-center justify-center rounded-full border border-[#222222]/20 bg-[#222222]/15 sm:h-52 sm:w-52">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#222222] text-white shadow-lg ring-4 ring-white/80">
              <Home className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Floating Search Pill ("Try a local café") */}
        <form
          onSubmit={handleSearchSubmit}
          className="absolute left-4 top-4 z-10 w-64 sm:w-72"
        >
          <div className="flex items-center gap-2.5 rounded-full bg-white px-4 py-3 shadow-[0_4px_16px_rgba(0,0,0,0.14)] ring-1 ring-black/5 focus-within:ring-[#222222]">
            <Search
              className="h-4 w-4 shrink-0 text-[#222222]"
              strokeWidth={2.2}
            />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Try a local café"
              aria-label="Try a local café"
              className="w-full bg-transparent text-[14px] text-[#222222] placeholder-[#6c6c6c] focus:outline-none"
            />
            {searchText && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={handleClear}
                className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-gray-200 text-[#222222] hover:bg-gray-300"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </form>

        {/* Top-Right Controls: Fullscreen + Zoom */}
        <div className="absolute right-4 top-4 z-10 flex flex-col gap-2.5">
          <button
            type="button"
            aria-label={isExpanded ? "Exit full screen map" : "Expand map"}
            onClick={() => setIsExpanded((v) => !v)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white text-[#222222] shadow-[0_2px_10px_rgba(0,0,0,0.14)] hover:bg-gray-50"
          >
            {isExpanded ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>

          <div className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_10px_rgba(0,0,0,0.14)]">
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(18, z + 1))}
              className="flex h-10 w-10 cursor-pointer items-center justify-center border-b border-gray-200 text-[#222222] hover:bg-gray-50"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(10, z - 1))}
              className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#222222] hover:bg-gray-50"
            >
              <Minus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <p className="mt-5 text-[17px] leading-6 text-[#222222]">
        {note}
      </p>
    </section>
  );
};
