import { useState, useRef, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/img/Dot1-logo.png";
import logo1 from "../assets/img/anderson-logo.png";

const SERVICES_LINKS = [
  { label: "SAP", path: "/services/sap" },
  { label: "UKG", path: "/services/ukg" },
  { label: "Product Suite", path: "/services/product-suite" },
  { label: "Digital Transformation", path: "/services/digital-transformation" },
  { label: "Management Consulting", path: "/services/management-consulting" },
];

const INDUSTRIES_LINKS = [
  { label: "Media", path: "/industries/media" },
  { label: "Retail", path: "/industries/retail" },
  { label: "Ed Tech", path: "/industries/ed-tech" },
  { label: "Automobile", path: "/industries/automobile" },
  { label: "Others", path: "/industries/others" },
];

const ABOUT_LINKS = [
  { label: "About Us", path: "/about" },
  { label: "Leadership", path: "/leadership" },
  { label: "Careers", path: "/careers" },
];

function DesktopDropdown({ label, links }) {
  return (
    <div className="dropdown-wrapper h-full flex items-center relative group">
      <button className="flex items-center gap-1 text-on-surface dark:text-on-primary font-medium hover:text-corporate-red transition-colors duration-200 font-label-md text-label-md">
        {label}
        <span className="material-symbols-outlined text-[20px] transition-transform duration-200 group-hover:rotate-180">
          expand_more
        </span>
      </button>
      <div className="dropdown-menu absolute top-full left-0 mt-0 w-64 bg-surface dark:bg-primary-container border border-outline-variant shadow-lg py-2 z-50">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `block px-6 py-3 font-label-md text-label-md transition-colors ${isActive
                ? "text-corporate-red bg-surface-container-low"
                : "text-on-surface hover:bg-surface-container-low hover:text-corporate-red"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

function MobileDropdown({ id, label, links, openId, setOpenId, onLinkClick }) {
  const isOpen = openId === id;

  return (
    <div className="mobile-dropdown-container">
      <button
        className="w-full flex justify-between items-center py-3 font-label-md text-label-md text-on-surface font-medium hover:text-corporate-red pl-4"
        onClick={() => setOpenId(isOpen ? null : id)}
      >
        {label}
        <span
          className="material-symbols-outlined transition-transform"
          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          expand_more
        </span>
      </button>
      {isOpen && (
        <div className="pl-8 bg-surface-muted py-2 space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={onLinkClick}
              className={({ isActive }) =>
                `block py-2 font-label-md text-label-md transition-colors ${isActive ? "text-corporate-red font-semibold" : "text-on-surface hover:text-corporate-red"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function NavBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);

  // A ref pointing at the whole <nav> element, so we can check
  // "did the click happen inside this element or outside it?"
  const navRef = useRef(null);

  // Called by any nav link when clicked (mobile) — closes everything.
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setOpenMobileDropdown(null);
  };

  // Click-outside-to-close.
  useEffect(() => {
    function handleClickOutside(event) {
      // navRef.current is the actual <nav> DOM node.
      // .contains(event.target) asks: "is the clicked element
      // somewhere inside this nav?" If not, close the menu.
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
        setOpenMobileDropdown(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    // Cleanup: remove the listener when NavBar unmounts,
    // so we don't leak listeners or double-attach them.
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav
      ref={navRef}
      className="bg-surface dark:bg-primary-container border-b border-outline-variant dark:border-primary shadow-sm dark:shadow-none sticky top-0 z-50 w-full transition-all duration-300"
    >
      <div className="flex items-center justify-between w-full px-4 md:px-margin-desktop max-w-container-max mx-auto h-16 md:h-18">
        <Link to="/" className="flex items-center gap-2 sm:gap-3 shrink-0 cursor-pointer hover:opacity-80 transition-opacity">
          <img
            className="h-10 sm:h-12 md:h-14 lg:h-16 w-auto object-contain"
            src={logo}
            alt="DOT1 Logo"
          />
          <div className="hidden md:block border-l border-outline-variant h-8 mx-1" />
          <img
            alt="Andersen Consulting Member"
            className="h-6 sm:h-8 md:h-8 lg:h-10 w-auto object-contain"
            src={logo1}
          />
        </Link>

        <div className="hidden lg:flex items-center justify-center ml-3 h-full space-x-8">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `h-full flex items-center font-label-md text-label-md ${isActive
                ? "text-corporate-red font-bold border-b-2 border-corporate-red"
                : "text-on-surface dark:text-on-primary font-medium hover:text-corporate-red transition-colors duration-200"
              }`
            }
          >
            Home
          </NavLink>
          <DesktopDropdown label="Services" links={SERVICES_LINKS} />
          <DesktopDropdown label="Industries" links={INDUSTRIES_LINKS} />
          <DesktopDropdown label="About Us" links={ABOUT_LINKS} />
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `font-label-md text-label-md ${isActive
                ? "text-corporate-red font-bold"
                : "text-on-surface dark:text-on-primary font-medium hover:text-corporate-red transition-colors duration-200"
              }`
            }
          >
            Contact
          </NavLink>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <button
            aria-label="Toggle Menu"
            className="flex items-center justify-center text-primary dark:text-on-primary p-2 hover:bg-surface-container-low transition-colors rounded-full"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      <div
        className="bg-surface w-full border-t border-outline-variant absolute top-full left-0 shadow-lg lg:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out"
        style={{ maxHeight: mobileMenuOpen ? "1000px" : "0px" }}
      >
        <div className="flex flex-col px-4 py-4 space-y-2">
          <NavLink
            to="/"
            end
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              `block py-3 font-label-md text-label-md pl-4 ${isActive
                ? "text-corporate-red font-bold border-l-4 border-corporate-red bg-surface-container-low"
                : "text-on-surface font-medium hover:text-corporate-red"
              }`
            }
          >
            Home
          </NavLink>
          <MobileDropdown
            id="services"
            label="Services"
            links={SERVICES_LINKS}
            openId={openMobileDropdown}
            setOpenId={setOpenMobileDropdown}
            onLinkClick={closeMobileMenu}
          />
          <MobileDropdown
            id="industries"
            label="Industries"
            links={INDUSTRIES_LINKS}
            openId={openMobileDropdown}
            setOpenId={setOpenMobileDropdown}
            onLinkClick={closeMobileMenu}
          />
          <MobileDropdown
            id="about"
            label="About Us"
            links={ABOUT_LINKS}
            openId={openMobileDropdown}
            setOpenId={setOpenMobileDropdown}
            onLinkClick={closeMobileMenu}
          />
          <NavLink
            to="/contact"
            onClick={closeMobileMenu}
            className={({ isActive }) =>
              `block py-3 font-label-md text-label-md pl-4 ${isActive ? "text-corporate-red font-bold" : "text-on-surface font-medium hover:text-corporate-red"
              }`
            }
          >
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
}