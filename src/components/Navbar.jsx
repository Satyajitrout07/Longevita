import React, { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { HEALTH_CATEGORIES } from "../data/healthTestingData";

const navLinks = [
  { name: "Home", href: "#home", page: "landing" },
  { name: "How it works", href: "#how-it-works" },
  { name: "About", href: "#about" },
  { name: "Our Team", href: "/our-team", page: "team" },
  { name: "Blog", href: "/blog", page: "blog" },
  { name: "Health Tests", href: "#health-tests", hasDropdown: true },
  { name: "Plans", href: "#plans" },
];

export default function Navbar({
  onNavigate,
  isDark = true,
  toggleDarkMode = () => {},
  activePage = "landing",
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [testsOpen, setTestsOpen] = useState(false);
  const [mobileTestsOpen, setMobileTestsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const [isScrolled, setIsScrolled] = useState(false);
  const testsDropdownRef = useRef(null);

  // Sticky navbar scroll effect — rAF avoids forced reflow from layout reads after paint
  useEffect(() => {
    let frame = 0;

    const updateScrolled = () => {
      frame = 0;
      setIsScrolled(window.scrollY > 20);
    };

    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateScrolled);
    };

    updateScrolled();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Sync active navigation with current page
  useEffect(() => {
    const currentLink = navLinks.find(
      (link) => link.page === activePage
    );

    if (currentLink) {
      setActiveLink(currentLink.name);
    }
  }, [activePage]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!testsDropdownRef.current?.contains(event.target)) {
        setTestsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMobileMenuOpen(false);
      setTestsOpen(false);
      setMobileTestsOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close menu when switching to desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleResize = (event) => {
      if (event.matches) {
        setMobileMenuOpen(false);
        setMobileTestsOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  // Navigation handler
  const handleNavigation = (event, link) => {
    event.preventDefault();

    if (link.page) {
      onNavigate?.(link.page);
    } else if (link.href) {
      onNavigate?.("landing", { section: link.href });
    }

    setActiveLink(link.name);
    setMobileMenuOpen(false);
    setTestsOpen(false);
    setMobileTestsOpen(false);
  };

  // Login and signup
  const handleAction = (page) => {
    setMobileMenuOpen(false);
    setTestsOpen(false);
    setMobileTestsOpen(false);
    onNavigate?.(page);
  };

  const testsDropdownItems = (
    <>
      <a
        href="#health-tests"
        role="menuitem"
        onClick={(event) =>
          handleNavigation(event, {
            name: "Health Tests",
            href: "#health-tests",
          })
        }
        className={`flex w-full px-4 py-2.5 text-left text-[13px] font-semibold ${
          isDark
            ? "text-white hover:bg-white/5"
            : "text-slate-900 hover:bg-slate-50"
        }`}
      >
        All health tests
      </a>
      {HEALTH_CATEGORIES.map((category) => (
        <a
          key={category.id}
          href="#health-tests"
          role="menuitem"
          onClick={(event) =>
            handleNavigation(event, {
              name: "Health Tests",
              href: "#health-tests",
            })
          }
          className={`flex w-full px-4 py-2 text-left text-[13px] font-medium ${
            isDark
              ? "text-slate-200 hover:bg-white/5 hover:text-[#10D6B4]"
              : "text-slate-700 hover:bg-slate-50 hover:text-teal-700"
          }`}
        >
          {category.name}
        </a>
      ))}
    </>
  );

  // Theme-aware classes
  const navbarClasses = isScrolled
    ? isDark
      ? "bg-[#061923]/85 backdrop-blur-2xl border-white/10 shadow-lg shadow-black/10"
      : "bg-white/90 backdrop-blur-2xl border-slate-200 shadow-lg shadow-slate-900/5"
    : "bg-transparent backdrop-blur-sm border-transparent";

  const logoTextClass = isDark
    ? "text-white"
    : "text-slate-900";

  const navTextClass = isDark
    ? "text-white/85 hover:text-[#10D6B4]"
    : "text-slate-800 hover:text-teal-600";

  const loginButtonClass = isDark
    ? "border-white/10 bg-white/10 text-white hover:bg-white/20"
    : "border-slate-300 bg-white/80 text-slate-900 hover:bg-slate-100";

  const themeButtonClass = isDark
    ? "border-white/10 bg-white/10"
    : "border-slate-200 bg-slate-100";

  const mobileMenuClass = isDark
    ? "bg-[#061923]/95 border-white/10"
    : "bg-white/95 border-slate-200";

  return (
    <header
      className={`sticky top-0 z-[100] w-full border-b transition-all duration-300 ease-in-out ${navbarClasses}`}
    >
      <div className="mx-auto flex h-[64px] max-w-[1600px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-8 lg:h-[88px] lg:px-10">

        {/* LOGO */}
        <a
          href="#home"
          onClick={(event) =>
            handleNavigation(event, navLinks[0])
          }
          aria-label="Longevita Home"
          className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
        >
          <svg
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
            className="h-9 w-9 transition-transform duration-300 group-hover:scale-110"
          >
            <path
              d="M18 35C16 24 9 13 3 8C12 8 20 16 21 27C21 30 20 33 18 35Z"
              fill="#0F766E"
            />

            <path
              d="M19 30C20 19 27 8 37 3C35 14 29 25 21 31C20 32 19 31 19 30Z"
              fill="#10D6B4"
            />
          </svg>

          <span
            className={`whitespace-nowrap text-[23px] font-bold tracking-[-1px] transition-colors duration-300 xl:text-[26px] ${logoTextClass}`}
          >
            Longevita
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Main navigation"
          className="hidden min-w-0 flex-1 items-center justify-center gap-2.5 lg:flex xl:gap-6 2xl:gap-8"
        >
          {navLinks.map((link) => {
            const isActive = activeLink === link.name;
            const linkClass = `group relative inline-flex items-center gap-1 whitespace-nowrap rounded-sm py-3 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 xl:text-[14px] 2xl:text-[15px] ${
              isActive ? "text-[#10D6B4]" : navTextClass
            }`;

            if (link.hasDropdown) {
              return (
                <div key={link.name} ref={testsDropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setTestsOpen((open) => !open)}
                    aria-expanded={testsOpen}
                    aria-haspopup="menu"
                    aria-current={isActive ? "page" : undefined}
                    className={linkClass}
                  >
                    {link.name}
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${
                        testsOpen ? "rotate-180" : ""
                      }`}
                    />
                    <span
                      className={`absolute -bottom-1 left-0 h-[3px] rounded-full bg-[#10D6B4] transition-all duration-300 ${
                        isActive ? "w-6" : "w-0 group-hover:w-6"
                      }`}
                    />
                  </button>
                  {testsOpen && (
                    <div
                      role="menu"
                      className={`absolute left-1/2 top-full z-50 mt-3 w-[260px] -translate-x-1/2 overflow-hidden rounded-2xl border py-2 shadow-xl ${
                        isDark
                          ? "border-white/10 bg-[#061923]"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      {testsDropdownItems}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(event) => handleNavigation(event, link)}
                aria-current={isActive ? "page" : undefined}
                className={linkClass}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-[3px] rounded-full bg-[#10D6B4] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* DESKTOP ACTION BUTTONS */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3.5">

          {/* LOGIN */}
          <button
            type="button"
            onClick={() => handleAction("login")}
            className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-semibold backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 xl:px-6 xl:py-3 ${loginButtonClass}`}
          >
            Log in
          </button>

          {/* GET STARTED */}
          <button
            type="button"
            onClick={() => handleAction("signup")}
            className="group flex items-center gap-2 whitespace-nowrap rounded-full bg-[#10D6B4] px-4 py-2.5 text-sm font-bold text-[#05232D] shadow-lg shadow-teal-500/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#26E8C6] hover:shadow-teal-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 xl:gap-3 xl:px-6 xl:py-3"
          >
            Get Started

            <ArrowRight
              size={19}
              className="hidden transition-transform duration-200 group-hover:translate-x-1 xl:block"
            />
          </button>

          {/* THEME TOGGLE */}
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={
              isDark ? "Switch to light mode" : "Switch to dark mode"
            }
            className={`ml-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-yellow-400 backdrop-blur-md transition-all duration-300 hover:rotate-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
              themeButtonClass
            }`}
          >
            {isDark ? (
              <Sun size={21} />
            ) : (
              <Moon size={21} />
            )}
          </button>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex items-center gap-2 lg:hidden">

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-teal-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
              isDark ? "text-yellow-400" : "text-slate-700"
            }`}
          >
            {isDark ? (
              <Sun size={21} />
            ) : (
              <Moon size={21} />
            )}
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen((previous) => !previous)
            }
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition hover:bg-teal-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {mobileMenuOpen ? (
              <X size={26} />
            ) : (
              <Menu size={26} />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className={`absolute left-0 top-full w-full border-t px-5 shadow-2xl backdrop-blur-2xl sm:px-8 lg:hidden ${
            mobileMenuClass
          }`}
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1 py-5"
          >
            {navLinks.map((link) => {
              const isActive = activeLink === link.name;
              const itemClass = `rounded-xl px-4 py-3 text-[15px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                isActive
                  ? "bg-teal-400/10 text-[#10D6B4]"
                  : isDark
                    ? "text-white/80 hover:bg-white/5 hover:text-[#10D6B4]"
                    : "text-slate-800 hover:bg-slate-100 hover:text-teal-600"
              }`;

              if (link.hasDropdown) {
                return (
                  <div key={link.name}>
                    <button
                      type="button"
                      onClick={() => setMobileTestsOpen((open) => !open)}
                      aria-expanded={mobileTestsOpen}
                      className={`flex w-full items-center justify-between ${itemClass}`}
                    >
                      {link.name}
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          mobileTestsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileTestsOpen && (
                      <div className="ml-3 flex flex-col border-l border-white/10 py-1 pl-2">
                        {testsDropdownItems}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(event) => handleNavigation(event, link)}
                  aria-current={isActive ? "page" : undefined}
                  className={itemClass}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* MOBILE ACTION BUTTONS */}
          <div
            className={`flex flex-col gap-3 border-t py-5 ${
              isDark ? "border-white/10" : "border-slate-200"
            }`}
          >
            <button
              type="button"
              onClick={() => handleAction("login")}
              className={`w-full rounded-full border py-3.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${loginButtonClass}`}
            >
              Log in
            </button>

            <button
              type="button"
              onClick={() => handleAction("signup")}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#10D6B4] py-3.5 text-sm font-bold text-[#05232D] transition hover:bg-[#26E8C6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              Get Started
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
