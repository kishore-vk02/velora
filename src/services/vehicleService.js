import { db, isDemoConfig } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import initialVehicles from "../data/simulatedVehicles.json";

const VEHICLES_COLLECTION = "vehicles";

/**
 * Subscribe to real-time live vehicle GPS telemetry updates.
 * @param {Function} callback - Callback function receiving array of active vehicle objects
 * @returns {Function} unsubscribe function to clean up listener
 */
export const subscribeLiveVehicles = (callback) => {
  if (isDemoConfig()) {
    // Demo mode live simulation interval
    let localVehicles = JSON.parse(JSON.stringify(initialVehicles));

    const interval = setInterval(() => {
      // Simulate slight realistic motion for demo mode if background script isn't running
      localVehicles = localVehicles.map(v => {
        const dLat = (Math.random() - 0.5) * 0.0015;
        const dLng = (Math.random() - 0.5) * 0.0015;
        return {
          ...v,
          currentLat: Number((v.currentLat + dLat).toFixed(6)),
          currentLng: Number((v.currentLng + dLng).toFixed(6)),
          speedKmH: Math.floor(30 + Math.random() * 25),
          lastUpdated: new Date().toISOString()
        };
      });

      callback(localVehicles);
    }, 2500);

    // Initial callback
    callback(localVehicles);

    return () => clearInterval(interval);
  }

  // Live Firestore onSnapshot Listener
  try {
    const colRef = collection(db, VEHICLES_COLLECTION);
    return onSnapshot(colRef, (snapshot) => {
      const vehicles = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(vehicles);
    }, (error) => {
      console.warn("Firestore vehicle listener error, falling back to simulated feed:", error);
      callback(initialVehicles);
    });
  } catch (err) {
    console.warn("Vehicle subscription error:", err);
    callback(initialVehicles);
    return () => {};
  }
};
