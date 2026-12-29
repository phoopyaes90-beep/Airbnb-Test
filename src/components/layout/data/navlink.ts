import type { NavItem } from "../../../types/navType";
import allImg from "../../../assets/all.png";
import homeImg from "../../../assets/home.png";
import hotelImg from "../../../assets/hotel.png";
import experienceImg from "../../../assets/experience.png";
import serviceImg from "../../../assets/service.png";

export const navlists: NavItem[] = [
  {
    title: "All",
    href: "/",
    image: allImg,
  },
  {
    title: "Homes",
    href: "/homes",
    image: homeImg,
  },
  {
    title: "Hotels",
    href: "/hotels",
    image: hotelImg,
  },
  {
    title: "Experiences",
    href: "/experiences",
    image: experienceImg,
  },
  {
    title: "Services",
    href: "/services",
    image: serviceImg,
  },
];
