"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, MapPin, Menu, MessageCircle, Phone, Smartphone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "@/lib/nav";
import { business, links } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Close the mobile menu when the route changes (state adjusted during render).
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll while the menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-dark text-slate-300 md:block">
        <div className="container-x flex h-9 items-center justify-between text-xs">
          <p className="flex items-center gap-1.5">
            <MapPin size={13} className="text-accent" aria-hidden="true" />
            Shriram Tower, Hazratganj Road, Near Shakti Bhawan, Lucknow
          </p>
          <div className="flex items-center gap-6">
            <p className="flex items-center gap-1.5">
              <Clock size={13} className="text-accent" aria-hidden="true" />
              {business.hours.label} · {business.hours.time}
            </p>
            <a
              href={links.call}
              className="flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-accent"
            >
              <Phone size={13} className="text-accent" aria-hidden="true" />
              {business.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-slate-200 bg-white/95 shadow-sm backdrop-blur-md"
            : "border-transparent bg-white"
        )}
      >
        <nav aria-label="Main navigation" className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label={`${business.name} — home`}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white shadow-sm shadow-primary/30">
              <Smartphone size={22} aria-hidden="true" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-heading text-[15px] font-bold text-dark sm:text-base">
                Zeeshan Mobile
              </span>
              <span className="block text-[11px] font-medium text-slate-500 sm:text-xs">
                & Repairing Centre
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 xl:flex">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors",
                      isActive
                        ? "bg-primary-light text-primary"
                        : "text-slate-600 hover:bg-slate-100 hover:text-dark"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={links.call}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-dark transition-colors hover:border-primary hover:text-primary"
            >
              <Phone size={16} className="text-primary" aria-hidden="true" />
              Call Now
            </a>
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-whatsapp/30 transition-colors hover:bg-whatsapp-dark"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={links.call}
              aria-label={`Call ${business.name} on ${business.phoneDisplay}`}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-primary transition-colors hover:bg-primary hover:text-white"
            >
              <Phone size={18} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-dark transition-colors hover:border-primary hover:text-primary"
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="border-b border-slate-200 bg-white shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="container-x max-h-[calc(100dvh-4rem)] overflow-y-auto py-4">
              <ul className="flex flex-col">
                {navLinks.map((link, i) => {
                  const isActive =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      <Link
                        href={link.href}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium transition-colors",
                          isActive
                            ? "bg-primary-light text-primary"
                            : "text-slate-700 hover:bg-slate-50"
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                <a
                  href={links.call}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white"
                >
                  <Phone size={16} aria-hidden="true" />
                  Call Now
                </a>
                <a
                  href={links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-semibold text-white"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
              <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                <Clock size={13} className="text-primary" aria-hidden="true" />
                {business.hours.label} · {business.hours.time}
              </p>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
