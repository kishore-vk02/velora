import { db, isDemoConfig } from "../firebase";
import { collection, getDocs, doc, setDoc, getDoc } from "firebase/firestore";
import { INITIAL_ROUTES } from "../data/delhiRoutesData";

const ROUTES_COLLECTION = "routes";
const MOCK_STORAGE_KEY = "one_delhi_mock_routes";

// Initialize/Seed sample routes in Firestore or LocalStorage
export const seedRoutesData = async () => {
  try {
    if (isDemoConfig()) {
      localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(INITIAL_ROUTES));
      return INITIAL_ROUTES;
    }

    const routesCol = collection(db, ROUTES_COLLECTION);
    const snapshot = await getDocs(routesCol);

    if (snapshot.empty) {
      console.log("Seeding initial Delhi routes to Firestore...");
      for (const route of INITIAL_ROUTES) {
        await setDoc(doc(db, ROUTES_COLLECTION, route.id), route);
      }
      return INITIAL_ROUTES;
    } else {
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    }
  } catch (err) {
    console.warn("Firestore access error, falling back to local dataset:", err);
    localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(INITIAL_ROUTES));
    return INITIAL_ROUTES;
  }
};

// Fetch all routes
export const fetchRoutes = async () => {
  try {
    if (isDemoConfig()) {
      const stored = localStorage.getItem(MOCK_STORAGE_KEY);
      if (stored) return JSON.parse(stored);
      return await seedRoutesData();
    }

    const routesCol = collection(db, ROUTES_COLLECTION);
    const snapshot = await getDocs(routesCol);
    
    if (snapshot.empty) {
      return await seedRoutesData();
    }

    return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.warn("Falling back to local route dataset:", err);
    return INITIAL_ROUTES;
  }
};

// Fetch single route by ID
export const getRouteById = async (routeId) => {
  const routes = await fetchRoutes();
  return routes.find(r => r.id === routeId) || null;
};
