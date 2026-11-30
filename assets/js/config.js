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
    display: "[UrbanVet-Nummer]",     // [PLATZHALTER]
    tel: "+4930000001",               // [PLATZHALTER]
    url: "https://urbanvet.de"
  },
  email: "info@kiezvet.de",
  bookingUrl: "https://www.termin.vet/urbanvet/termin_buchen/de",   // online booking (termin.vet calendar)
  address: "Friesenstraße 5, 10965 Berlin",

  /** true = the site shows "Nur nach Terminvereinbarung" instead of opening hours. */
  byAppointment: true,

  /**
   * Appointment times per weekday (not shown on the site when byAppointment is true;
   * used for online booking slots and the emergency page). Opening hours per weekday (0 = Sunday … 6 = Saturday).
   * null = closed. Times are 24h "HH:MM" in Berlin time.  [PLATZHALTER]
   */
  hours: {
    1: ["08:00", "19:00"],
    2: ["08:00", "19:00"],
    3: ["08:00", "19:00"],
    4: ["08:00", "19:00"],
    5: ["08:00", "17:00"],
    6: ["10:00", "13:00"],
    0: null
  },

  /** Katzen-Sprechstunde: only cats in the practice during these times. [PLATZHALTER] */
  catHours: {
    4: ["14:00", "16:00"]
  },

  /** Length of one online booking slot in minutes. */
  slotMinutes: 30
};
