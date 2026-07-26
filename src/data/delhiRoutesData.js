// Delhi Transit System Initial Routes Data
// Contains Metro lines & DTC Bus lines with detailed station/stop coordinates

export const INITIAL_ROUTES = [
  {
    id: "route_yellow_line",
    routeName: "Metro Yellow Line (Samaypur Badli ↔ Millennium City Centre)",
    mode: "metro",
    fare: 50,
    color: "#EAB308", // Yellow
    stops: [
      { name: "Kashmiri Gate", lat: 28.6665, lng: 77.2273 },
      { name: "Chandni Chowk", lat: 28.6562, lng: 77.2301 },
      { name: "New Delhi Railway Station", lat: 28.6431, lng: 77.2197 },
      { name: "Rajiv Chowk (Connaught Place)", lat: 28.6328, lng: 77.2197 },
      { name: "Patel Chowk", lat: 28.6230, lng: 77.2144 },
      { name: "Central Secretariat", lat: 28.6146, lng: 77.2119 },
      { name: "INA / Dilli Haat", lat: 28.5746, lng: 77.2096 },
      { name: "AIIMS", lat: 28.5659, lng: 77.2078 },
      { name: "Green Park", lat: 28.5589, lng: 77.2062 },
      { name: "Hauz Khas", lat: 28.5433, lng: 77.2065 },
      { name: "Malviya Nagar", lat: 28.5283, lng: 77.2066 },
      { name: "Saket", lat: 28.5218, lng: 77.2016 }
    ]
  },
  {
    id: "route_blue_line",
    routeName: "Metro Blue Line (Dwarka Sec 21 ↔ Noida City Centre)",
    mode: "metro",
    fare: 60,
    color: "#2563EB", // Blue
    stops: [
      { name: "Dwarka Sector 21", lat: 28.5524, lng: 77.0583 },
      { name: "Janakpuri West", lat: 28.6294, lng: 77.0781 },
      { name: "Rajouri Garden", lat: 28.6492, lng: 77.1226 },
      { name: "Karol Bagh", lat: 28.6441, lng: 77.1887 },
      { name: "Rajiv Chowk (Connaught Place)", lat: 28.6328, lng: 77.2197 },
      { name: "Mandi House", lat: 28.6256, lng: 77.2343 },
      { name: "Supreme Court / Pragati Maidan", lat: 28.6186, lng: 77.2435 },
      { name: "Akshardham", lat: 28.6180, lng: 77.2783 },
      { name: "Mayur Vihar Ph 1", lat: 28.6046, lng: 77.2946 },
      { name: "Noida City Centre", lat: 28.5747, lng: 77.3560 }
    ]
  },
  {
    id: "route_airport_express",
    routeName: "Metro Airport Express (New Delhi ↔ IGI Airport ↔ Dwarka)",
    mode: "metro",
    fare: 60,
    color: "#F97316", // Orange
    stops: [
      { name: "New Delhi Railway Station", lat: 28.6431, lng: 77.2197 },
      { name: "Shivaji Stadium", lat: 28.6297, lng: 77.2143 },
      { name: "Dhaula Kuan", lat: 28.5916, lng: 77.1616 },
      { name: "Delhi Aerocity", lat: 28.5498, lng: 77.1211 },
      { name: "IGI Airport Terminal 3", lat: 28.5562, lng: 77.0999 },
      { name: "Dwarka Sector 21", lat: 28.5524, lng: 77.0583 }
    ]
  },
  {
    id: "route_violet_line",
    routeName: "Metro Violet Line (Kashmiri Gate ↔ Raja Nahar Singh)",
    mode: "metro",
    fare: 45,
    color: "#8B5CF6", // Violet
    stops: [
      { name: "Kashmiri Gate", lat: 28.6665, lng: 77.2273 },
      { name: "Lal Quila (Red Fort)", lat: 28.6560, lng: 77.2410 },
      { name: "Jama Masjid", lat: 28.6508, lng: 77.2334 },
      { name: "Delhi Gate", lat: 28.6406, lng: 77.2403 },
      { name: "ITO", lat: 28.6288, lng: 77.2407 },
      { name: "Mandi House", lat: 28.6256, lng: 77.2343 },
      { name: "Khan Market", lat: 28.6003, lng: 77.2269 },
      { name: "Lajpat Nagar", lat: 28.5702, lng: 77.2372 },
      { name: "Kalkaji Mandir", lat: 28.5492, lng: 77.2584 }
    ]
  },
  {
    id: "route_dtc_534",
    routeName: "DTC Bus 534 (Mehrauli Terminal ↔ Anand Vihar ISBT)",
    mode: "bus",
    fare: 25,
    color: "#10B981", // Emerald
    stops: [
      { name: "Mehrauli Bus Terminal", lat: 28.5208, lng: 77.1849 },
      { name: "Lado Sarai", lat: 28.5235, lng: 77.1950 },
      { name: "Saket", lat: 28.5218, lng: 77.2016 },
      { name: "Chirag Delhi", lat: 28.5401, lng: 77.2255 },
      { name: "Nehru Place Terminal", lat: 28.5487, lng: 77.2514 },
      { name: "Kalkaji Mandir", lat: 28.5492, lng: 77.2584 },
      { name: "Okhla Substation", lat: 28.5601, lng: 77.2754 },
      { name: "Ashram Chowk", lat: 28.5721, lng: 77.2582 },
      { name: "Sarai Kale Khan ISBT", lat: 28.5901, lng: 77.2570 },
      { name: "Anand Vihar ISBT", lat: 28.6469, lng: 77.3160 }
    ]
  },
  {
    id: "route_dtc_419",
    routeName: "DTC Bus 419 (Old Delhi Rly Station ↔ Ambedkar Nagar)",
    mode: "bus",
    fare: 20,
    color: "#06B6D4", // Cyan
    stops: [
      { name: "Old Delhi Railway Station", lat: 28.6603, lng: 77.2265 },
      { name: "Lal Quila (Red Fort)", lat: 28.6560, lng: 77.2410 },
      { name: "Delhi Gate", lat: 28.6406, lng: 77.2403 },
      { name: "Supreme Court / Pragati Maidan", lat: 28.6186, lng: 77.2435 },
      { name: "Sundar Nagar", lat: 28.6012, lng: 77.2412 },
      { name: "Hazrat Nizamuddin", lat: 28.5896, lng: 77.2482 },
      { name: "Ashram Chowk", lat: 28.5721, lng: 77.2582 },
      { name: "Lajpat Nagar", lat: 28.5702, lng: 77.2372 },
      { name: "Andrews Ganj", lat: 28.5608, lng: 77.2265 },
      { name: "Sheikh Sarai", lat: 28.5369, lng: 77.2185 },
      { name: "Ambedkar Nagar", lat: 28.5185, lng: 77.2245 }
    ]
  },
  {
    id: "route_dtc_764",
    routeName: "DTC Bus 764 (Nehru Place ↔ Airport T1 ↔ Najafgarh)",
    mode: "bus",
    fare: 25,
    color: "#EC4899", // Pink
    stops: [
      { name: "Nehru Place Terminal", lat: 28.5487, lng: 77.2514 },
      { name: "IIT Delhi Gate", lat: 28.5456, lng: 77.1925 },
      { name: "Munirka", lat: 28.5559, lng: 77.1738 },
      { name: "Vasant Vihar", lat: 28.5582, lng: 77.1601 },
      { name: "Mahipalpur", lat: 28.5428, lng: 77.1235 },
      { name: "IGI Airport Terminal 1", lat: 28.5623, lng: 77.1189 },
      { name: "Dwarka Sector 1", lat: 28.5901, lng: 77.0682 },
      { name: "Dwarka Mor", lat: 28.6185, lng: 77.0315 },
      { name: "Najafgarh Terminal", lat: 28.6125, lng: 76.9856 }
    ]
  },
  {
    id: "route_dtc_543",
    routeName: "DTC Bus 543 (Anand Vihar ISBT ↔ Safdarjung Terminal)",
    mode: "bus",
    fare: 15,
    color: "#F43F5E", // Rose
    stops: [
      { name: "Anand Vihar ISBT", lat: 28.6469, lng: 77.3160 },
      { name: "Laxmi Nagar", lat: 28.6304, lng: 77.2773 },
      { name: "ITO", lat: 28.6288, lng: 77.2407 },
      { name: "India Gate", lat: 28.6129, lng: 77.2295 },
      { name: "Central Secretariat", lat: 28.6146, lng: 77.2119 },
      { name: "AIIMS", lat: 28.5659, lng: 77.2078 },
      { name: "Safdarjung Terminal", lat: 28.5695, lng: 77.2025 }
    ]
  },
  {
    id: "route_dtc_electric_e44",
    routeName: "DTC Electric Bus E-44 (CP Circular Heritage Loop)",
    mode: "bus",
    fare: 10,
    color: "#14B8A6", // Teal
    stops: [
      { name: "Rajiv Chowk (Connaught Place)", lat: 28.6328, lng: 77.2197 },
      { name: "Barakhamba Road", lat: 28.6300, lng: 77.2250 },
      { name: "Mandi House", lat: 28.6256, lng: 77.2343 },
      { name: "National Museum", lat: 28.6117, lng: 77.2195 },
      { name: "Lodhi Garden", lat: 28.5933, lng: 77.2190 },
      { name: "INA / Dilli Haat", lat: 28.5746, lng: 77.2096 }
    ]
  },
  {
    id: "route_ring_road_express",
    routeName: "DTC Ring Road Express (Kashmiri Gate ↔ Dhaula Kuan Loop)",
    mode: "bus",
    fare: 30,
    color: "#6366F1", // Indigo
    stops: [
      { name: "Kashmiri Gate", lat: 28.6665, lng: 77.2273 },
      { name: "Rajghat", lat: 28.6406, lng: 77.2488 },
      { name: "Sarai Kale Khan ISBT", lat: 28.5901, lng: 77.2570 },
      { name: "Ashram Chowk", lat: 28.5721, lng: 77.2582 },
      { name: "AIIMS", lat: 28.5659, lng: 77.2078 },
      { name: "Dhaula Kuan", lat: 28.5916, lng: 77.1616 },
      { name: "Rajouri Garden", lat: 28.6492, lng: 77.1226 }
    ]
  }
];

// Helper to extract all unique stop names across all routes
export const getAllUniqueStops = (routes) => {
  const stopsSet = new Map();
  routes.forEach(route => {
    route.stops.forEach(stop => {
      if (!stopsSet.has(stop.name)) {
        stopsSet.set(stop.name, stop);
      }
    });
  });
  return Array.from(stopsSet.values()).sort((a, b) => a.name.localeCompare(b.name));
};
