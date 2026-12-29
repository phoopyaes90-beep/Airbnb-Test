import type { RefObject } from "react";
import { LayoutGrid } from "lucide-react";

interface PhotoItem {
  src: string;
  alt: string;
}

interface PhotoGalleryGridProps {
  photosRef: RefObject<HTMLDivElement | null>;
  photos: PhotoItem[];
  onOpenGallery: () => void;
}

export const PhotoGalleryGrid = ({
  photosRef,
  photos,
  onOpenGallery,
}: PhotoGalleryGridProps) => (
  <div
    id="photos"
    ref={photosRef}
    className="relative grid grid-cols-1 gap-2 overflow-hidden rounded-2xl md:h-[420px] md:grid-cols-4 md:grid-rows-2"
  >
    <button
      type="button"
      onClick={onOpenGallery}
      className="h-[260px] w-full overflow-hidden bg-gray-100 md:col-span-2 md:row-span-2 md:h-full"
    >
      <img
        src={photos[0].src}
        alt={photos[0].alt}
        className="h-full w-full object-cover"
      />
    </button>

    {photos.slice(1, 5).map((photo) => (
      <button
        key={photo.alt}
        type="button"
        onClick={onOpenGallery}
        className="hidden h-full w-full overflow-hidden bg-gray-100 md:block"
      >
        <img
          src={photo.src}
          alt={photo.alt}
          className="h-full w-full object-cover"
        />
      </button>
    ))}

    <button
      type="button"
      onClick={onOpenGallery}
      className="absolute bottom-4 right-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-900 bg-white px-3.5 py-2 text-xs font-medium text-gray-900 shadow-sm transition-colors hover:bg-gray-50"
    >
      <LayoutGrid className="h-3.5 w-3.5" />
      <span>Show all photos</span>
    </button>
  </div>
);
