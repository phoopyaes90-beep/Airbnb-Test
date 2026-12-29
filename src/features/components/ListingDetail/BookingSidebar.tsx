import { Flag, Tag } from "lucide-react";
import { formatShortDate } from "./data";

interface BookingSidebarProps {
  listingId: string;
  priceBadge: string;
  headerOffset: number;
  selectedNights: number;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: string;
  onGuestsChange: (value: string) => void;
}

export const BookingSidebar = ({
  listingId,
  priceBadge,
  headerOffset,
  selectedNights,
  checkIn,
  checkOut,
  guests,
  onGuestsChange,
}: BookingSidebarProps) => (
  <aside className="w-full min-w-0 lg:col-span-5 lg:max-w-[420px] lg:justify-self-end">
    <div style={{ top: `${headerOffset}px` }} className="space-y-4 lg:sticky">
      <div className="flex items-center justify-center gap-2.5 rounded-[10px] border border-gray-200 bg-white px-5 py-3.5 text-sm font-medium text-gray-900 shadow-sm">
        <Tag className="h-4 w-4 shrink-0 text-[#E00B5A]" />
        <span>{priceBadge}</span>
      </div>

      <div className="space-y-4 rounded-[12px] border border-gray-200 bg-white px-6 py-7 shadow-xl">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-base text-gray-400 line-through">
            ¥138,078 JPY
          </span>
          <span className="text-xl font-semibold text-gray-900 sm:text-2xl">
            ¥81,727 JPY
          </span>
          <span className="text-sm text-gray-600">
            for {selectedNights} {selectedNights === 1 ? "night" : "nights"}
          </span>
        </div>

        <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-gray-400 text-xs">
          <div className="border-r border-gray-400 p-2.5">
            <div className="font-bold text-gray-900">CHECK-IN</div>
            <div className="mt-0.5 text-gray-700">
              {checkIn ? formatShortDate(checkIn) : "Add date"}
            </div>
          </div>
          <div className="p-2.5">
            <div className="font-bold text-gray-900">CHECKOUT</div>
            <div className="mt-0.5 text-gray-700">
              {checkOut ? formatShortDate(checkOut) : "Add date"}
            </div>
          </div>
          <label className="col-span-2 border-t border-gray-400 p-2.5">
            <div className="font-bold text-gray-900">GUESTS</div>
            <select
              value={guests}
              onChange={(e) => onGuestsChange(e.target.value)}
              className="mt-0.5 w-full bg-transparent text-sm text-gray-800 outline-none"
            >
              <option>1 guest</option>
              <option>2 guests</option>
              <option>4 guests</option>
              <option>6 guests</option>
              <option>10 guests</option>
            </select>
          </label>
        </div>

        <div className="text-center text-xs font-medium text-gray-600 underline underline-offset-2">
          Free cancellation before December 31
        </div>

        <button
          type="button"
          className="w-full cursor-pointer rounded-xl bg-[#E00B5A] py-3.5 text-sm font-semibold text-white transition hover:bg-[#C90050]"
        >
          Reserve
        </button>

        <p className="text-center text-xs text-gray-500">
          You won't be charged yet
        </p>
      </div>

      <div className="pt-1 text-center">
        <button
          type="button"
          onClick={() => console.log("Report listing", listingId)}
          className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-gray-500 underline underline-offset-4 hover:text-gray-900"
        >
          <Flag className="h-3.5 w-3.5" />
          <span>Report this listing</span>
        </button>
      </div>
    </div>
  </aside>
);
