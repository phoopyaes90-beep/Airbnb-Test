import { Heart, Languages, Share } from "lucide-react";

interface ListingHeaderBarProps {
  title: string;
  copied: boolean;
  isSaved: boolean;
  onShare: () => void;
  onToggleSave: () => void;
}

export const ListingHeaderBar = ({
  title,
  copied,
  isSaved,
  onShare,
  onToggleSave,
}: ListingHeaderBarProps) => (
  <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
    <h1 className="flex min-w-0 items-start gap-2 text-xl font-semibold leading-snug text-gray-900 sm:text-[26px]">
      <Languages className="mt-1 h-5 w-5 shrink-0 text-gray-500" />
      <span className="break-words">{title}</span>
    </h1>

    <div className="flex shrink-0 items-center gap-2 text-sm font-medium text-gray-800">
      <button
        type="button"
        onClick={onShare}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 underline underline-offset-2 transition-colors hover:bg-gray-100"
      >
        <Share className="h-4 w-4" />
        <span>{copied ? "Copied" : "Share"}</span>
      </button>

      <button
        type="button"
        onClick={onToggleSave}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 underline underline-offset-2 transition-colors hover:bg-gray-100"
      >
        <Heart
          className={`h-4 w-4 ${
            isSaved ? "fill-[#E00B5A] text-[#E00B5A]" : "text-gray-800"
          }`}
        />
        <span>{isSaved ? "Saved" : "Save"}</span>
      </button>
    </div>
  </div>
);
