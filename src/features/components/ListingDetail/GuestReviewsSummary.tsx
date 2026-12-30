import { useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  KeyRound,
  Map,
  MessageSquare,
  SprayCan,
  Star,
  Tag,
  X,
} from "lucide-react";

interface GuestReviewsSummaryProps {
  rating: number | string;
  reviewsCount?: number | string;
}

interface GuestReview {
  id: string;
  author: string;
  avatar: string;
  tenure: string;
  stars: number;
  dateLabel: string;
  stayType?: string;
  comment: string;
  mentions: string[];
}

const LAUREL_IMAGE_URL =
  "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-GuestFavorite/original/78b7687c-5acf-4ef8-a5ea-eda732ae3b2f.png?im_w=120";

const RATING_BARS = [
  { star: 5, width: "92%" },
  { star: 4, width: "16%" },
  { star: 3, width: "6%" },
  { star: 2, width: "3%" },
  { star: 1, width: "2%" },
];

const CATEGORIES = [
  { label: "Cleanliness", score: "4.8", icon: SprayCan },
  { label: "Accuracy", score: "4.9", icon: CheckCircle2 },
  { label: "Check-in", score: "4.9", icon: KeyRound },
  { label: "Communication", score: "5.0", icon: MessageSquare },
  { label: "Location", score: "4.9", icon: Map },
  { label: "Value", score: "5.0", icon: Tag },
];

export const GUEST_MENTIONS = [
  { label: "Nearby", count: 23, icon: "🏡" },
  { label: "Location", count: 28, icon: "📍" },
  { label: "Hospitality", count: 40, icon: "🛎️" },
  { label: "Cleanliness", count: 23, icon: "🧼" },
  { label: "Walkability", count: 15, icon: "🌿" },
  { label: "Bathroom", count: 19, icon: "🛁" },
  { label: "Indoor spaces", count: 19, icon: "🛋️" },
  { label: "Laundry", count: 5, icon: "🧺" },
  { label: "Comfort", count: 11, icon: "🛌" },
  { label: "Value", count: 10, icon: "🏷️" },
];

const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "r-1",
    author: "Nathamon Wiratchakul",
    avatar: "https://i.pravatar.cc/96?img=47",
    tenure: "5 years on Airbnb",
    stars: 5,
    dateLabel: "1 week ago",
    comment:
      "We had a wonderful stay! Everything went smoothly, and the host was very helpful and responsive. Overall, a great experience. Highly recommended, and we would definitely book again if we return to the area.",
    mentions: ["Hospitality", "Comfort"],
  },
  {
    id: "r-2",
    author: "Anj",
    avatar: "https://i.pravatar.cc/96?img=32",
    tenure: "11 years on Airbnb",
    stars: 5,
    dateLabel: "November 2026",
    comment:
      "Fantastic stay in Chiang Mai! The accommodation was spotless, well-maintained, and located in a great spot close to local sights and food. Smooth check-in and very easy communication throughout the trip.",
    mentions: ["Cleanliness", "Location", "Walkability"],
  },
  {
    id: "r-3",
    author: "Ishaq",
    avatar: "https://i.pravatar.cc/96?img=12",
    tenure: "Washington, District of Columbia",
    stars: 5,
    dateLabel: "3 weeks ago",
    stayType: "Group trip",
    comment:
      "Great place, especially for larger groups. Plenty of beds and bathrooms for everyone. Located close to markets, restaurants and tour operators. The hosts were very accommodating and made everything effortless.",
    mentions: ["Bathroom", "Indoor spaces", "Nearby", "Hospitality"],
  },
  {
    id: "r-4",
    author: "Kath",
    avatar: "https://i.pravatar.cc/96?img=44",
    tenure: "8 years on Airbnb",
    stars: 5,
    dateLabel: "November 2026",
    comment:
      "Everyone was surprised how huge and clean the space is. Lily is so accommodating with our request and needs. Will definitely stay here again if ever we'll visit Chiang Mai again.",
    mentions: ["Indoor spaces", "Cleanliness", "Hospitality"],
  },
  {
    id: "r-5",
    author: "建民",
    avatar: "https://i.pravatar.cc/96?img=60",
    tenure: "8 years on Airbnb",
    stars: 5,
    dateLabel: "November 2026",
    comment:
      "Ten of us stayed. The accommodation was clean and well-equipped. It was worth it. This was my first time booking a homestay in Thailand. The host was friendly, professional, and quick to help with laundry tips.",
    mentions: ["Cleanliness", "Value", "Laundry", "Hospitality"],
  },
  {
    id: "r-6",
    author: "Chen",
    avatar: "https://i.pravatar.cc/96?img=53",
    tenure: "9 years on Airbnb",
    stars: 5,
    dateLabel: "2 weeks ago",
    comment:
      "We had a great and enjoyable stay here. Lily is friend and responsive. The property is located nearby Anusarn market, a happening place with variety of food, shopping for handicrafts, and easy evening walks.",
    mentions: ["Nearby", "Location", "Walkability", "Hospitality"],
  },
];

