"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { business, links } from "@/lib/site";
import { heroImage } from "@/lib/images";
import StarRating from "@/components/shared/StarRating";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section className="bg-glow relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-surface to-white">
      <div className="container-x grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-10 lg:py-24">
        {/* Copy */}
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-light/60 px-4 py-1.5 text-xs font-semibold text-primary sm:text-sm"
          >
            <BadgeCheck size={15} aria-hidden="true" />
            Trusted Mobile Repair & Service Centre
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="mt-5 text-4xl font-bold leading-[1.12] text-dark sm:text-5xl lg:text-[3.4rem]"
          >
            Expert Mobile Repair &amp; Service in{" "}
            <span className="relative whitespace-nowrap text-primary">
              Lucknow
              <svg
                aria-hidden="true"
                viewBox="0 0 220 12"
                fill="none"
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-accent"
                preserveAspectRatio="none"
              >
                <path d="M2 9C60 3 160 3 218 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-3 font-heading text-base font-medium text-slate-500 sm:text-lg"
          >
            {business.nameHindi}
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Fast, reliable and affordable smartphone repair services, accessories
            and mobile solutions near Hazratganj, Lucknow.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={links.call}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-white shadow-sm shadow-primary/30 transition-all hover:bg-primary-dark active:scale-[0.98]"
            >
              <Phone size={19} aria-hidden="true" />
              Call Now
            </a>
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-base font-semibold text-white shadow-sm shadow-whatsapp/30 transition-all hover:bg-whatsapp-dark active:scale-[0.98]"
            >
              <MessageCircle size={19} aria-hidden="true" />
              WhatsApp Us
            </a>
            <a
              href={links.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-dark transition-all hover:border-primary hover:text-primary active:scale-[0.98]"
            >
              <MapPin size={19} aria-hidden="true" />
              Get Directions
            </a>
          </motion.div>

          {/* Rating */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={5}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <div className="flex items-center gap-2.5">
              <StarRating rating={business.rating.value} size={20} label={`${business.rating.value} out of 5 Google rating`} />
              <span className="font-heading text-lg font-bold text-dark">
                {business.rating.value.toFixed(1)}
              </span>
              <span className="text-sm text-slate-500">Google Rating</span>
            </div>
            <Link
              href="/reviews"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
            >
              <BadgeCheck size={16} aria-hidden="true" />
              {business.rating.count} Google Reviews
            </Link>
          </motion.div>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-primary/15 ring-1 ring-slate-200">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              width={1000}
              height={1200}
              priority
              sizes="(max-width: 1024px) 448px, 520px"
              className="aspect-[5/6] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/30 via-transparent to-transparent" aria-hidden="true" />
          </div>

          {/* Floating badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="absolute -left-3 top-6 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100 sm:-left-6"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-light text-primary">
              <ShieldCheck size={19} aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-dark">Quality Repair</p>
              <p className="text-xs text-slate-500">Checked before handover</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="absolute -bottom-4 right-2 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-slate-100 sm:right-6"
          >
            <StarRating rating={5} size={16} label="5 out of 5 stars" />
            <div className="leading-tight">
              <p className="text-sm font-bold text-dark">{business.rating.value.toFixed(1)} on Google</p>
              <p className="text-xs text-slate-500">{business.rating.count} reviews</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
