import { Compass, ConciergeBell, Globe, Hotel, House } from "lucide-react";
import type { NavItem } from "../../../types/navType";


export const navlists: NavItem[] = [
  {
    title: "All",
    href: "/",
    icon: Globe,
  },
  {
    title: "Homes",
    href: "/homes",
    icon: House,
  },
  {
    title: "Hotels",
    href: "/hotels",
    icon: Hotel,
  },
  {
    title: "Experiences",
    href: "/experiences",
    icon: Compass,
  },
  {
    title: "Services",
    href: "/services",
    icon: ConciergeBell,
  },
];