const VISIBLE_COUNT = 7;
const COMMENT_PREVIEW_LIMIT = 185;

export const GuestReviewsSummary = ({
  rating,
}: GuestReviewsSummaryProps) => {
  const [selectedMention, setSelectedMention] = useState<string | null>(null);
  const [mentionStart, setMentionStart] = useState(0);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [expandedReviews, setExpandedReviews] = useState<Record<string, boolean>>(
    {}
  );
  const [showAllModal, setShowAllModal] = useState(false);
  const [showHowItWorksModal, setShowHowItWorksModal] = useState(false);

  const maxStart = Math.max(0, GUEST_MENTIONS.length - VISIBLE_COUNT);
  const canGoPrev = mentionStart > 0;
  const canGoNext = mentionStart < maxStart;

  const visibleMentions = GUEST_MENTIONS.slice(
    mentionStart,
    mentionStart + VISIBLE_COUNT
  );

  const filteredReviews = selectedMention
    ? GUEST_REVIEWS.filter((r) => r.mentions.includes(selectedMention))
    : GUEST_REVIEWS;

  const handleNext = () => {
    setSlideDir("next");
    setMentionStart(maxStart);
  };

  const handlePrev = () => {
    setSlideDir("prev");
    setMentionStart(0);
  };

  const toggleReviewExpand = (id: string) => {
    setExpandedReviews((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      aria-label="Guest reviews summary"
      className="mt-12 border-t border-gray-200 pb-8 pt-14"
    >
      <style>{`
        @keyframes mentionSlideNext {
          0% {
            opacity: 0.35;
            transform: translateX(28px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes mentionSlidePrev {
          0% {
            opacity: 0.35;
            transform: translateX(-28px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .mention-anim-next {
          animation: mentionSlideNext 320ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .mention-anim-prev {
          animation: mentionSlidePrev 320ms cubic-bezier(0.22, 1, 0.36, 1);
        }
      `}</style>

      {/* Center Guest Favorite Header */}
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-3">
          <img
            src={LAUREL_IMAGE_URL}
            alt=""
            className="h-24 w-auto object-contain sm:h-28"
          />
          <span className="text-[100px] font-[600] leading-[20px] text-[#222222]">
            {rating}
          </span>
          <img
            src={LAUREL_IMAGE_URL}
            alt=""
            className="h-24 w-auto -scale-x-100 object-contain sm:h-28"
          />
        </div>

        <h2 className="mt-3 text-[22px] font-[550] leading-[26px] text-[#222222]">
          Guest favorite
        </h2>
        <p className="mt-1.5 max-w-md text-[18px] font-[400] leading-[24px] text-[#6c6c6c]">
          This home is a guest favorite based on <br /> ratings, reviews, and
          reliability
        </p>
      </div>

      {/* Category Breakdown */}
      <div className="mt-8 grid grid-cols-2 gap-4 pb-6 sm:grid-cols-4 lg:grid-cols-7">
        <div className="col-span-2 sm:col-span-4 lg:col-span-1">
          <div className="text-xs font-semibold text-gray-900">
            Overall rating
          </div>
          <div className="mt-1.5 space-y-1">
            {RATING_BARS.map(({ star, width }) => (
              <div
                key={star}
                className="flex items-center gap-2 text-[11px] leading-none"
              >
                <span className="w-3 text-gray-600">{star}</span>
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-gray-900"
                    style={{ width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {CATEGORIES.map(({ label, score, icon: Icon }) => (
          <div
            key={label}
            className="flex flex-col justify-between border-gray-200 lg:border-l lg:pl-4"
          >
            <div>
              <div className="text-xs font-semibold text-gray-900">{label}</div>
              <div className="mt-0.5 text-sm font-semibold text-gray-900">
                {score}
              </div>
            </div>
            <Icon className="mt-3 h-5 w-5 text-gray-800" strokeWidth={1.5} />
          </div>
        ))}
      </div>

      {/* Guests Mention Chips */}
      <div className="mt-3">
        <h3 className="text-[20px] font-[600] leading-[24px] text-[#222222]">
          Guests mention
        </h3>

        <div className="mt-3 flex items-center justify-start gap-2.5 px-1 py-2">
          {canGoPrev && (
            <button
              type="button"
              aria-label="Previous guest mentions"
              onClick={handlePrev}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white font-semibold shadow-sm transition-transform duration-200 hover:scale-105 hover:bg-gray-100 active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}

          <div
            key={`${mentionStart}-${slideDir}`}
            className={`flex min-w-0 flex-nowrap items-center gap-2 overflow-hidden ${
              slideDir === "next" ? "mention-anim-next" : "mention-anim-prev"
            }`}
          >
            {visibleMentions.map(({ label, count, icon }) => {
              const active = selectedMention === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() =>
                    setSelectedMention((prev) => (prev === label ? null : label))
                  }
                  className={`inline-flex h-12 shrink-0 cursor-pointer items-center gap-1.5 rounded-[10px] border px-3.5 text-[14px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] transition-all duration-200 ${
                    active
                      ? "border-gray-900 bg-gray-900 font-semibold text-white shadow-[0_4px_14px_rgba(0,0,0,0.14)]"
                      : "border-gray-100 bg-white text-gray-900 hover:border-gray-300 hover:shadow-[0_4px_14px_rgba(0,0,0,0.09)]"
                  }`}
                >
                  <span aria-hidden="true">{icon}</span>
                  <span className="whitespace-nowrap">{label}</span>
                  <span className={active ? "text-gray-300" : "text-gray-500"}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {canGoNext && (
            <button
              type="button"
              aria-label="More guest mentions"
              onClick={handleNext}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white font-semibold shadow-sm transition-transform duration-200 hover:scale-105 hover:bg-gray-100 active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Guest Reviews 2-Column Grid */}
      <div className="mt-3 pt-5">
        {selectedMention && (
          <div className="mb-6 flex items-center justify-between text-sm text-gray-600">
            <span>
              Showing reviews mentioning{" "}
              <strong className="font-semibold text-gray-900">
                {selectedMention}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setSelectedMention(null)}
              className="cursor-pointer font-medium text-gray-900 underline hover:text-gray-600"
            >
              Clear filter
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-2">
          {filteredReviews.map((review) => {
            const isExpanded = Boolean(expandedReviews[review.id]);
            const needsTruncate = review.comment.length > COMMENT_PREVIEW_LIMIT;
            const displayComment =
              !needsTruncate || isExpanded
                ? review.comment
                : `${review.comment.slice(0, COMMENT_PREVIEW_LIMIT).trimEnd()}...`;

            return (
              <article key={review.id} className="max-w-xl">
                <div className="flex items-center gap-3.5">
                  <img
                    src={review.avatar}
                    alt={review.author}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-[15px] font-[530] leading-[18px] text-[#222222]">
                      {review.author}
                    </h4>
                    <p className="mt-0.5 text-[14px] font-[400] leading-[18px] text-[#6c6c6c]">
                      {review.tenure}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-[13px] text-[#222222]">
                  <span
                    className="inline-flex items-center gap-0.5"
                    aria-label={`${review.stars} out of 5 stars`}
                  >
                    {Array.from({ length: review.stars }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3 w-3 fill-[#222222] text-[#222222]"
                      />
                    ))}
                  </span>
                  <span className="text-[#6c6c6c]">·</span>
                  <span className="text-[14px] font-[300] leading-[18px] text-[#222222]">
                    {review.dateLabel}
                  </span>
                  {review.stayType && (
                    <>
                      <span className="text-[#6c6c6c]">·</span>
                      <span className="text-[#6c6c6c]">{review.stayType}</span>
                    </>
                  )}
                </div>

                <p className="mt-2 text-[16px] font-[400] leading-[24px] text-[#222222]">
                  {displayComment}
                </p>

                {needsTruncate && (
                  <button
                    type="button"
                    onClick={() => toggleReviewExpand(review.id)}
                    className="mt-2 cursor-pointer text-[18px] font-semibold text-[#222222] underline hover:text-gray-600"
                  >
                    {isExpanded ? "Show less" : "Show more"}
                  </button>
                )}
              </article>
            );
          })}
        </div>

        {/* Show all reviews CTA + How reviews work */}
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="cursor-pointer rounded-xl bg-[#f2f2f2] px-6 py-3.5 text-[16px] font-medium text-[#222222] transition-colors hover:bg-[#e7e7e7]"
          >
            Show all 78 reviews
          </button>

          <button
            type="button"
            onClick={() => setShowHowItWorksModal(true)}
            className="cursor-pointer text-[14px] text-[#6c6c6c] underline hover:text-[#222222]"
          >
            How reviews work
          </button>
        </div>
      </div>

      {/* All Reviews Modal */}
      {showAllModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between px-6 py-4">
              <h4 className="text-lg font-semibold text-[#222222]">
                ★ 78 reviews
              </h4>
              <button
                type="button"
                aria-label="Close reviews modal"
                onClick={() => setShowAllModal(false)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full hover:bg-gray-100"
              >
                <X className="h-5 w-5 text-[#222222]" />
              </button>
            </div>
            <div className="space-y-6 overflow-y-auto p-6">
              {GUEST_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="border-b border-gray-100 pb-6 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={review.avatar}
                      alt={review.author}
                      className="h-11 w-11 rounded-full object-cover"
                    />
                    <div>
                      <div className="text-[15px] font-semibold text-[#222222]">
                        {review.author}
                      </div>
                      <div className="text-xs text-[#6c6c6c]">
                        {review.tenure} · {review.dateLabel}
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-[16px] font-[400] leading-[24px] text-[#222222]">
                    {review.comment}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {showHowItWorksModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowHowItWorksModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-end">
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowHowItWorksModal(false)}
                className="-mr-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full hover:bg-gray-100"
              >
                <X className="h-5 w-5 text-[#222222]" />
              </button>
            </div>

            <h4 className="text-[26px] font-semibold leading-8 text-[#222222]">
              How reviews work
            </h4>

            <div className="mt-5 space-y-5 text-[15px] leading-6 text-[#222222]">
              <p>
                Reviews from past guests help our community learn more about
                each home. By default, reviews are sorted by relevancy.
                Relevancy is based on recency, length, and information that you
                provide to us, such as your booking search, your country, and
                your language preferences.
              </p>
              <p>
                Only the guest who booked the reservation can leave a review, and
                Airbnb only moderates reviews flagged for not following our
                policies.
              </p>
              <p>
                To be eligible for a percentile ranking or guest favorite label,
                listings need at least 5 reviews in the last 4 years. Criteria
                is subject to change.
              </p>
            </div>

            <a
              href="https://www.airbnb.com/help/article/2673"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block text-[15px] font-semibold text-[#222222] underline hover:text-gray-600"
            >
              Learn more in our Help Center
            </a>
          </div>
        </div>
      )}
    </section>
  );
};
