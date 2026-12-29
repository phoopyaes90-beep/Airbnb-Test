import { useState } from "react";

interface ThingsToKnowSectionProps {
  instantBookIconUrl?: string;
  checkInIconUrl?: string;
  houseRulesIconUrl?: string;
  safetyIconUrl?: string;
  cancellationIconUrl?: string;
  checkInTime?: string;
  checkOutTime?: string;
  houseRulesSummary?: string;
  houseRulesDetails?: string[];
  safetySummary?: string;
  safetyDetails?: string[];
  cancellationSummary?: string;
  cancellationDetails?: string[];
}

export const ThingsToKnowSection = ({
  instantBookIconUrl = "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/9a411ca0-290b-4bda-b863-e8446ff4faff.png?im_w=120",
  checkInIconUrl = "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/90baef02-bdb5-41d8-a40e-9278553cf662.png?im_w=120",
  houseRulesIconUrl = "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/4a7ad12f-1fd6-45db-bea6-0a3bcf52a77d.png?im_w=120",
  safetyIconUrl = "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/ced57f3f-102a-466e-afb6-65a639f75027.png?im_w=120",
  cancellationIconUrl = "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/3c69975a-4679-4b13-8a03-ab4921f5658f.png?im_w=120",
  checkInTime = "Check in after 3:00 PM",
  checkOutTime = "Self check-in with keypad",
  houseRulesSummary = "Review these details for a smooth stay.",
  houseRulesDetails = [
    "No smoking inside the property.",
    "Pets allowed with prior notice.",
    "Quiet hours after 10:00 PM.",
  ],
  safetySummary = "Exterior security cameras on property, carbon monoxide alarm, smoke alarm",
  safetyDetails = [
    "Exterior security cameras are installed at the entrance and driveway.",
    "Smoke alarm and carbon monoxide alarm are tested regularly.",
  ],
  cancellationSummary = "Review this host's full policy for details.",
  cancellationDetails = [
    "Full refund if cancelled before December 31.",
    "50% refund of nightly rate if cancelled before January 1 check-in.",
  ],
}: ThingsToKnowSectionProps) => {
  const [openModal, setOpenModal] = useState<
    "rules" | "safety" | "cancellation" | null
  >(null);

  return (
    <section
      id="things-to-know"
      aria-label="Things to know"
      className="mt-12 w-full border-t border-gray-200 pt-12 text-[#222222]"
    >
      <h2 className="mb-7 text-[22px] font-semibold tracking-tight">
        Things to know
      </h2>

      <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3 md:items-start">
        {/* Row 1, Col 1: Instant Book */}
        <div>
          <img
            src={instantBookIconUrl}
            alt="Instant Book"
            className="h-8 w-8 object-contain"
          />
          <h3 className="mt-3 text-[15px] font-semibold leading-[20px] text-[#222222]">
  Instant Book
</h3>

          <p className="text-[15px] leading-6 text-gray-500">
            You can book this stay without waiting for host approval.
          </p>
        </div>

        {/* Row 1, Col 2: Check-in */}
        <div>
          <img
            src={checkInIconUrl}
            alt={checkInTime}
            className="h-8 w-8 object-contain"
          />
          <h3 className="mt-3 text-[15px] font-semibold leading-[20px] text-[#222222]">
            {checkInTime}
          </h3>
          <p className="text-[15px] leading-6 text-gray-500">
            {checkOutTime}
          </p>
        </div>

        {/* Row 1-2, Col 3: House rules */}
        <div className="md:row-span-2">
          <img
            src={houseRulesIconUrl}
            alt="House rules"
            className="h-8 w-8 object-contain"
          />
          <h3 className="mt-3 text-[15px] font-semibold leading-[20px] text-[#222222]">
            House rules
          </h3>
          <p className="text-[15px] leading-6 text-gray-500">
            {houseRulesSummary}
          </p>
          <button
            type="button"
            onClick={() => setOpenModal("rules")}
            className="cursor-pointer text-[15px] leading-6 text-gray-500 underline underline-offset-2 hover:text-black"
          >
            Show more
          </button>
        </div>

        {/* Row 2, Col 1: Safety & property */}
        <div>
          <img
            src={safetyIconUrl}
            alt="Safety & property"
            className="h-8 w-8 object-contain"
          />
          <h3 className="mt-3 text-[15px] font-semibold leading-[20px] text-[#222222]">
            Safety & property
          </h3>
          <p className="text-[15px] leading-6 text-gray-500">
            {safetySummary}
          </p>
          <button
            type="button"
            onClick={() => setOpenModal("safety")}
            className="cursor-pointer text-[15px] leading-6 text-gray-500 underline underline-offset-2 hover:text-black"
          >
            Show more
          </button>
        </div>

        {/* Row 2, Col 2: Cancellation */}
        <div>
          <img
            src={cancellationIconUrl}
            alt="Cancellation policy"
            className="h-8 w-8 object-contain"
          />
          <h3 className="mt-3 text-[15px] font-semibold leading-[20px] text-[#222222]">
            Free cancellation before December 31. Cancel before check-in on
            January 1 for a partial refund.
          </h3>
          <p className="text-[15px] leading-6 text-gray-500">
            {cancellationSummary}
          </p>
          <button
            type="button"
            onClick={() => setOpenModal("cancellation")}
            className="cursor-pointer text-[15px] leading-6 text-gray-500 underline underline-offset-2 hover:text-black"
          >
            Show more
          </button>
        </div>
      </div>

      {openModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setOpenModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <h3 className="text-lg font-semibold">
                {openModal === "rules" && "House rules"}
                {openModal === "safety" && "Safety & property"}
                {openModal === "cancellation" && "Cancellation policy"}
              </h3>
              <button
                type="button"
                onClick={() => setOpenModal(null)}
                className="cursor-pointer rounded-lg px-2.5 py-1 text-sm font-medium text-gray-600 hover:bg-gray-100"
              >
                Close
              </button>
            </div>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-gray-700">
              {openModal === "rules" &&
                houseRulesDetails.map((item) => <li key={item}>{item}</li>)}
              {openModal === "safety" &&
                safetyDetails.map((item) => <li key={item}>{item}</li>)}
              {openModal === "cancellation" &&
                cancellationDetails.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};

export default ThingsToKnowSection;
