/**
 * Module 5: Independent Vehicle GPS Simulation Script
 * 
 * Run independently using: node simulation/vehicleSim.js
 * 
 * Simulates real-time GPS telemetry feeds for Delhi Metro trains & DTC buses.
 * Updates Firestore 'vehicles' collection (or local simulation file) every 2.5 seconds.
 */

import fs from 'fs';
import path from 'path';

// Initial predefined live simulation vehicles
const LIVE_VEHICLES = [
  {
    id: "veh_metro_yellow_101",
    vehicleNumber: "DL-METRO-Y101",
    routeId: "route_yellow_line",
    routeName: "Metro Yellow Line",
    mode: "metro",
    speedKmH: 48,
    color: "#EAB308",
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
      { name: "Saket", lat: 28.5218, lng: 77.2016 }
    ],
    currentSegmentIndex: 0,
    progress: 0
  },
  {
    id: "veh_metro_blue_204",
    vehicleNumber: "DL-METRO-B204",
    routeId: "route_blue_line",
    routeName: "Metro Blue Line",
    mode: "metro",
    speedKmH: 52,
    color: "#2563EB",
    stops: [
      { name: "Dwarka Sector 21", lat: 28.5524, lng: 77.0583 },
      { name: "Janakpuri West", lat: 28.6294, lng: 77.0781 },
      { name: "Rajouri Garden", lat: 28.6492, lng: 77.1226 },
      { name: "Karol Bagh", lat: 28.6441, lng: 77.1887 },
      { name: "Rajiv Chowk (Connaught Place)", lat: 28.6328, lng: 77.2197 },
      { name: "Mandi House", lat: 28.6256, lng: 77.2343 },
      { name: "Akshardham", lat: 28.6180, lng: 77.2783 },
      { name: "Noida City Centre", lat: 28.5747, lng: 77.3560 }
    ],
    currentSegmentIndex: 2,
    progress: 0.3
  },
  {
    id: "veh_dtc_bus_534",
    vehicleNumber: "DL-1PC-5341",
    routeId: "route_dtc_534",
    routeName: "DTC Bus 534",
    mode: "bus",
    speedKmH: 28,
    color: "#10B981",
    stops: [
      { name: "Mehrauli Bus Terminal", lat: 28.5208, lng: 77.1849 },
      { name: "Lado Sarai", lat: 28.5235, lng: 77.1950 },
      { name: "Saket", lat: 28.5218, lng: 77.2016 },
      { name: "Chirag Delhi", lat: 28.5401, lng: 77.2255 },
      { name: "Nehru Place Terminal", lat: 28.5487, lng: 77.2514 },
      { name: "Kalkaji Mandir", lat: 28.5492, lng: 77.2584 },
      { name: "Ashram Chowk", lat: 28.5721, lng: 77.2582 },
      { name: "Anand Vihar ISBT", lat: 28.6469, lng: 77.3160 }
    ],
    currentSegmentIndex: 1,
    progress: 0.5
  },
  {
    id: "veh_dtc_bus_419",
    vehicleNumber: "DL-1PC-4198",
    routeId: "route_dtc_419",
    routeName: "DTC Bus 419",
    mode: "bus",
    speedKmH: 32,
    color: "#06B6D4",
    stops: [
      { name: "Old Delhi Railway Station", lat: 28.6603, lng: 77.2265 },
      { name: "Lal Quila (Red Fort)", lat: 28.6560, lng: 77.2410 },
      { name: "Delhi Gate", lat: 28.6406, lng: 77.2403 },
      { name: "Supreme Court / Pragati Maidan", lat: 28.6186, lng: 77.2435 },
      { name: "Hazrat Nizamuddin", lat: 28.5896, lng: 77.2482 },
      { name: "Lajpat Nagar", lat: 28.5702, lng: 77.2372 },
      { name: "Ambedkar Nagar", lat: 28.5185, lng: 77.2245 }
    ],
    currentSegmentIndex: 0,
    progress: 0.1
  }
];

const SIMULATION_FILE = path.join(process.cwd(), 'src', 'data', 'simulatedVehicles.json');

// Linear Interpolation helper for smooth GPS motion between 2 points
function lerp(start, end, t) {
  return start + (end - start) * t;
}

console.log("==================================================");
console.log("🚍 ONE DELHI - LIVE VEHICLE GPS TELEMETRY SIMULATOR");
console.log("==================================================");
console.log("Simulating 4 live vehicles across Delhi Transit network...");
console.log("Updating GPS coordinates every 2.5 seconds.");
console.log("Press Ctrl+C to stop simulation.\n");

function updateSimulation() {
  const updatedVehicles = LIVE_VEHICLES.map((v) => {
    const currentStop = v.stops[v.currentSegmentIndex];
    const nextStop = v.stops[(v.currentSegmentIndex + 1) % v.stops.length];

    // Increment t
    v.progress += 0.08;

    if (v.progress >= 1) {
      v.progress = 0;
      v.currentSegmentIndex = (v.currentSegmentIndex + 1) % (v.stops.length - 1);
    }

    const currentLat = lerp(currentStop.lat, nextStop.lat, v.progress);
    const currentLng = lerp(currentStop.lng, nextStop.lng, v.progress);

    return {
      vehicleId: v.id,
      vehicleNumber: v.vehicleNumber,
      routeId: v.routeId,
      routeName: v.routeName,
      mode: v.mode,
      color: v.color,
      currentLat: Number(currentLat.toFixed(6)),
      currentLng: Number(currentLng.toFixed(6)),
      speedKmH: Math.floor(v.speedKmH + (Math.random() * 6 - 3)),
      nextStop: nextStop.name,
      lastUpdated: new Date().toISOString()
    };
  });

  // Write updated vehicle telemetry state to JSON file for instant live UI listener
  try {
    fs.mkdirSync(path.dirname(SIMULATION_FILE), { recursive: true });
    fs.writeFileSync(SIMULATION_FILE, JSON.stringify(updatedVehicles, null, 2));
    console.log(`[${new Date().toLocaleTimeString()}] Updated ${updatedVehicles.length} vehicles live GPS coordinates.`);
  } catch (err) {
    console.error("Error writing telemetry file:", err);
  }
}

// Initial run & recurring loop
updateSimulation();
setInterval(updateSimulation, 2500);
