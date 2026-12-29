import { Link } from "@tanstack/react-router";

interface StickySectionNavProps {
  visible: boolean;
}

export const StickySectionNav = ({ visible }: StickySectionNavProps) => {
  if (!visible) return null;

  return (
    <div className="fixed left-0 right-0 top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-7 text-sm font-medium text-gray-800">
          <a href="#photos" className="py-4 transition-colors hover:text-black">
            Photos
          </a>
          <a
            href="#amenities"
            className="py-4 transition-colors hover:text-black"
          >
            Amenities
          </a>
          <a
            href="#reviews"
            className="py-4 transition-colors hover:text-black"
          >
            Reviews
          </a>
          <a
            href="#location"
            className="py-4 transition-colors hover:text-black"
          >
            Location
          </a>
        </nav>
        <Link
          to="/"
          className="text-sm font-medium text-gray-700 underline underline-offset-2 hover:text-gray-900"
        >
          Back
        </Link>
      </div>
    </div>
  );
};
