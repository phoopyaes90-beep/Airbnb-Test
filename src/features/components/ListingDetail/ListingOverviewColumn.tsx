import { useState, type RefObject } from "react";
import { Info, MapPin, Sparkles, Star, Waves } from "lucide-react";
import { AMENITIES_LIST } from "./data";
import { WhereYoullSleepSection } from "./WhereYoullSleepSection";
import { DateRangeCalendar } from "./DateRangeCalendar";

const LAUREL_IMAGE_URL =
  "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-GuestFavorite/original/78b7687c-5acf-4ef8-a5ea-eda732ae3b2f.png?im_w=120";

interface BedroomSlide {
  title: string;
  beds: string;
  image: string;
}

interface ListingOverviewColumnProps {
  columnRef: RefObject<HTMLDivElement | null>;
  subtitle: string;
  description?: string | null;
  specs: string;
  rating: number | string;
  reviewsCount: number | string;
  bedroomSlides: BedroomSlide[];
  locationName: string;
  selectedNights: number;
  baseMonthOffset: number;
  checkIn: Date | null;
  checkOut: Date | null;
  onOpenAbout: () => void;
  onOpenAmenities: () => void;
  onChangeMonthOffset: (updater: (prev: number) => number) => void;
  onSelectDate: (date: Date) => void;
  onClearDates: () => void;
}

