// Flight-only special offers from the client's flyers. The admin dashboard can
// switch each one off and change its two prices; everything else comes from here.
// A deal leaves the website on the day its first flight departs.

export interface DealFlight {
  flight: string;
  date: string; // YYYY-MM-DD, departure day (local)
  from: string; // IATA code
  departs: string; // local time, 24-hour as on the flyer
  to: string;
  arrives?: string; // local time; "(+1)" when it lands the next day
}

export interface FlightDeal {
  id: string; // stable key for saved edits; never reuse one for a different deal
  title: string;
  origin: { code: string; city: string };
  destination: { code: string; city: string };
  returnFrom?: { code: string; city: string }; // for an open-jaw trip
  airline: string;
  via: string;
  baggage?: string;
  flights: DealFlight[];
  adult: number; // editable
  child: number; // editable, youth & child
}

export const flightDeals: FlightDeal[] = [
  {
    id: "umrah-flights-feb-2027",
    title: "Ramadan half-term Umrah flights",
    origin: { code: "MAN", city: "Manchester" },
    destination: { code: "JED", city: "Jeddah" },
    returnFrom: { code: "MED", city: "Madinah" },
    airline: "Turkish Airlines",
    via: "Istanbul",
    baggage: "1 × 23 kg checked bag, 8 kg hand baggage and 5 L Zamzam",
    flights: [
      { flight: "TK1916", date: "2027-02-14", from: "MAN", departs: "22:30", to: "IST", arrives: "05:35 (+1)" },
      { flight: "TK92", date: "2027-02-15", from: "IST", departs: "09:00", to: "JED", arrives: "12:50" },
      { flight: "TK109", date: "2027-02-25", from: "MED", departs: "13:35", to: "IST" },
      { flight: "TK1915", date: "2027-02-25", from: "IST", departs: "20:10", to: "MAN", arrives: "21:25" },
    ],
    adult: 775,
    child: 675,
  },
  {
    id: "lahore-easter-2027",
    title: "Easter holidays to Lahore",
    origin: { code: "MAN", city: "Manchester" },
    destination: { code: "LHE", city: "Lahore" },
    airline: "Turkish Airlines",
    via: "Istanbul",
    flights: [
      { flight: "TK1994", date: "2027-03-21", from: "MAN", departs: "10:45", to: "IST", arrives: "18:05" },
      { flight: "TK714", date: "2027-03-21", from: "IST", departs: "21:00", to: "LHE", arrives: "04:30 (+1)" },
      { flight: "TK715", date: "2027-04-15", from: "LHE", departs: "05:35", to: "IST", arrives: "10:15" },
      { flight: "TK1995", date: "2027-04-15", from: "IST", departs: "13:55", to: "MAN", arrives: "16:05" },
    ],
    adult: 1075,
    child: 975,
  },
  {
    id: "islamabad-easter-2027",
    title: "Easter holidays to Islamabad",
    origin: { code: "MAN", city: "Manchester" },
    destination: { code: "ISB", city: "Islamabad" },
    airline: "Turkish Airlines",
    via: "Istanbul",
    flights: [
      { flight: "TK1994", date: "2027-03-23", from: "MAN", departs: "10:45", to: "IST", arrives: "18:05" },
      { flight: "TK710", date: "2027-03-23", from: "IST", departs: "21:25", to: "ISB", arrives: "04:45 (+1)" },
      { flight: "TK711", date: "2027-04-14", from: "ISB", departs: "04:50", to: "IST", arrives: "09:00" },
      { flight: "TK1995", date: "2027-04-14", from: "IST", departs: "14:15", to: "MAN", arrives: "16:30" },
    ],
    adult: 1075,
    child: 975,
  },
];
