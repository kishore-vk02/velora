import { db, isDemoConfig } from "../firebase";
import { collection, doc, setDoc, getDocs, query, where } from "firebase/firestore";

const TICKETS_COLLECTION = "tickets";
const MOCK_TICKETS_KEY = "one_delhi_mock_tickets";

// Book a mock ticket and save to Firestore / LocalStorage
export const bookTicket = async (ticketData) => {
  const ticketId = "DEL-TKT-" + Math.floor(100000 + Math.random() * 900000);
  const newTicket = {
    ticketId,
    userId: ticketData.userId || "guest_delhi_commuter",
    userName: ticketData.userName || "Delhi Commuter",
    routeId: ticketData.routeId,
    routeName: ticketData.routeName,
    mode: ticketData.mode || "metro",
    fare: ticketData.fare,
    fromStop: ticketData.fromStop,
    toStop: ticketData.toStop,
    timestamp: new Date().toISOString(),
    status: "ACTIVE",
    qrCodeData: `DELHI_TRANSIT_E_TICKET_${ticketId}_FARE_${ticketData.fare}`
  };

  try {
    if (isDemoConfig()) {
      const existing = JSON.parse(localStorage.getItem(MOCK_TICKETS_KEY) || "[]");
      existing.unshift(newTicket);
      localStorage.setItem(MOCK_TICKETS_KEY, JSON.stringify(existing));
      return newTicket;
    }

    await setDoc(doc(db, TICKETS_COLLECTION, ticketId), newTicket);
    return newTicket;
  } catch (err) {
    console.warn("Firestore ticket saving failed, falling back to local storage:", err);
    const existing = JSON.parse(localStorage.getItem(MOCK_TICKETS_KEY) || "[]");
    existing.unshift(newTicket);
    localStorage.setItem(MOCK_TICKETS_KEY, JSON.stringify(existing));
    return newTicket;
  }
};

// Get user tickets history
export const getUserTickets = async (userId) => {
  if (!userId) return [];

  try {
    if (isDemoConfig()) {
      const existing = JSON.parse(localStorage.getItem(MOCK_TICKETS_KEY) || "[]");
      return existing.filter(t => t.userId === userId || userId === "guest_delhi_commuter");
    }

    const ticketsRef = collection(db, TICKETS_COLLECTION);
    const q = query(ticketsRef, where("userId", "==", userId));
    const snapshot = await getDocs(q);

    if (snapshot.empty) return [];
    return snapshot.docs.map(doc => doc.data());
  } catch (err) {
    console.warn("Error fetching tickets from Firestore:", err);
    const existing = JSON.parse(localStorage.getItem(MOCK_TICKETS_KEY) || "[]");
    return existing;
  }
};
