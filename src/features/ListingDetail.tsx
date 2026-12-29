import { useRef, useState } from "react";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { listingSections } from "../components/HeroSection/data";
import { CITY_TEMPLATES } from "../components/layout/data/listingDetails";


import { PhotoGalleryGrid } from "./components/ListingDetail/PhotoGalleryGrid";
import { ListingModals } from "./components/ListingDetail/ListingModals";
import { BookingSidebar } from "./components/ListingDetail/BookingSidebar";
import { GuestReviewsSummary } from "./components/ListingDetail/GuestReviewsSummary";
import { ListingLocationMap } from "./components/ListingDetail/ListingLocationMap";
import { ListingHeaderBar } from "./components/ListingDetail/ListingHeaderBar";
import { ListingOverviewColumn } from "./components/ListingDetail/ListingOverviewColumn";
import { resolveCityLocationLabel } from "./components/ListingDetail/locationLabels";
import { useHeaderOffset } from "../components/hook/useHeaderOffset";
import MeetYourHost from "./components/ListingDetail/MeetHost";
import ThingsToKnowSection from "./components/ListingDetail/ThingsToKnowSection";

const ListingDetail = () => {
  const { id } = useParams({ from: "/listing/$id" });

  const prefix = Object.keys(CITY_TEMPLATES).find((p) => id.startsWith(p));
  const template = prefix ? CITY_TEMPLATES[prefix] : null;

  const photosRef = useRef<HTMLDivElement | null>(null);
  const leftColumnRef = useRef<HTMLDivElement | null>(null);

  const headerOffset = useHeaderOffset(template);

  const [isSaved, setIsSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [showAllAmenitiesModal, setShowAllAmenitiesModal] = useState(false);
  const [guests, setGuests] = useState("1 guest");

  const [baseMonthOffset, setBaseMonthOffset] = useState(0);
  const [checkIn, setCheckIn] = useState<Date | null>(new Date(2027, 0, 8));
  const [checkOut, setCheckOut] = useState<Date | null>(new Date(2027, 0, 10));

  if (!template) {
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

  const matchedCard = listingSections
    .flatMap((section) => section.items)
    .find((listing) => String(listing.id) === id);
  const rating = matchedCard?.rating ?? template.fallbackRating;

  const bedroomSlides = [
    {
      title: "Bedroom 1",
      beds: "1 queen bed, 2 single beds",
      image: template.photos[1]?.src ?? template.photos[0].src,
    },
    {
      title: "Bedroom 2",
      beds: "1 queen bed",
      image: template.photos[2]?.src ?? template.photos[0].src,
    },
    {
      title: "Bedroom 3",
      beds: "1 king bed",
      image: template.photos[3]?.src ?? template.photos[0].src,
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

  const locationName = resolveCityLocationLabel(prefix, template.title);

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
          title={template.title}
          copied={copied}
          isSaved={isSaved}
          onShare={handleShare}
          onToggleSave={() => setIsSaved((prev) => !prev)}
        />

        <PhotoGalleryGrid
          photosRef={photosRef}
          photos={template.photos}
          onOpenGallery={() => setShowAllPhotos(true)}
        />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <ListingOverviewColumn
            columnRef={leftColumnRef}
            subtitle={template.subtitle}
            specs={template.specs}
            rating={rating}
            reviewsCount={template.reviewsCount}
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
            listingId={id}
            priceBadge={template.priceBadge}
            headerOffset={headerOffset}
            selectedNights={selectedNights}
            checkIn={checkIn}
            checkOut={checkOut}
            guests={guests}
            onGuestsChange={setGuests}
          />
        </div>

        <GuestReviewsSummary
          rating={rating}
          reviewsCount={template.reviewsCount}
        />

        <ListingLocationMap
          locationLabel={locationName}
          queryLocation={locationName}
        />

        < MeetYourHost/>

        <ThingsToKnowSection />
      </main>

      <ListingModals
        photos={template.photos}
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
