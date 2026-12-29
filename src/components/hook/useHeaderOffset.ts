import { useEffect, useState } from "react";

export const useHeaderOffset = (dep: unknown, fallback = 96) => {
  const [headerOffset, setHeaderOffset] = useState(fallback);

  useEffect(() => {
    const updateOffsets = () => {
      const headerEl = document.querySelector("header") as HTMLElement | null;
      const headerHeight = headerEl
        ? Math.round(headerEl.getBoundingClientRect().height)
        : 0;

      setHeaderOffset(headerHeight + 24);
    };

    updateOffsets();
    window.addEventListener("scroll", updateOffsets, { passive: true });
    window.addEventListener("resize", updateOffsets);
    return () => {
      window.removeEventListener("scroll", updateOffsets);
      window.removeEventListener("resize", updateOffsets);
    };
  }, [dep]);

  return headerOffset;
};
