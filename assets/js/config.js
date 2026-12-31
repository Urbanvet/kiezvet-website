/**
 * KiezVet – practice data (single source of truth).
 * Edit this file to change phone numbers, opening hours and the cat consultation.
 * Everything marked [PLATZHALTER] must be replaced before going live.
 */
window.KIEZVET = {
  timeZone: "Europe/Berlin",

  phone: {
    display: "0155 6690 9223",       // shown on the page
    tel: "+4915566909223"             // used for tel: links, digits only
  },
  urbanvet: {
    display: "0171 64 94 610",
    tel: "+491716494610",
    url: "https://urbanvet.de"
  },
  email: "info@kiezvet.de",
  bookingUrl: "https://www.termin.vet/urbanvet/termin_buchen/de",   // online booking (termin.vet calendar)
  address: "Friesenstraße 5, 10965 Berlin",

  /** true = treatment only by appointment ("Termine nach Vereinbarung" shown next to the hours). */
  byAppointment: true,
  /** true = show the weekly hours table (with the by-appointment note underneath). */
  showHours: true,

  /**
   * Practice hours per weekday (0 = Sunday … 6 = Saturday), valid from 31.12.2026.
   * null = closed. Times are 24h "HH:MM" in Berlin time. Also decides the Notfall page (open / outside hours).
   */
  hours: {
    1: ["10:00", "18:00"],
    2: null,
    3: ["10:00", "18:00"],
    4: ["10:00", "18:00"],
    5: ["10:00", "18:00"],
    6: ["12:00", "20:00"],
    0: ["12:00", "20:00"]
  },

  /** Days shown as emergency service (Notdienst) in the hours table. */
  emergencyDays: [6, 0],

  /** Katzen-Sprechstunde: only cats in the practice during these times. [PLATZHALTER] */
  catHours: {
    4: ["10:00", "14:00"]
  },

  /** Length of one online booking slot in minutes. */
  slotMinutes: 30
};
