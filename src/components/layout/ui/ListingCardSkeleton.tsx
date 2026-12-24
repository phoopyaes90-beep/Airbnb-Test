const ListingCardSkeleton = () => {
  return (
    <div className="animate-pulse">
      <div className="aspect-[20/19] w-full rounded-2xl bg-gray-200" />

      <div className="mt-2.5 flex flex-col gap-1.5">
        <div className="h-3.5 w-3/4 rounded bg-gray-200" />
        <div className="h-3.5 w-1/2 rounded bg-gray-200" />
        <div className="h-3 w-12 rounded bg-gray-200" />
      </div>
    </div>
  );
};

export default ListingCardSkeleton;
