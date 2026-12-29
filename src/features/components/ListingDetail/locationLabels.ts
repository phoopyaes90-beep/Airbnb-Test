export const CITY_LOCATION_LABELS: Record<string, string> = {
  bangkok: "Watthana, Krung Thep Maha Nakhon, Thailand",
  chiangmai: "Amphoe Mueang Chiang Mai, Chang Wat Chiang Mai, Thailand",
  pattaya: "Bang Lamung District, Chon Buri, Thailand",
  tokyo: "Shibuya City, Tokyo, Japan",
  sydney: "Surry Hills, New South Wales, Australia",
  montreal: "Plateau-Mont-Royal, Quebec, Canada",
  paris: "Le Marais, Île-de-France, France",
  manila: "Makati, Metro Manila, Philippines",
};

export const resolveCityLocationLabel = (
  prefix: string | undefined,
  title: string
): string => {
  const normalizedPrefix = (prefix ?? "").toLowerCase().replace(/-$/, "");
  return (
    CITY_LOCATION_LABELS[normalizedPrefix] ||
    title.split(" in ")[1]?.split(",")[0] ||
    normalizedPrefix ||
    "Bangkok, Thailand"
  );
};
