import React from "react";
import { holiday_closure } from "../assets/images";
import { useLanguage } from "../contexts/LanguageContext";
import { getHolidayCopy, isHolidayNoticeActive } from "../constants/holidayNotice";

/**
 * Shared pieces of the holiday office-closure notice.
 *
 * The dates and the display window live in src/constants/holidayNotice.js.
 * Nothing here decides when the notice appears except `useHolidayNotice`, and
 * every placement asks that same question, so the notice cannot end up half up
 * and half down.
 */

/**
 * Returns the notice's wording when it is in season, or null when it is not.
 *
 * Checked once per mount, against the visitor's local clock. A page left open
 * across the reopening midnight keeps the notice until the next navigation,
 * which is fine for a courtesy notice.
 */
export const useHolidayNotice = () => {
  const { language } = useLanguage();
  if (!isHolidayNoticeActive()) return null;
  return getHolidayCopy(language);
};

/** A small swinging bell. Decorative: the animation is in index.css. */
const Bell = ({ className = "", alt = false }) => (
  <svg
    viewBox="0 0 24 24"
    className={`animate-holiday-bell ${alt ? "animate-holiday-bell-alt" : ""} ${className}`}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M12 2.4a1.35 1.35 0 0 1 1.35 1.35v.62a6.1 6.1 0 0 1 4.2 5.79v2.92l1.38 2.45a.92.92 0 0 1-.8 1.37H5.87a.92.92 0 0 1-.8-1.37l1.38-2.45v-2.92a6.1 6.1 0 0 1 4.2-5.79v-.62A1.35 1.35 0 0 1 12 2.4Z"
      fill="currentColor"
    />
    <circle cx="12" cy="19.4" r="1.95" fill="currentColor" />
  </svg>
);

/**
 * "Happy Holiday Season", with a bell swinging either side of it.
 * The bells are decoration and are hidden from screen readers.
 */
export const HolidayGreeting = ({ greeting, className = "", bellClassName = "w-5 h-5 sm:w-6 sm:h-6" }) => (
  <p className={`flex items-center justify-center gap-2 sm:gap-3 ${className}`}>
    <Bell className={`${bellClassName} shrink-0 text-[#f6c75a]`} />
    <span>{greeting}</span>
    <Bell className={`${bellClassName} shrink-0 text-[#f6c75a]`} alt />
  </p>
);

/**
 * The artwork.
 *
 * Decorative only: the wording is baked into the JPG, so it is given an empty
 * alt and hidden from screen readers, and the same words are rendered as real
 * text beside it. `object-contain` on a deep red field matching the artwork
 * keeps the baked-in dates from being cropped at any width — this is a wide
 * strip, not a photo, so `object-cover` would slice the closure dates off.
 */
export const HolidayArtwork = ({ className = "" }) => (
  <div
    className={`w-full overflow-hidden bg-gradient-to-r from-[#5d0e15] via-[#7a151f] to-[#8d1a24] ${className}`}
  >
    <img
      src={holiday_closure}
      alt=""
      aria-hidden="true"
      className="w-full h-auto max-h-full object-contain"
    />
  </div>
);

/**
 * The closure wording as real, selectable, translatable text.
 * This is what a screen reader and a phone-sized viewport actually get.
 */
export const HolidayNoticeText = ({ copy, className = "", align = "center" }) => (
  <div className={`${align === "center" ? "text-center" : ""} ${className}`}>
    <HolidayGreeting
      greeting={copy.greeting}
      className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight"
    />
    <p className="mt-2 text-sm sm:text-base md:text-lg">{copy.closed}</p>
    <p className="mt-1 text-sm sm:text-base font-semibold">{copy.reopen}</p>
  </div>
);
