import React from "react";
import PdaafricaContact from "../sections/PdaafricaContact";
import { useLanguage } from "../contexts/LanguageContext";
import { en } from "../translations/en";
import { fr } from "../translations/fr";
import {
  useHolidayNotice,
  HolidayArtwork,
  HolidayGreeting,
} from "../components/HolidayNotice";

const ContactPage = () => {
  const { language } = useLanguage();
  const t = language === "en" ? en.contact : fr.contact;

  // Anyone on this page is actively trying to reach us, so the notice matters
  // most here. null out of season.
  const holidayCopy = useHolidayNotice();

  return (
    <div className="min-h-screen font-poppins">
      {/* Holiday closure notice, above everything else on the page */}
      {holidayCopy && (
        <section className="bg-gradient-to-r from-[#5d0e15] via-[#7a151f] to-[#8d1a24] text-white">
          {/* pt clears the site nav, which is `fixed top-0 h-20`; this section
              is the first thing on the page, so without it the top of the
              artwork sits behind the nav. */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-6 md:pb-8">
            <HolidayArtwork className="rounded-xl shadow-lg bg-transparent" />

            {/* The artwork already states the greeting and the closure dates in
                English, so from desktop width up only the reopening line is
                repeated. Below that, and for screen readers at every width,
                the full wording is here as real text — the artwork is a wide
                strip whose baked-in dates become unreadable on a phone. */}
            <div className="mt-4 md:mt-5 text-center">
              <div className="md:hidden">
                <HolidayGreeting
                  greeting={holidayCopy.greeting}
                  className="text-lg sm:text-xl font-bold"
                />
                <p className="mt-2 text-sm sm:text-base">{holidayCopy.closed}</p>
              </div>

              <p className="md:mt-0 mt-1 text-sm sm:text-base md:text-lg font-semibold">
                {holidayCopy.reopen}
              </p>

              {/* Desktop only, and only for screen readers: `hidden` keeps it
                  out of the way on mobile (where the same words are already
                  visible above), `md:block` brings it back from desktop width
                  up, and `sr-only` clips it out of sight. Without it the
                  artwork — which is aria-hidden — would leave a screen reader
                  with no greeting and no closure dates at that width. */}
              <p className="hidden md:block sr-only">
                {holidayCopy.greeting} {holidayCopy.closed}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Hero Section */}
      <section className="relative w-full h-[400px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange via-orange/90 to-orange/80">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-center h-full px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-3">
              {t.title.split(" ").slice(0, 1).join(" ")} <span className="text-black">{t.title.split(" ").slice(1).join(" ")}</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </div>
      </section>
      <PdaafricaContact />
      </div>
  );
};

export default ContactPage;
