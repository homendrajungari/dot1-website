import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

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
  { label: "Leadership", path: "/about/leadership" },
  { label: "Careers", path: "/about/careers" },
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
              `block px-6 py-3 font-label-md text-label-md transition-colors ${
                isActive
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

function MobileDropdown({ id, label, links, openId, setOpenId }) {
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
              className={({ isActive }) =>
                `block py-2 font-label-md text-label-md transition-colors ${
                  isActive ? "text-corporate-red font-semibold" : "text-on-surface hover:text-corporate-red"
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

  return (
    <nav className="bg-surface dark:bg-primary-container docked full-width top-0 border-b border-outline-variant dark:border-primary shadow-sm dark:shadow-none fixed z-50 w-full transition-all duration-300">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto h-20">
        <Link to="/" className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity">
          <img
            alt="DOT1 Logo"
            className="h-12 w-auto object-contain"
            src="https://lh3.googleusercontent.com/aida/AEtjO1Umap1hl58s6xhdv91zuuANQ7rdRQkBMHW5DKYkF5g9DFxnXhlfVcDgRaarVNyd4Cnu0ymk1IuW_IgkvYoaPctdQw_PNLkkGNrsl2F-_RKBIFGP_gwFh9nR5cv-KG3QJ9FADshy23flZHxy2uB1sOUKJptfA8uUYqhq1_-Axf_wORTadRk2r3LRI5_A8RVZ2aWZdAfnyTWCeED5ZuSJL2HrPbhumtMJDLctcwfugWtwyHRX_msB7Vc4qSA6"
          />
          <div className="hidden md:block border-l border-outline-variant h-8 mx-2" />
          <div className="hidden lg:block font-headline-lg text-headline-lg font-bold text-primary dark:text-primary-fixed tracking-tight">
            DOT1 Solutions
          </div>
          <div className="hidden md:block border-l border-outline-variant h-8 mx-2" />
          <img
            alt="Andersen Consulting Member"
            className="h-8 w-auto object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwM3kd39-2LTX1f4izDX3eq2jF5HcV3rXms4o5JFF3Db9XN6D6uoMCLTpFRC7hHzXYqGZNMWbDpMz0b_nz71kDimPuCI1oyd4dvPB4A3E4BT1_SpyytZNQ-Dux2qSrzLtLpwIz8SfhVEyaqp3f_CaJyj4LVVHEQ07AM2E3pTSzfiyMFoAcR1IKHh1j8owzePi_rUND5FnYeNeRnu5gpRlycsY_K97_efhsSRKHLdjEn5uvfFHe-VuuekFKcxHds6_GHlc"
          />
        </Link>

        <div className="hidden items-center h-full space-x-8 lg:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `h-full flex items-center font-label-md text-label-md ${
                isActive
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
              `font-label-md text-label-md ${
                isActive
                  ? "text-corporate-red font-bold"
                  : "text-on-surface dark:text-on-primary font-medium hover:text-corporate-red transition-colors duration-200"
              }`
            }
          >
            Contact
          </NavLink>
        </div>

        <div className="flex items-center gap-4">
          <button
            aria-label="Toggle Menu"
            className="flex items-center justify-center text-primary dark:text-on-primary p-2 hover:bg-surface-container-low transition-colors rounded-full lg:hidden"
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
        <div className="flex flex-col px-margin-mobile py-4 space-y-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `block py-3 font-label-md text-label-md pl-4 ${
                isActive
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
          />
          <MobileDropdown
            id="industries"
            label="Industries"
            links={INDUSTRIES_LINKS}
            openId={openMobileDropdown}
            setOpenId={setOpenMobileDropdown}
          />
          <MobileDropdown
            id="about"
            label="About Us"
            links={ABOUT_LINKS}
            openId={openMobileDropdown}
            setOpenId={setOpenMobileDropdown}
          />
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `block py-3 font-label-md text-label-md pl-4 ${
                isActive ? "text-corporate-red font-bold" : "text-on-surface font-medium hover:text-corporate-red"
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