import {
  AlarmSmoke,
  Car,
  Laptop,
  Snowflake,
  Tv,
  UtensilsCrossed,
  WashingMachine,
  Waves,
  Wifi,
} from "lucide-react";

export const AMENITIES_LIST = [
  { label: "Kitchen", icon: UtensilsCrossed, available: true },
  { label: "Wifi", icon: Wifi, available: true },
  { label: "Dedicated workspace", icon: Laptop, available: true },
  { label: "Free parking on premises", icon: Car, available: true },
  {
    label: "Private pool - available all year, open 24 hours",
    icon: Waves,
    available: true,
  },
  { label: "TV", icon: Tv, available: true },
  { label: "Washer", icon: WashingMachine, available: true },
  { label: "Air conditioning", icon: Snowflake, available: true },
  { label: "Smoke alarm", icon: AlarmSmoke, available: false },
  { label: "Carbon monoxide alarm", icon: AlarmSmoke, available: false },
];

export const EXTRA_AMENITIES = [
  "Outdoor dining area",
  "BBQ grill",
  "Private patio or balcony",
  "Private backyard",
  "Hair dryer",
  "Hot water",
  "Bed linens",
  "Extra pillows and blankets",
  "Security cameras on property",
  "Self check-in",
];

export const WEEK_DAYS = ["S", "M", "T", "W", "T", "F", "S"];

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const BLOCKED_DAYS = new Set<string>([
  "2027-01-01",
  "2027-01-02",
  "2027-01-03",
  "2027-01-04",
  "2027-01-05",
  "2027-01-06",
  "2027-01-07",
  "2027-01-20",
  "2027-01-21",
  "2027-02-07",
  "2027-02-08",
  "2027-02-22",
  "2027-02-23",
  "2027-02-24",
  "2027-02-25",
  "2027-02-26",
]);

export const toDateKey = (year: number, month: number, day: number) =>
  `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

export const formatDisplayDate = (date: Date) =>
  `${SHORT_MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;

export const formatShortDate = (date: Date) =>
  `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
