import ListingCardSkeleton from "./ListingCardSkeleton";

type ListingSectionSkeletonProps = {
  cardCount?: number;
};

const ListingSectionSkeleton = ({
  cardCount = 6,
}: ListingSectionSkeletonProps) => {
  return (
    <section className="mx-auto max-w-[1440px] animate-pulse px-8 py-8">
      <div className="mb-4 flex items-start justify-between">
        <div className="space-y-2">
          <div className="h-6 w-52 rounded-md bg-gray-200" />
          <div className="h-4 w-36 rounded-md bg-gray-200" />
        </div>

        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gray-200" />
          <div className="h-8 w-8 rounded-full bg-gray-200" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 pb-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {Array.from({ length: cardCount }).map((_, index) => (
          <ListingCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
};

export default ListingSectionSkeleton;
