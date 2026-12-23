export type ListingItem = {
  id: string | number;
  title: string;
  price: string;
  rating: string;
  image: string;
  isGuestFavorite?: boolean;
};

export type ListingSectionData = {
  id: string;
  title: string;
   subtitle?: string;
  href: string;
  items: ListingItem[];
};
