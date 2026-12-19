import { en } from "../translations/en";
import { fr } from "../translations/fr";

/**
 * Holiday office-closure notice.
 *
 * ============================================================================
 * EDIT THESE THREE DATES AND NOTHING ELSE.
 * ============================================================================
 *
 * Every placement of the notice (home hero slide, contact page banner, the slim
 * strip on all other pages) reads its dates and its visibility from this file,
 * in both English and French. Correcting a date is a one-line change here.
 *
 * The notice puts itself up and takes itself down on its own: outside the
 * window below, nothing renders anywhere and no artwork is downloaded. Nobody
 * has to remember to remove it, and it cannot be left up past January.
 *
 * Dates are compared in the visitor's local time. That is deliberate: this is a
 * courtesy notice, not a contract, so "is it the 12th where you are?" is the
 * right question. Each Date below is built from numeric parts, which JavaScript
 * reads as local time (not UTC).
 */

/** The day the offices close. Shown in the wording, does not affect visibility. */
const CLOSES_ON = new Date(2026, 11, 18); // Friday 18 December 2026

/** The day the offices reopen. Also the last day the notice is shown. */
const REOPENS_ON = new Date(2027, 0, 11); // Monday 11 January 2027

/** The first day the notice appears, ahead of the closure, as a warning. */
const SHOW_FROM = new Date(2026, 11, 10); // Thursday 10 December 2026

/**
 * The display window: the notice is visible from the start of SHOW_FROM until
 * the end of the reopening day, then never again.
 */
export const HOLIDAY_NOTICE_WINDOW = {
  from: SHOW_FROM,
  // End of the reopening day, so the notice still shows all through 11 January
  // and is gone on the 12th.
  until: new Date(
    REOPENS_ON.getFullYear(),
    REOPENS_ON.getMonth(),
    REOPENS_ON.getDate(),
    23,
    59,
    59,
    999
  ),
  closesOn: CLOSES_ON,
  reopensOn: REOPENS_ON,
};

/**
 * Is the notice in season? Pass a date to test; defaults to the visitor's clock.
 */
export const isHolidayNoticeActive = (now = new Date()) =>
  now >= HOLIDAY_NOTICE_WINDOW.from && now <= HOLIDAY_NOTICE_WINDOW.until;

/** "Friday 18 December 2026" / "vendredi 18 décembre 2026" */
const formatClosureDate = (date, language) =>
  date.toLocaleDateString(language === "fr" ? "fr-FR" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

/**
 * The notice's wording, in the active language, with the dates above filled in.
 * The sentence templates live in translations/en.js and fr.js under "holiday".
 */
export const getHolidayCopy = (language) => {
  const t = (language === "fr" ? fr : en).holiday;
  const from = formatClosureDate(HOLIDAY_NOTICE_WINDOW.closesOn, language);
  const until = formatClosureDate(HOLIDAY_NOTICE_WINDOW.reopensOn, language);

  return {
    greeting: t.greeting,
    closed: t.closed.replace("{from}", from).replace("{until}", until),
    reopen: t.reopen.replace("{date}", until),
    dismiss: t.dismiss,
  };
};
