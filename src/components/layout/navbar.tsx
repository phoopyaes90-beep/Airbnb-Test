import { Link, useRouterState } from "@tanstack/react-router";
import {
  CircleUserRound,
  Compass,
  ConciergeBell,
  Globe,
  HelpCircle,
  Hotel,
  House,
  Menu,
  Search,
} from "lucide-react";
import type { NavItem } from "../../types/navType";
import { useEffect, useRef, useState } from "react";
import AuthModal from "../auth/AuthModal";


const navlists: NavItem[] = [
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

const Navbar = () => {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const isNavActive = (nav: NavItem) => {
    if (pathname === "/" || pathname === "/homes") {
      return nav.title === "All";
    }
    return pathname === nav.href;
  };

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  const openAuthFromMenu = () => {
    setIsMenuOpen(false);
    setIsAuthOpen(true);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-gray-100">
        {/* Top Bar */}
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
          {/* Logo */}
          <Link to="/" className="shrink-0">
            <img
              src="/Frame(1).svg"
              alt="Logo"
              className="h-8 w-auto object-contain sm:h-9 lg:h-10"
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden flex-1 items-center justify-center gap-6 md:flex lg:gap-10">
            {navlists.map((nav) => {
              const Icon = nav.icon;
              const active = isNavActive(nav);

              return (
                <Link
                  key={nav.title}
                  to={nav.href}
                  className={`relative flex items-center gap-2 py-4 text-[15px] transition font-[inherit] lg:gap-3 lg:py-5 lg:text-[17px] ${
                    active
                      ? "font-semibold text-gray-900 after:absolute after:bottom-0 after:left-1/2 after:h-[2.5px] after:w-14 after:-translate-x-1/2 after:rounded-full after:bg-gray-900"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <Icon size={24} strokeWidth={1.8} className="lg:h-7 lg:w-7" />
                  <span>{nav.title}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div ref={menuRef} className="relative flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4">
            <button
              type="button"
              onClick={openAuthFromMenu}
              className="hidden rounded-full px-4 py-3 text-sm font-medium hover:bg-gray-200/70 lg:block"
            >
              Become a host
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                setIsAuthOpen(true);
              }}
              aria-label="Account"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-gray-300 shadow-sm hover:shadow-md"
            >
              <CircleUserRound size={19} className="text-gray-500" />
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white shadow-sm hover:shadow-md"
            >
              <Menu size={19} />
            </button>

            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div className="absolute right-0 top-12 z-50 w-72 overflow-hidden rounded-2xl border border-gray-200 bg-white py-2 shadow-[0_12px_32px_rgba(0,0,0,0.14)]">
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-1020 transition hover:bg-gray-50"
                >
                  <Globe size={18} className="text-gray-600" />
                  <span>Languages & currency</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-1020 transition hover:bg-gray-50"
                >
                  <HelpCircle size={18} className="text-gray-600" />
                  <span>Help Center</span>
                </button>

                <div className="my-1.5 border-t border-gray-200" />

                <button
                  type="button"
                  onClick={openAuthFromMenu}
                  className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition hover:bg-gray-50"
                >
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Become a host
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
                      It's easy to start hosting and earn extra income.
                    </p>
                  </div>
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-lg">
                    🏡
                  </span>
                </button>

                <div className="my-1.5 border-t border-gray-200" />

                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full px-4 py-2.5 text-left text-sm text-gray-800 transition hover:bg-gray-50"
                >
                  Refer a Host
                </button>

                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full px-4 py-2.5 text-left text-sm text-gray-1020 transition hover:bg-gray-50"
                >
                  Find a co-host
                </button>

                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full px-4 py-2.5 text-left text-sm text-gray-1020 transition hover:bg-gray-50"
                >
                  Gift cards
                </button>

                <div className="my-1.5 border-t border-gray-200" />

                <button
                  type="button"
                  onClick={openAuthFromMenu}
                  className="block w-full px-4 py-3 text-left text-sm font-medium text-gray-1020 transition hover:bg-gray-50"
                >
                  Log in or sign up
                </button>
              </div>
            )}
          </div>
        </div>

        
        <nav className="flex items-center gap-5 overflow-x-auto border-t border-gray-100 px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
          {navlists.map((nav) => {
            const Icon = nav.icon;
            const active = isNavActive(nav);

            return (
              <Link
                key={nav.title}
                to={nav.href}
                className={`relative flex shrink-0 flex-col items-center gap-1 py-1 text-xs transition font-[inherit] ${
                  active
                    ? "font-semibold text-gray-900 after:absolute after:bottom-0 after:left-1/2 after:h-[2.5px] after:w-10 after:-translate-x-1/2 after:rounded-full after:bg-gray-900"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                <Icon size={20} strokeWidth={1.8} />
                <span>{nav.title}</span>
              </Link>
            );
          })}
        </nav>

        {/* Search Bar */}
        <div className="search-bar flex justify-center border-b border-gray-200 px-4 pt-3 pb-6 md:pb-7">
          {/* Desktop & Tablet Search Bar */}
          <div className="hidden w-full max-w-[910px] grid-cols-[1fr_1px_1fr_1px_1fr_auto] items-stretch overflow-hidden rounded-full border border-gray-200 bg-white shadow-md md:grid">
            {/* Where */}
            <button className="where relative z-10 flex h-full w-full flex-col items-start justify-center rounded-full px-5 py-3 text-left transition-colors duration-200 hover:bg-[#EBEBEB] lg:px-7">
              <span className="text-[12px] font-semibold text-gray-900">
                Where
              </span>
              <span className="truncate text-sm text-gray-500">
                Search destinations
              </span>
            </button>

            {/* Divider 1 */}
            <div className="divider my-2 w-px bg-gray-200" />

            {/* When */}
            <button className="when relative z-10 flex h-full w-full flex-col items-start justify-center rounded-full px-5 py-3 text-left transition-colors duration-200 hover:bg-[#EBEBEB] lg:px-7">
              <span className="text-[12px] font-semibold text-gray-900">
                When
              </span>
              <span className="truncate text-sm text-gray-500">Add dates</span>
            </button>

            {/* Divider 2 */}
            <div className="divider my-2 w-px bg-gray-200" />

            {/* Type of Service + Search */}
            <div className="service relative z-10 flex h-full w-full rounded-full transition-colors duration-200 hover:bg-[#EBEBEB]">
              <button className="flex h-full min-w-0 flex-1 flex-col items-start justify-center rounded-full px-5 py-3 text-left lg:px-7">
                <span className="truncate text-[12px] font-semibold text-gray-900">
                  Type of service
                </span>
                <span className="truncate text-sm text-gray-500">
                  Add service
                </span>
              </button>

              <div className="flex items-center pr-2">
                <button className="relative z-20 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E00B5A] text-white transition hover:bg-[#C90050] lg:h-12 lg:w-12">
                  <Search size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <button className="flex w-full items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-left shadow-md md:hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E00B5A] text-white">
              <Search size={18} />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-semibold text-gray-900">
                Where to?
              </span>
              <span className="truncate text-xs text-gray-500">
                Anywhere · Add dates · Add service
              </span>
            </div>
          </button>
        </div>
      </header>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
};

export default Navbar;
