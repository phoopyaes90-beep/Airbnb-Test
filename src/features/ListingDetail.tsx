import { useMemo, useRef, useState } from "react";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";

import { PhotoGalleryGrid } from "./components/ListingDetail/PhotoGalleryGrid";
import { ListingModals } from "./components/ListingDetail/ListingModals";
import { BookingSidebar } from "./components/ListingDetail/BookingSidebar";
import { GuestReviewsSummary } from "./components/ListingDetail/GuestReviewsSummary";
import { ListingLocationMap } from "./components/ListingDetail/ListingLocationMap";
import { ListingHeaderBar } from "./components/ListingDetail/ListingHeaderBar";
import { ListingOverviewColumn } from "./components/ListingDetail/ListingOverviewColumn";
import { useHeaderOffset } from "../components/hook/useHeaderOffset";
import MeetYourHost from "./components/ListingDetail/MeetHost";
import ThingsToKnowSection from "./components/ListingDetail/ThingsToKnowSection";
import { useHotelDetailQuery } from "../services/hotelList/queries";

const ListingDetail = () => {
  const { id } = useParams({ from: "/listing/$id" });

  const { data: hotel, isLoading, isError } = useHotelDetailQuery(id);

  const photosRef = useRef<HTMLDivElement | null>(null);
  const leftColumnRef = useRef<HTMLDivElement | null>(null);

  const headerOffset = useHeaderOffset(hotel ?? null);

  const [isSaved, setIsSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [showAllAmenitiesModal, setShowAllAmenitiesModal] = useState(false);
  const [guests, setGuests] = useState("1 guest");

  const [baseMonthOffset, setBaseMonthOffset] = useState(0);
  const [checkIn, setCheckIn] = useState<Date | null>(new Date(2027, 0, 8));
  const [checkOut, setCheckOut] = useState<Date | null>(new Date(2027, 0, 10));

  const photos = useMemo(() => {
    if (!hotel) return [];
    const urls = Array.from(
      new Set([hotel.thumbnail, ...(hotel.images ?? [])].filter(Boolean))
    ) as string[];

    return urls.map((src, idx) => ({
      src,
      alt: `${hotel.title} ${idx + 1}`,
    }));
  }, [hotel]);

  if (isLoading) {
    return (
      <section className="mx-auto max-w-[1160px] px-4 py-16 text-center text-sm text-gray-500">
        Loading...
      </section>
    );
  }

  if (isError || !hotel) {
    return (
      <section className="mx-auto max-w-[1160px] px-4 py-16 text-center">
        <h2 className="text-2xl font-semibold text-gray-900">
          Listing not found
        </h2>
        <Link
          to="/"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </section>
    );
  }

  const rating = hotel.rating ?? 0;
  const reviewsCount = hotel.roomTypes?.length ?? 0;
  const locationName =
    [hotel.address, hotel.location].filter(Boolean).join(", ") || hotel.title;
  const priceBadge = "Prices include all fees";

  const totalGuests =
    hotel.roomTypes?.reduce((sum, r) => sum + (r.guestLimit ?? 0), 0) || 0;
  const totalBeds =
    hotel.roomTypes?.reduce((sum, r) => sum + (r.bed ?? 0), 0) || 0;

  const specsList = [
    totalGuests > 0 ? `${totalGuests} guests` : null,
    reviewsCount > 0 ? `${reviewsCount} room types` : null,
    totalBeds > 0 ? `${totalBeds} beds` : null,
  ].filter(Boolean) as string[];

  const specs = specsList.join(" · ");

  const bedroomSlides = [
    {
      title: "Bedroom 1",
      beds: "1 queen bed, 2 single beds",
      image: photos[1]?.src ?? photos[0]?.src ?? "",
    },
    {
      title: "Bedroom 2",
      beds: "1 queen bed",
      image: photos[2]?.src ?? photos[0]?.src ?? "",
    },
    {
      title: "Bedroom 3",
      beds: "1 king bed",
      image: photos[3]?.src ?? photos[0]?.src ?? "",
    },
  ];

  const selectedNights =
    checkIn && checkOut
      ? Math.max(
          1,
          Math.round(
            (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)
          )
        )
      : 2;

  const selectedPhoto =
    selectedPhotoIndex !== null ? photos[selectedPhotoIndex] ?? null : null;

  const handleShare = async () => {
    try {
      await navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const handleSelectDate = (date: Date) => {
    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(date);
      setCheckOut(null);
      return;
    }
    if (date <= checkIn) {
      setCheckIn(date);
      setCheckOut(null);
    } else {
      setCheckOut(date);
    }
  };

  return (
    <>
      <main className="mx-auto w-full max-w-[1160px] px-4 py-6 sm:px-6 lg:px-8">
        <ListingHeaderBar
          title={hotel.title}
          copied={copied}
          isSaved={isSaved}
          onShare={handleShare}
          onToggleSave={() => setIsSaved((prev) => !prev)}
        />

        <div
          onClickCapture={(e) => {
            const target = e.target as HTMLElement | null;
            const img = target?.closest("img");
            if (!img || !photosRef.current) return;
            const imgs = Array.from(photosRef.current.querySelectorAll("img"));
            const idx = imgs.indexOf(img);
            if (idx >= 0 && idx < photos.length) {
              e.preventDefault();
              e.stopPropagation();
              setSelectedPhotoIndex(idx);
            }
          }}
        >
          <PhotoGalleryGrid
            photosRef={photosRef}
            photos={photos}
            onOpenGallery={() => setShowAllPhotos(true)}
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <ListingOverviewColumn
            columnRef={leftColumnRef}
            subtitle={`${hotel.title} in ${locationName}`}
            description={hotel.description ?? undefined}
            specs={specs}
            rating={rating}
            reviewsCount={reviewsCount}
            bedroomSlides={bedroomSlides}
            locationName={locationName}
            selectedNights={selectedNights}
            baseMonthOffset={baseMonthOffset}
            checkIn={checkIn}
            checkOut={checkOut}
            onOpenAbout={() => setShowAboutModal(true)}
            onOpenAmenities={() => setShowAllAmenitiesModal(true)}
            onChangeMonthOffset={setBaseMonthOffset}
            onSelectDate={handleSelectDate}
            onClearDates={() => {
              setCheckIn(null);
              setCheckOut(null);
            }}
          />

          <BookingSidebar
            listingId={hotel.id}
            priceBadge={priceBadge}
            headerOffset={headerOffset}
            selectedNights={selectedNights}
            checkIn={checkIn}
            checkOut={checkOut}
            guests={guests}
            onGuestsChange={setGuests}
          />
        </div>

        <GuestReviewsSummary rating={rating} reviewsCount={reviewsCount} />

        <ListingLocationMap
          locationLabel={locationName}
          queryLocation={locationName}
        />

        <MeetYourHost />

        <ThingsToKnowSection />
      </main>

      {selectedPhoto && selectedPhotoIndex !== null && (
        <div
          onClick={() => setSelectedPhotoIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-[1000px] flex-col items-center"
          >
            <div className="mb-3 flex w-full items-center justify-between text-sm text-white/80">
              <span>
                {selectedPhotoIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedPhotoIndex(null)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/25"
              >
                <X className="h-4 w-4" />
                Close
              </button>
            </div>

            <div className="relative flex w-full items-center justify-center">
              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhotoIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + photos.length) % photos.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="max-h-[82vh] w-auto max-w-full rounded-xl object-contain"
              />

              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhotoIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % photos.length
                    )
                  }
                  aria-label="Next photo"
                  className="absolute right-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <ListingModals
        photos={photos}
        showAboutModal={showAboutModal}
        showAllAmenitiesModal={showAllAmenitiesModal}
        showAllPhotos={showAllPhotos}
        onCloseAbout={() => setShowAboutModal(false)}
        onCloseAmenities={() => setShowAllAmenitiesModal(false)}
        onClosePhotos={() => setShowAllPhotos(false)}
      />
    </>
  );
};

export default ListingDetail;
