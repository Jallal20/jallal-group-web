"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const COMPANIES = [
  {
    name: "Jallal Tech",
    description: "Software development, data solutions & IT infrastructure",
    href: "/companies/jallal-tech",
  },
  {
    name: "Jallal Institute of Technology",
    description: "Technology education, digital skills & talent development",
    href: "/companies/jallal-institute-of-technology",
  },
  {
    name: "Jallal Properties Group",
    description: "Real estate opportunities, property services & PropTech",
    href: "/companies/jallal-properties-group",
  },
  {
    name: "Elevate 360",
    description: "Business growth, digital transformation & advisory",
    href: "/companies/elevate-360",
  },
];

const COMPANY_TITLE =
  "font-title text-[16px] font-bold leading-[1.35] text-light-on-surface";

export function StitchHeader() {
  const pathname = usePathname();
  const [companiesOpen, setCompaniesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCompaniesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (navRef.current && !navRef.current.contains(target)) {
        setCompaniesOpen(false);
      } else if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        companiesOpen
      ) {
        setCompaniesOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [companiesOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const pillClass = (active: boolean) =>
    active
      ? "px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg text-light-primary bg-light-surface-container-low transition-colors duration-150"
      : "px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg text-light-on-surface hover:bg-light-surface-container transition-colors duration-150";

  const drawerLinkClass =
    "px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg text-light-on-surface";

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-brand-white border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <Link
          href="/"
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-[4px]"
          aria-label="Jallal Group — home"
        >
          <Image
            src="/images/logo.png"
            alt="Jallal Group logo"
            width={44}
            height={44}
            priority
            className="h-11 w-auto object-contain"
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-gutter-xs"
        >
          <Link
            href="/"
            aria-current={isActive("/") ? "page" : undefined}
            className={pillClass(isActive("/"))}
          >
            <span>Home</span>
          </Link>
          <Link
            href="/about"
            aria-current={isActive("/about") ? "page" : undefined}
            className={pillClass(isActive("/about"))}
          >
            <span>About</span>
          </Link>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setCompaniesOpen((value) => !value)}
              aria-haspopup="true"
              aria-expanded={companiesOpen}
              aria-controls="menu-companies"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-lg text-light-on-surface hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors duration-150"
            >
              <span>Companies</span>
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M7 10l5 5 5-5z" />
              </svg>
            </button>

            {companiesOpen ? (
              <ul
                role="menu"
                id="menu-companies"
                className="absolute left-0 top-full mt-gutter-sm w-96 bg-light-surface-container-lowest border border-light-outline-variant rounded-[12px] p-gutter-sm flex flex-col gap-gutter-xs z-50"
              >
                {COMPANIES.map((company) => (
                  <li role="menuitem" key={company.href}>
                    <Link
                      href={company.href}
                      onClick={() => setCompaniesOpen(false)}
                      className="block p-gutter-sm rounded-[4px] hover:bg-light-surface-container transition-colors duration-150"
                    >
                      <span className={`${COMPANY_TITLE} block`}>
                        {company.name}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant block">
                        {company.description}
                      </span>
                    </Link>
                  </li>
                ))}
                <li
                  role="none"
                  className="border-t border-light-outline-variant mt-gutter-xs pt-gutter-xs"
                >
                  <Link
                    href="/our-companies"
                    role="menuitem"
                    onClick={() => setCompaniesOpen(false)}
                    className="block p-gutter-sm rounded-[4px] font-label text-label-md text-light-primary hover:bg-light-surface-container transition-colors duration-150"
                  >
                    View all companies &amp; portfolio
                  </Link>
                </li>
              </ul>
            ) : null}
          </div>

          <Link
            href="/digital-ventures"
            aria-current={isActive("/digital-ventures") ? "page" : undefined}
            className={pillClass(isActive("/digital-ventures"))}
          >
            <span>Digital Ventures</span>
          </Link>
          <Link
            href="/partnerships"
            aria-current={isActive("/partnerships") ? "page" : undefined}
            className={pillClass(isActive("/partnerships"))}
          >
            <span>Partnerships</span>
          </Link>
          <Link href="/#insights" className={pillClass(false)}>
            <span>Insights</span>
          </Link>
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Contact</span>
          </Link>

          <Link
            href="/admin/login"
            className="hidden sm:inline-flex items-center px-gutter-md py-gutter-sm font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-150"
          >
            Team login
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-light-outline-variant bg-brand-white px-gutter-md py-gutter-lg"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-gutter-xs"
          >
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`${pillClass(isActive("/"))} text-left`}
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className={drawerLinkClass}
            >
              About
            </Link>
            <div className="border-y border-light-outline-variant py-gutter-sm my-gutter-xs">
              <span className="px-gutter-md font-label text-label-sm uppercase text-light-secondary block mb-gutter-xs">
                Our Companies
              </span>
              {COMPANIES.map((company) => (
                <Link
                  key={company.href}
                  href={company.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-gutter-md py-gutter-xs ${COMPANY_TITLE}`}
                >
                  {company.name}
                </Link>
              ))}
              <Link
                href="/our-companies"
                onClick={() => setMobileOpen(false)}
                className="block px-gutter-md py-gutter-xs font-label text-label-md text-light-primary"
              >
                View all companies
              </Link>
            </div>
            <Link
              href="/digital-ventures"
              onClick={() => setMobileOpen(false)}
              className={drawerLinkClass}
            >
              Digital Ventures
            </Link>
            <Link
              href="/partnerships"
              onClick={() => setMobileOpen(false)}
              className={drawerLinkClass}
            >
              Partnerships
            </Link>
            <Link
              href="/#insights"
              onClick={() => setMobileOpen(false)}
              className={drawerLinkClass}
            >
              Insights
            </Link>
            <Link
              href="/admin/login"
              onClick={() => setMobileOpen(false)}
              className={drawerLinkClass}
            >
              Team login
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-gutter-sm inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
            >
              Contact Jallal Group
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
