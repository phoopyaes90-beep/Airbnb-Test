const NavbarSkeleton = () => {
  return (
    <header className="sticky top-0 z-50 w-full animate-pulse bg-gray-100">
      {/* Top Bar */}
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Logo */}
        <div className="h-8 w-24 rounded-lg bg-gray-200 sm:h-9 lg:h-10 lg:w-28" />

        {/* Desktop Nav Links */}
        <div className="hidden flex-1 items-center justify-center gap-6 md:flex lg:gap-10">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center gap-2 py-4">
              <div className="h-6 w-6 rounded-full bg-gray-200" />
              <div className="h-4 w-14 rounded-md bg-gray-200" />
            </div>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4">
          <div className="hidden h-9 w-28 rounded-full bg-gray-200 lg:block" />
          <div className="h-9 w-9 rounded-full bg-gray-200" />
          <div className="h-9 w-9 rounded-full bg-gray-200" />
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="flex items-center gap-5 overflow-hidden border-t border-gray-200 px-4 py-2 md:hidden">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="flex shrink-0 flex-col items-center gap-1">
            <div className="h-5 w-5 rounded-full bg-gray-200" />
            <div className="h-2.5 w-10 rounded bg-gray-200" />
          </div>
        ))}
      </div>

      {/* Search Bar */}
      <div className="flex justify-center border-b border-gray-200 px-4 pt-3 pb-6 md:pb-7">
        <div className="hidden h-[68px] w-full max-w-[910px] items-center justify-between rounded-full border border-gray-200 bg-white px-6 shadow-sm md:flex">
          <div className="space-y-1.5">
            <div className="h-2.5 w-12 rounded bg-gray-200" />
            <div className="h-3.5 w-32 rounded bg-gray-200" />
          </div>
          <div className="h-8 w-px bg-gray-200" />
          <div className="space-y-1.5">
            <div className="h-2.5 w-12 rounded bg-gray-200" />
            <div className="h-3.5 w-24 rounded bg-gray-200" />
          </div>
          <div className="h-8 w-px bg-gray-200" />
          <div className="flex items-center gap-4">
            <div className="space-y-1.5">
              <div className="h-2.5 w-20 rounded bg-gray-200" />
              <div className="h-3.5 w-24 rounded bg-gray-200" />
            </div>
            <div className="h-11 w-11 rounded-full bg-gray-200 lg:h-12 lg:w-12" />
          </div>
        </div>

        <div className="flex h-14 w-full items-center gap-3 rounded-full border border-gray-200 bg-white px-4 shadow-sm md:hidden">
          <div className="h-9 w-9 shrink-0 rounded-full bg-gray-200" />
          <div className="space-y-1.5">
            <div className="h-3.5 w-20 rounded bg-gray-200" />
            <div className="h-2.5 w-36 rounded bg-gray-200" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavbarSkeleton;
