import { ChevronLeft, ChevronRight, Keyboard } from "lucide-react";
import {
  BLOCKED_DAYS,
  MONTHS,
  WEEK_DAYS,
  formatDisplayDate,
  toDateKey,
} from "./data";

interface DateRangeCalendarProps {
  locationName: string;
  selectedNights: number;
  baseMonthOffset: number;
  checkIn: Date | null;
  checkOut: Date | null;
  onChangeMonthOffset: (updater: (prev: number) => number) => void;
  onSelectDate: (date: Date) => void;
  onClearDates: () => void;
}

export const DateRangeCalendar = ({
  locationName,
  selectedNights,
  baseMonthOffset,
  checkIn,
  checkOut,
  onChangeMonthOffset,
  onSelectDate,
  onClearDates,
}: DateRangeCalendarProps) => {
  const firstMonthDate = new Date(2027, baseMonthOffset, 1);
  const secondMonthDate = new Date(2027, baseMonthOffset + 1, 1);

  const renderMonth = (year: number, monthIndex: number) => {
    const firstDayOfWeek = new Date(year, monthIndex, 1).getDay();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const cells: (number | null)[] = [
      ...Array(firstDayOfWeek).fill(null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];

    return (
      <div className="w-full">
        <div className="mb-4 text-center text-sm font-semibold text-gray-900">
          {MONTHS[monthIndex]} {year}
        </div>

        <div className="mb-2 grid grid-cols-7 text-center text-xs font-medium text-gray-500">
          {WEEK_DAYS.map((d, idx) => (
            <div key={idx} className="py-1">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-1 text-center text-sm">
          {cells.map((day, idx) => {
            if (!day) return <div key={`empty-${idx}`} />;

            const currentDate = new Date(year, monthIndex, day);
            const key = toDateKey(year, monthIndex, day);
            const isBlocked = BLOCKED_DAYS.has(key);

            const isStart =
              checkIn && currentDate.toDateString() === checkIn.toDateString();
            const isEnd =
              checkOut &&
              currentDate.toDateString() === checkOut.toDateString();
            const isInRange =
              checkIn &&
              checkOut &&
              currentDate > checkIn &&
              currentDate < checkOut;

            return (
              <button
                key={key}
                type="button"
                disabled={isBlocked}
                onClick={() => onSelectDate(currentDate)}
                className={`relative mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm transition-colors ${
                  isBlocked
                    ? "cursor-not-allowed text-gray-300 line-through"
                    : isStart || isEnd
                      ? "cursor-pointer bg-gray-900 font-semibold text-white"
                      : isInRange
                        ? "cursor-pointer bg-gray-100 font-medium text-gray-900"
                        : "cursor-pointer font-medium text-gray-900 hover:border hover:border-gray-900"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section
      id="location"
      className="scroll-mt-28 space-y-5  pb-10"
    >
      <div>
        <h2 className="text-xl font-semibold text-gray-900 sm:text-[22px]">
          {selectedNights} {selectedNights === 1 ? "night" : "nights"} in{" "}
          {locationName}
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          {checkIn && checkOut
            ? `${formatDisplayDate(checkIn)} - ${formatDisplayDate(checkOut)}`
            : "Select your check-in and checkout dates"}
        </p>
      </div>

      <div className="relative mt-10">
        <div className="pointer-events-none absolute left-0 right-0 top-0 flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => onChangeMonthOffset((prev) => prev - 1)}
            className="pointer-events-auto cursor-pointer rounded-full p-1.5 text-gray-800 hover:bg-gray-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => onChangeMonthOffset((prev) => prev + 1)}
            className="pointer-events-auto cursor-pointer rounded-full p-1.5 text-gray-800 hover:bg-gray-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {renderMonth(
            firstMonthDate.getFullYear(),
            firstMonthDate.getMonth()
          )}
          {renderMonth(
            secondMonthDate.getFullYear(),
            secondMonthDate.getMonth()
          )}
        </div>
      </div>

      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          aria-label="Keyboard shortcuts"
          className="cursor-pointer rounded-lg p-1.5 text-gray-700 hover:bg-gray-100"
        >
          <Keyboard className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={onClearDates}
          className="cursor-pointer text-sm font-semibold text-gray-900 underline underline-offset-2 hover:text-black"
        >
          Clear dates
        </button>
      </div>
    </section>
  );
};
