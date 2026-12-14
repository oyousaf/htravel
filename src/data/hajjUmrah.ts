// Default package details. The admin dashboard saves edits to the fields
// marked "editable" in Redis; everything else comes from here.

export interface UmrahHotel {
  city: string;
  name: string; // editable
  stars: number; // editable
  nights: number; // editable
  board: string;
}

export interface UmrahFlight {
  leg: "outbound" | "return"; // dated from the package's departure or return date
  dayOffset?: number; // days after that date, for a connection that leaves after midnight
  flight: string;
  from: string;
  departs: string;
  to: string;
  arrives: string; // "12:05 am (+1)" when it lands the next day
  duration: string;
}

export interface UmrahPackage {
  name: string; // editable
  departDate: string; // editable, YYYY-MM-DD
  returnDate: string; // editable, YYYY-MM-DD
  leader: string;
  hotels: UmrahHotel[];
  rooms: { label: string; price: number }[]; // price editable
  youthChildDiscount?: number; // only listed when the season's flyer offers one
  nonBritishSurcharge?: number;
  deposit: number; // editable
  depositNote?: string;
  notes: string[];
  airline: string;
  flights: UmrahFlight[];
  flightNote: string;
  transport: string[];
  includes: string[];
}

// Hajj flights are quoted as a window, e.g. "4th or 5th May" or "7th – 10th May".
export interface DateWindow {
  from: string; // YYYY-MM-DD, earliest
  to: string; // YYYY-MM-DD, latest (same as from for a single date)
}

export interface HajjPackage {
  name: string;
  departure: DateWindow; // editable
  return: DateWindow; // editable
  hotels: { city: string; name: string; detail?: string }[]; // name editable
  rooms: { label: string; price: number }[]; // price editable
}

// The season's title ("Hajj 2027") and the day it drops off the packages page
// are worked out from the earliest departure; see getHajj().
export interface HajjSeason {
  leader: string;
  maktab: string; // editable, one of maktabOptions
  eligibility: string;
  includes: string[];
  contacts: { number: string; href: string }[];
  packages: HajjPackage[];
}

// Mina tent categories and zones offered in the admin dropdown.
export const maktabOptions = ["A", "B", "C", "D"].flatMap((maktab) =>
  [1, 2, 3, 4, 5].map((zone) => `Maktab ${maktab}, Zone ${zone}`)
);

// Bump when defaultUmrah is replaced with a new season's package, so edits saved
// in the dashboard for the old one (dates, hotels, prices) don't override it.
export const umrahEdition = "2027-02-ramadan";

export const defaultUmrah: UmrahPackage = {
  name: "Ramadan Half-Term Umrah Package",
  departDate: "2027-02-09",
  returnDate: "2027-02-20",
  leader: "Al-Hajj Tahir Nawaz",
  hotels: [
    { city: "Madinah", name: "Valley Al Madinah", stars: 4, nights: 4, board: "Sahoor (breakfast)" },
    { city: "Makkah", name: "Emaar Grand Hotel or similar", stars: 5, nights: 7, board: "Sahoor (breakfast)" },
  ],
  rooms: [
    { label: "Quad sharing", price: 1474 },
    { label: "Triple sharing", price: 1574 },
    { label: "Double sharing", price: 1674 },
  ],
  deposit: 500,
  depositNote: "Triple and double rooms need an additional deposit.",
  notes: ["Passports must be valid for at least 6 months."],
  airline: "Turkish Airlines",
  flights: [
    { leg: "outbound", flight: "TK1996", from: "Manchester (MAN)", departs: "4:55 pm", to: "Istanbul (IST)", arrives: "12:05 am (+1)", duration: "4h 10m" },
    { leg: "outbound", dayOffset: 1, flight: "TK98", from: "Istanbul (IST)", departs: "1:40 am", to: "Madinah (MED)", arrives: "5:05 am", duration: "3h 25m" },
    { leg: "return", flight: "TK97", from: "Jeddah (JED)", departs: "6:20 am", to: "Istanbul (IST)", arrives: "10:35 am", duration: "4h 15m" },
    { leg: "return", flight: "TK1991", from: "Istanbul (IST)", departs: "11:35 am", to: "Manchester (MAN)", arrives: "12:55 pm", duration: "4h 20m" },
  ],
  flightNote: "Local times shown. Both ways connect in Istanbul (1h 35m out, 1h back).",
  transport: [
    "Madinah Airport to Madinah hotel",
    "Madinah hotel to Makkah hotel",
    "Makkah hotel to Jeddah Airport",
  ],
  includes: [
    "Return flights, 46 kg + 5 L Zamzam",
    "ETA visa",
    "Hotels with sahoor",
    "Ziyarat in Makkah & Madinah",
    "Qualified tour guide",
  ],
};

export const defaultHajj: HajjSeason = {
  leader: "Al-Hajj Tahir Nawaz",
  maktab: "Maktab A, Zone 1",
  eligibility: "Travelling from the UK on a Pakistani passport",
  includes: ["Visas", "Flights", "Hotels", "Ziyarat", "Private transport", "Qurbani"],
  contacts: [
    { number: "01924 409933", href: "tel:+441924409933" },
    { number: "07311 398717", href: "tel:+447311398717" },
    { number: "07988 743672", href: "tel:+447988743672" },
  ],
  packages: [
    {
      name: "17-Day Hajj",
      departure: { from: "2027-05-04", to: "2027-05-05" },
      return: { from: "2027-05-23", to: "2027-05-25" },
      hotels: [
        { city: "Makkah", name: "Hilton Convention" },
        { city: "Makkah", name: "Azizia" },
        { city: "Madinah", name: "Mysk Touch" },
      ],
      rooms: [
        { label: "Quad", price: 7950 },
        { label: "Triple", price: 8350 },
        { label: "Double", price: 9150 },
      ],
    },
    {
      name: "14-Day Hajj",
      departure: { from: "2027-05-07", to: "2027-05-10" },
      return: { from: "2027-05-23", to: "2027-05-25" },
      hotels: [
        { city: "Makkah", name: "Azizia", detail: "3★, full board" },
        { city: "Madinah", name: "Mysk Touch Al Balad Hotel", detail: "3★, full board" },
      ],
      rooms: [
        { label: "Quad", price: 7650 },
        { label: "Triple", price: 8050 },
        { label: "Double", price: 8750 },
      ],
    },
  ],
};