export const ListingOverviewColumn = ({
  columnRef,
  subtitle,
  description,
  specs,
  rating,
  reviewsCount,
  bedroomSlides,
  locationName,
  selectedNights,
  baseMonthOffset,
  checkIn,
  checkOut,
  onOpenAbout,
  onOpenAmenities,
  onChangeMonthOffset,
  onSelectDate,
  onClearDates,
}: ListingOverviewColumnProps) => {
  const [showOriginal, setShowOriginal] = useState(false);
  const [showSummaryNote, setShowSummaryNote] = useState(false);

  const numericRating = Number(rating) || 0;
  const formattedRating = numericRating.toFixed(2);
  const numericReviews = Number(reviewsCount) || 0;

  return (
    <div ref={columnRef} className="min-w-0 space-y-6 lg:col-span-7">
      <div className="pb-2">
        <h2 className="text-xl font-semibold text-gray-900 sm:text-[22px]">
          {subtitle}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-gray-700">{description}</p>
        )}
        <p className="mt-1 text-sm font-medium text-gray-600">{specs}</p>

        <div className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-gray-900">
          <Star className="h-4 w-4 fill-current text-gray-900" />
          <span className="tabular-nums">{numericRating.toFixed(1)}</span>
          <span className="text-gray-400">·</span>
          <a href="#reviews" className="underline">
            95 {numericReviews === 1 ? "review" : "reviews"}
          </a>
        </div>
      </div>

      <div
        id="reviews"
        className="grid grid-cols-3 items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-5 sm:px-6 xl:flex xl:justify-between xl:gap-6"
      >
        <div className="flex min-w-0 items-center justify-center gap-4 xl:justify-start">
          <div className="flex shrink-0 items-center">
            <img
              src={LAUREL_IMAGE_URL}
              alt=""
              className="h-11 w-auto object-contain sm:h-12"
            />
            <span className="whitespace-nowrap px-0.5 text-center text-xs font-semibold leading-tight text-gray-900 sm:text-sm">
              Guest
              <br />
              favorite
            </span>
            <img
              src={LAUREL_IMAGE_URL}
              alt=""
              className="h-11 w-auto -scale-x-100 object-contain sm:h-12"
            />
          </div>

          <p className="hidden max-w-[240px] text-sm font-semibold leading-snug text-gray-900 xl:block">
            One of the most loved homes on Airbnb, according to guests
          </p>
        </div>

        <div
          aria-label={`Rated ${formattedRating} out of 5 stars.`}
          className="flex flex-col items-center justify-center border-l border-gray-200 pl-3 text-center sm:pl-6 xl:shrink-0"
        >
          <div className="text-base font-bold leading-tight tabular-nums text-gray-900 sm:text-lg">
            {formattedRating}
          </div>
          <div className="mt-1 flex justify-center text-gray-900">
            {[0, 1, 2, 3, 4].map((star) => (
              <Star
                key={star}
                className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5"
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center border-l border-gray-200 pl-3 text-center sm:pl-6 xl:shrink-0">
          <div className="text-base font-bold leading-tight tabular-nums text-gray-900 sm:text-lg">
            95
          </div>
          <div className="mt-0.5 text-xs font-semibold text-gray-900 underline">
            Reviews
          </div>
        </div>
      </div>

      <div className="space-y-5 pb-1">
        <div className="flex gap-4">
          <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-gray-700" />
          <div>
            <h3 className="font-semibold text-gray-900">Near Walking Street</h3>
            <p className="text-sm text-gray-600">
              A nearby 7-Eleven is about a 300-meter walk, and Walking Street is
              about 1.5 km away.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <Waves className="mt-0.5 h-6 w-6 shrink-0 text-gray-700" />
          <div>
            <h3 className="font-semibold text-gray-900">Private pool</h3>
            <p className="text-sm text-gray-600">
              Swim in a private pool with access all year and at any time of
              day.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <Sparkles className="mt-0.5 h-6 w-6 shrink-0 text-gray-700" />
          <div>
            <h3 className="font-semibold text-gray-900">
              Attentive hosting from Ni
            </h3>
            <p className="text-sm text-gray-600">
              Several guests praise Ni&apos;s quick, helpful communication and
              attentive hosting.
            </p>
          </div>
        </div>
      </div>

      <div className="!mt-2 space-y-3 border-b border-gray-200 pb-6">
        <div className="flex items-center gap-3.5">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
            alt="Ni"
            className="h-11 w-11 shrink-0 rounded-full object-cover"
          />
          <div>
            <div className="font-semibold text-gray-900">Hosted by Ni</div>
            <div className="text-sm text-gray-500">
              Superhost · 4 years hosting
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowSummaryNote((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
        >
          <Info className="h-4 w-4 shrink-0" />
          <span className="underline underline-offset-2">
            Learn more about summaries
          </span>
        </button>

        {showSummaryNote && (
          <p className="rounded-xl bg-gray-50 px-4 py-3 text-xs text-gray-600">
            Highlight summaries combine recent guest review themes and key
            property details for quick reading.
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-gray-100/90 px-4 py-3.5 text-sm text-gray-800">
        <span>
          {showOriginal
            ? "Showing original listing info."
            : "Some info has been automatically translated."}
        </span>
        <button
          type="button"
          onClick={() => setShowOriginal((prev) => !prev)}
          className="cursor-pointer font-semibold underline underline-offset-2 hover:text-black"
        >
          {showOriginal ? "Show translated" : "Show original"}
        </button>
      </div>

      <div className="space-y-4 border-b border-gray-200 pb-8 text-[16px] leading-relaxed text-gray-800">
        <p>
          Stay in this home in the city center and let your family enjoy all the
          conveniences close at hand.
        </p>
        <p>
          This villa J11 near Walking Street Pattaya is a truly exciting holiday
          resort! The villa is a brand new modern luxury pool villa with 5
          spacious bedrooms, each with its own bathroom and shower for privacy
          and comfort. The villa also has a pool table, barbecue and stereo for
          you and your family or friends to enjoy. The villa is very well
          located in the heart of Pattaya, just 1.5km from the beach and Walking
          Street, making it easy to enjoy…
        </p>

        <button
          type="button"
          onClick={onOpenAbout}
          className="cursor-pointer rounded-lg bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-200"
        >
          Show more
        </button>
      </div>

      <WhereYoullSleepSection slides={bedroomSlides} />

      <section
        id="amenities"
        className="scroll-mt-28 space-y-6 border-b border-gray-200 pb-10"
      >
        <h2 className="text-xl font-semibold text-gray-900 sm:text-[22px]">
          What this place offers
        </h2>
        <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
          {AMENITIES_LIST.map(({ label, icon: Icon, available }) => (
            <div
              key={label}
              className="flex items-center gap-4 text-[18px] text-gray-800"
            >
              <Icon
                className="h-6 w-6 shrink-0 text-gray-700"
                strokeWidth={1.6}
              />
              <span
                className={
                  available ? "text-gray-800" : "text-gray-500 line-through"
                }
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenAmenities}
          className="cursor-pointer rounded-lg border border-gray-900 bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-50"
        >
          Show all 49 amenities
        </button>
      </section>

      <DateRangeCalendar
        locationName={locationName}
        selectedNights={selectedNights}
        baseMonthOffset={baseMonthOffset}
        checkIn={checkIn}
        checkOut={checkOut}
        onChangeMonthOffset={onChangeMonthOffset}
        onSelectDate={onSelectDate}
        onClearDates={onClearDates}
      />
    </div>
  );
};
