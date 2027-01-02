import { Link, useRouterState } from "@tanstack/react-router";
import {
  CircleUserRound,
  Globe,
  HelpCircle,
  LogOut,
  Menu,
  Search,
} from "lucide-react";
import type { NavItem } from "../../types/navType";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import AuthModal from "../auth/AuthModal";
import { useAuth } from "../../contexts/authContext";
import { navlists } from "./data/navlink";
import NavbarSkeleton from "./ui/NavbarSkeleton";

gsap.registerPlugin(useGSAP);

type NavbarProps = {
  isLoading?: boolean;
};

const Navbar = ({ isLoading = false }: NavbarProps) => {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const { user, isLoading: isAuthLoading, logout } = useAuth();

  const isNavActive = (nav: NavItem) => {
    if (pathname === "/" || pathname === "/homes") {
      return nav.title === "All";
    }
    return pathname === nav.href;
  };

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isLoading) return;

      gsap.fromTo(
        "[data-nav-img]",
        {
          opacity: 0,
          scale: 0.65,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.65,
          ease: "back.out(2.3)",
          stagger: {
            each: 0.1,
            from: "start",
          },
          clearProps: "transform",
        }
      );
    },
    { scope: headerRef, dependencies: [isLoading] }
  );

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

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await logout();
    } finally {
      setIsLoggingOut(false);
      setIsMenuOpen(false);
    }
  };

  const displayName = user?.name?.trim() || user?.email || "Account";
  const userRole = user?.role ?? "MEMBER";
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  if (isLoading) {
    return <NavbarSkeleton />;
  }

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 w-full bg-gray-100 font-sans antialiased"
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
          <Link to="/" className="shrink-0">
            <img
              src="/Frame(1).svg"
              alt="Logo"
              className="h-8 w-auto object-contain sm:h-9 lg:h-10"
            />
          </Link>
          <nav className="hidden flex-1 items-center justify-center gap-3 md:flex lg:gap-10">
            {navlists.map((nav) => {
              const Icon = nav.icon;
              const active = isNavActive(nav);

              return (
                <Link
                  key={nav.title}
                  to={nav.href}
                  className={`group relative flex items-center gap-1 py-2 text-[15px] transition font-[inherit] lg:gap-1.5 lg:py-2.5 lg:text-[16px] ${
                    active
                      ? "font-bold text-black after:absolute after:bottom-0 after:left-1/2 after:h-[3px] after:w-12 after:-translate-x-1/2 after:rounded-full after:bg-gray-900"
                      : "font-medium text-gray-700 hover:text-black"
                  }`}
                >
                  {nav.image ? (
                    <img
                      src={nav.image}
                      alt={nav.title}
                      data-nav-img
                      className={`h-10 w-10 shrink-0 origin-center object-contain will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.18] lg:h-12 lg:w-12 ${
                        active
                          ? "scale-105 opacity-100 drop-shadow-[0_2px_6px_rgba(0,0,0,0.12)] group-hover:scale-[1.2]"
                          : "opacity-80 group-hover:opacity-100"
                      }`}
                    />
                  ) : Icon ? (
                    <Icon size={24} strokeWidth={1.8} className="lg:h-7 lg:w-7" />
                  ) : null}
                  <span className={active ? "font-bold text-black" : "font-medium"}>
                    {nav.title}
                  </span>
                </Link>
              );
            })}
          </nav>
          <div
            ref={menuRef}
            className="relative flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4"
          >
            <button
              type="button"
              onClick={openAuthFromMenu}
              className="hidden rounded-full px-4 py-3 text-[15px] font-semibold text-gray-900 hover:bg-gray-200/70 lg:block"
            >
              {userRole === "HOST" ? "Host dashboard" : "Become a host"}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                if (!user) {
                  setIsAuthOpen(true);
                } else {
                  setIsMenuOpen((prev) => !prev);
                }
              }}
              aria-label="Account"
              className="flex h-9 items-center gap-1.5 rounded-full border border-gray-300 bg-white px-1.5 shadow-sm hover:shadow-md"
            >
              {isAuthLoading ? (
                <span className="h-6 w-6 animate-pulse rounded-full bg-gray-200" />
              ) : user ? (
                <>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-[11px] font-semibold text-white">
                    {initials || "U"}
                  </span>
                  <span className="hidden max-w-[96px] truncate pr-1 text-xs font-semibold text-gray-900 sm:inline">
                    {displayName}
                  </span>
                </>
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-300">
                  <CircleUserRound size={19} className="text-gray-500" />
                </span>
              )}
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
            {isMenuOpen && (
              <div className="absolute right-0 top-12 z-50 w-72 overflow-hidden rounded-2xl border border-gray-200 bg-white py-2 shadow-[0_12px_32px_rgba(0,0,0,0.14)]">
                {user && (
                  <>
                    <div className="px-4 py-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-gray-900">
                          {displayName}
                        </p>
                        <span className="shrink-0 rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold uppercase text-[#DF1463]">
                          {userRole}
                        </span>
                      </div>
                      {user.email && (
                        <p className="mt-0.5 truncate text-xs text-gray-500">
                          {user.email}
                        </p>
                      )}
                    </div>
                    <div className="my-1.5 border-t border-gray-200" />
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-900 transition hover:bg-gray-50"
                >
                  <Globe size={18} className="text-gray-600" />
                  <span>Languages & currency</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-900 transition hover:bg-gray-50"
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
                      {userRole === "HOST" ? "Host dashboard" : "Become a host"}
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
                  className="block w-full px-4 py-2.5 text-left text-sm text-gray-900 transition hover:bg-gray-50"
                >
                  Find a co-host
                </button>

                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full px-4 py-2.5 text-left text-sm text-gray-900 transition hover:bg-gray-50"
                >
                  Gift cards
                </button>

                <div className="my-1.5 border-t border-gray-200" />

                {user ? (
                  <button
                    type="button"
                    disabled={isLoggingOut}
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                  >
                    <LogOut size={17} />
                    <span>{isLoggingOut ? "Logging out..." : "Log out"}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={openAuthFromMenu}
                    className="block w-full px-4 py-3 text-left text-sm font-medium text-gray-900 transition hover:bg-gray-50"
                  >
                    Log in or sign up
                  </button>
                )}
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
                className={`group relative flex shrink-0 flex-col items-center gap-0.5 pt-0.5 pb-1.5 text-xs transition font-[inherit] ${
                  active
                    ? "font-bold text-black after:absolute after:bottom-0 after:left-1/2 after:h-[2.5px] after:w-10 after:-translate-x-1/2 after:rounded-full after:bg-gray-900"
                    : "font-medium text-gray-700 hover:text-black"
                }`}
              >
                {nav.image ? (
                  <img
                    src={nav.image}
                    alt={nav.title}
                    data-nav-img
                    className={`h-9 w-9 shrink-0 origin-center object-contain will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.18] ${
                      active
                        ? "scale-105 opacity-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)] group-hover:scale-[1.2]"
                        : "opacity-80 group-hover:opacity-100"
                    }`}
                  />
                ) : Icon ? (
                  <Icon size={20} strokeWidth={1.8} />
                ) : null}
                <span className={active ? "font-bold text-black" : "font-medium"}>
                  {nav.title}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="search-bar flex justify-center border-b border-gray-200 px-4 pt-3 pb-6 md:pb-7">
          <div className="hidden w-full max-w-[910px] grid-cols-[1fr_1px_1fr_1px_1fr_auto] items-stretch overflow-hidden rounded-full border border-gray-200 bg-white shadow-md md:grid">
            <button className="where relative z-10 flex h-full w-full flex-col items-start justify-center rounded-full px-5 py-3 text-left transition-colors duration-200 hover:bg-[#EBEBEB] lg:px-7">
              <span className="text-[12px] font-semibold text-gray-700">
                Where
              </span>
              <span className="truncate text-sm text-gray-500">
                Search destinations
              </span>
            </button>

            <div className="divider my-2 w-px bg-gray-200" />

            <button className="when relative z-10 flex h-full w-full flex-col items-start justify-center rounded-full px-5 py-3 text-left transition-colors duration-200 hover:bg-[#EBEBEB] lg:px-7">
              <span className="text-[12px] font-semibold text-gray-700">
                When
              </span>
              <span className="truncate text-sm text-gray-500">Add dates</span>
            </button>

            <div className="divider my-2 w-px bg-gray-200" />

            <div className="service relative z-10 flex h-full w-full rounded-full transition-colors duration-200 hover:bg-[#EBEBEB]">
              <button className="flex h-full min-w-0 flex-1 flex-col items-start justify-center rounded-full px-5 py-3 text-left lg:px-7">
                <span className="truncate text-[12px] font-semibold text-gray-700">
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
