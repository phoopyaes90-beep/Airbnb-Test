import { X } from "lucide-react";
import { AMENITIES_LIST, EXTRA_AMENITIES } from "./data";

interface PhotoItem {
  src: string;
  alt: string;
}

interface ListingModalsProps {
  photos: PhotoItem[];
  showAboutModal: boolean;
  showAllAmenitiesModal: boolean;
  showAllPhotos: boolean;
  onCloseAbout: () => void;
  onCloseAmenities: () => void;
  onClosePhotos: () => void;
}

export const ListingModals = ({
  photos,
  showAboutModal,
  showAllAmenitiesModal,
  showAllPhotos,
  onCloseAbout,
  onCloseAmenities,
  onClosePhotos,
}: ListingModalsProps) => (
  <>
    {showAboutModal && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 sm:p-6"
        onClick={onCloseAbout}
      >
        <div
          className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onCloseAbout}
              aria-label="Close"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-gray-800 transition hover:bg-gray-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <h2 className="mt-4 text-2xl font-semibold text-gray-900">
            About this space
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-700">
            <p>
              Stay in this home in the city center and let your family enjoy all
              the conveniences close at hand.
            </p>
            <p>
              This villa J11 near Walking Street Pattaya is a truly exciting
              holiday resort! The villa is a brand new modern luxury pool villa
              with 5 spacious bedrooms, each with its own bathroom and shower for
              privacy and comfort. The villa also has a pool table, barbecue and
              stereo for you and your family or friends to enjoy. The villa is
              very well located in the heart of Pattaya, just 1.5km from the
              beach and Walking Street, making it easy to enjoy the beautiful
              beaches and bustling Walking Street. Also, there is a 7-Eleven
              supermarket near the villa, just 300m away, convenient for your
              daily needs.
            </p>

            <div className="space-y-1.5 pt-2">
              <h3 className="text-base font-semibold text-gray-900">
                Other things to note
              </h3>
              <p className="font-medium text-gray-900">
                Important Notice ❗️❗️❗️
              </p>
              <p>
                Any use of illegal drugs or other illegal activity will
                automatically trigger a cancellation of the booking and eviction
                from the property.
              </p>
            </div>
          </div>
        </div>
      </div>
    )}

    {showAllAmenitiesModal && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        onClick={onCloseAmenities}
      >
        <div
          className="max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              What this place offers
            </h3>
            <button
              type="button"
              onClick={onCloseAmenities}
              className="cursor-pointer rounded-full p-1.5 text-gray-700 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="mb-3 text-sm font-semibold text-gray-900">
                Highlights & safety
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {AMENITIES_LIST.map(({ label, icon: Icon, available }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 text-sm text-gray-800"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-gray-700" />
                    <span
                      className={
                        available
                          ? "text-gray-800"
                          : "text-gray-500 line-through"
                      }
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-semibold text-gray-900">
                More amenities
              </h4>
              <ul className="grid grid-cols-1 gap-2.5 text-sm text-gray-700 sm:grid-cols-2">
                {EXTRA_AMENITIES.map((amenity) => (
                  <li key={amenity}>• {amenity}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    )}

    {showAllPhotos && (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 p-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-4 flex items-center justify-between text-white">
            <span className="text-sm font-medium">
              All photos ({photos.length})
            </span>
            <button
              type="button"
              onClick={onClosePhotos}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-sm"
            >
              <X className="h-4 w-4" />
              Close
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {photos.map((photo) => (
              <img
                key={photo.alt}
                src={photo.src}
                alt={photo.alt}
                className="h-72 w-full rounded-xl object-cover"
              />
            ))}
          </div>
        </div>
      </div>
    )}
  </>
);
