import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useHolidayNotice, HolidayGreeting } from "./HolidayNotice";
import { COOKIE_CONSENT_EVENT } from "./CookieConsent";

/**
 * The slim holiday strip shown on every page except the home and contact
 * pages, which carry the artwork itself and so would otherwise say it twice.
 *
 * Live text only, no artwork: this has to stay slim and legible on a phone.
 *
 * It sits at the bottom rather than the top on purpose. The site nav is
 * `fixed top-0 h-20` and pages set their own spacing beneath it, so a top bar
 * would mean re-measuring every page's offset. A bottom strip costs no layout
 * at all and is seen just as much.
 */

const DISMISSED_KEY = "pdaAfricaHolidayNoticeDismissed";

/** Set by CookieConsent — the same key it writes its choice to. */
const COOKIE_CONSENT_KEY = "pdaAfricaCookieConsent";

/** Pages that already show the artwork, so the strip stays off them. */
const PAGES_WITH_ARTWORK = ["/", "/contact-us"];

/** sessionStorage can throw in private mode; never let that break the page. */
const readStorage = (storage, key) => {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
};

const HolidayNoticeStrip = () => {
  const copy = useHolidayNotice();
  const { pathname } = useLocation();

  // sessionStorage, not localStorage: dismissing it clears it for this visit,
  // and it comes back next time they come to the site.
  const [dismissed, setDismissed] = useState(
    () => readStorage(window.sessionStorage, DISMISSED_KEY) === "true"
  );

  // The cookie banner is also fixed to the bottom, and it takes priority.
  // Rather than stacking two bars, wait until the visitor has answered it.
  const [cookieSettled, setCookieSettled] = useState(() =>
    Boolean(readStorage(window.localStorage, COOKIE_CONSENT_KEY))
  );

  useEffect(() => {
    const onConsent = () => setCookieSettled(true);
    window.addEventListener(COOKIE_CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onConsent);
  }, []);

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(DISMISSED_KEY, "true");
    } catch {
      // Storage unavailable: it still closes for the rest of this page view.
    }
    setDismissed(true);
  };

  if (!copy) return null; // out of season
  if (PAGES_WITH_ARTWORK.includes(pathname)) return null;
  if (dismissed || !cookieSettled) return null;

  return (
    <div
      role="region"
      aria-label={copy.greeting}
      className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-[#5d0e15] via-[#7a151f] to-[#8d1a24] text-white shadow-[0_-4px_16px_rgba(0,0,0,0.25)] border-t border-white/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 pr-12 sm:pr-14 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        <HolidayGreeting
          greeting={copy.greeting}
          className="text-sm sm:text-base font-bold"
          bellClassName="w-4 h-4 sm:w-5 sm:h-5"
        />
        <p className="text-xs sm:text-sm text-white/90">
          {copy.closed} <span className="font-semibold text-white">{copy.reopen}</span>
        </p>
      </div>

      <button
        type="button"
        onClick={dismiss}
        aria-label={copy.dismiss}
        className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-3 w-10 h-10 flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default HolidayNoticeStrip;
