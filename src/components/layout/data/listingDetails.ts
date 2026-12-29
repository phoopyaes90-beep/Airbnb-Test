export type ListingDetailTemplate = {
  title: string
  subtitle: string
  specs: string
  fallbackRating: string
  reviewsCount: number
  priceBadge: string
  photos: { src: string; alt: string }[]
}

const DEFAULT_PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    alt: 'Main view',
  },
  {
    src: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=900&q=80',
    alt: 'Pool view',
  },
  {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    alt: 'Bedroom',
  },
  {
    src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
    alt: 'Lounge',
  },
  {
    src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
    alt: 'Living area',
  },
]

const city = (
  subtitle: string,
  title: string,
  specs = '4 guests · 2 bedrooms · 2 beds · 2 baths',
  fallbackRating = '4.9',
  reviewsCount = 80,
): ListingDetailTemplate => ({
  title,
  subtitle,
  specs,
  fallbackRating,
  reviewsCount,
  priceBadge: 'Prices include all fees',
  photos: DEFAULT_PHOTOS,
})

export const CITY_TEMPLATES: Record<string, ListingDetailTemplate> = {
  'pattaya-': city(
    'Entire home in Pattaya, Thailand',
    'Brand new luxury single-family 5-bedroom, 6-bathroom pool villa J11 near Pattaya Walking Street',
    '10 guests · 5 bedrooms · 5 beds · 6 baths',
    '4.99',
    78,
  ),
  'manila-': city(
    'Entire condo in Manila, Philippines',
    'Modern High-Rise Condo in Manila with City View & Pool',
  ),
  'bangkok-': city(
    'Entire apartment in Bangkok, Thailand',
    'Central Bangkok Apartment near Skytrain',
  ),
  'tokyo-': city(
    'Entire apartment in Tokyo, Japan',
    'Cozy Tokyo Stay near Station',
  ),
  'chiangmai-': city(
    'Entire villa in Chiang Mai, Thailand',
    'Peaceful Garden Villa in Chiang Mai Old City',
  ),
  'sydney-': city(
    'Entire apartment in Sydney, Australia',
    'Harbourside Apartment near Sydney Opera House',
  ),
  'montreal-': city(
    'Entire loft in Montreal, Canada',
    'Bright Old Montreal Loft near Downtown',
  ),
  'paris-': city(
    'Entire apartment in Paris, France',
    'Classic Parisian Apartment with Balcony View',
  ),
}
