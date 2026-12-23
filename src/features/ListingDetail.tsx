import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Star } from "lucide-react";
import { listingSections } from "../components/HeroSection/data";
// ကိုယ့် path အတိုင်း ပြင်ပါ

const ListingDetail = () => {
  const { id } = useParams({ from: "/listing/$id" });

  // မြို့အားလုံးထဲကနေ id တူတဲ့ listing ကို ရှာမယ်
  const allListings = listingSections.flatMap((section) => section.items);
  const item = allListings.find((listing) => String(listing.id) === id);

  if (!item) {
    return (
      <div className="mx-auto max-w-[1440px] px-8 py-16 text-center">
        <h2 className="text-2xl font-semibold text-gray-900">
          Listing not found
        </h2>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-[1120px] px-6 py-8">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft size={16} />
        Back to listings
      </Link>

      <h1 className="text-3xl font-semibold text-gray-900">{item.title}</h1>

      <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
        <span className="inline-flex items-center gap-1 font-medium text-gray-900">
          <Star size={14} className="fill-gray-900 text-gray-900" />
          {item.rating}
        </span>
        {item.isGuestFavorite && (
          <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-900">
            Guest favorite
          </span>
        )}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl">
        <img
          src={item.image}
          alt={item.title}
          className="h-[420px] w-full object-cover"
        />
      </div>

      <div className="mt-8 flex flex-col justify-between gap-6 border-t border-gray-200 pt-6 md:flex-row">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            About this place
          </h2>
          <p className="mt-2 max-w-2xl text-gray-600">
            Enjoy a comfortable stay at {item.title}. Clean spaces, convenient
            location, and great amenities ready for your trip.
          </p>
        </div>

        <div className="h-fit min-w-[280px] rounded-2xl border border-gray-200 p-6 shadow-md">
          <p className="text-lg font-semibold text-gray-900">{item.price}</p>
          <button
            type="button"
            className="mt-4 w-full rounded-xl bg-[#E00B5A] py-3 text-sm font-semibold text-white transition hover:bg-[#C90050]"
          >
            Reserve
          </button>
        </div>
      </div>
    </main>
  );
};

export default ListingDetail;
