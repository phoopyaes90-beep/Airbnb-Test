import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BedroomSlide {
  title: string;
  beds: string;
  image: string;
}

interface WhereYoullSleepSectionProps {
  slides: BedroomSlide[];
}

export const WhereYoullSleepSection = ({
  slides,
}: WhereYoullSleepSectionProps) => {
  const [slideIndex, setSlideIndex] = useState(0);

  const isFirstSlide = slideIndex === 0;
  const isLastSlide = slideIndex >= slides.length - 1;

  const visibleSlides = [
    slides[slideIndex],
    slides[Math.min(slideIndex + 1, slides.length - 1)],
  ];

  return (
    <section className="space-y-5 border-b border-gray-200 pb-10">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 sm:text-[22px]">
          Where you'll sleep
        </h2>

        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-gray-600">
            {slideIndex + 1}/{slides.length}
          </span>
          <button
            type="button"
            aria-label="Previous bedroom"
            disabled={isFirstSlide}
            onClick={() => setSlideIndex((prev) => Math.max(0, prev - 1))}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next bedroom"
            disabled={isLastSlide}
            onClick={() =>
              setSlideIndex((prev) => Math.min(slides.length - 1, prev + 1))
            }
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {visibleSlides.map((room, idx) => (
          <div key={`${room.title}-${idx}`} className="space-y-2.5">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-gray-100">
              <img
                src={room.image}
                alt={room.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-[17px] font-semibold text-gray-900">
                {room.title}
              </h3>
              <p className="text-[14px] text-gray-600">{room.beds}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
