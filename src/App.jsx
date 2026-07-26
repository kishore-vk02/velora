import React, { useState, useEffect } from "react";
import { AuthProvider } from "./context/AuthContext";
import { fetchRoutes } from "./services/routeService";
import { Navbar } from "./components/Navbar";
import { Dashboard } from "./components/Dashboard";
import { BrowseRoutes } from "./components/Routes/BrowseRoutes";
import { JourneyPlanner } from "./components/Planner/JourneyPlanner";
import { LiveTrackingView } from "./components/Tracking/LiveTrackingView";
import { NearbyStops } from "./components/Stops/NearbyStops";
import { UserTicketsView } from "./components/Tickets/UserTicketsView";
import { TransitMap } from "./components/Map/TransitMap";
import { INITIAL_ROUTES } from "./data/delhiRoutesData";

export const AppContent = () => {
  const [activeTab, setActiveTab] = useState("dashboard"); 
  const [routes, setRoutes] = useState(INITIAL_ROUTES);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [plannedJourney, setPlannedJourney] = useState(null);
  const [initialFromStop, setInitialFromStop] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch routes from Firestore / Data service on mount
  useEffect(() => {
    const loadRoutes = async () => {
      try {
        const data = await fetchRoutes();
        if (data && data.length > 0) {
          setRoutes(data);
        }
      } catch (err) {
        console.warn("Failed to load routes from service:", err);
      } finally {
        setLoading(false);
      }
    };

    loadRoutes();
  }, []);

  const handleSelectRouteForMap = (route) => {
    setSelectedRoute(route);
    setPlannedJourney(null);
    setActiveTab("map");
  };

  const handleSelectPlannedJourney = (journeyResult) => {
    setSelectedRoute(journeyResult.route);
    setPlannedJourney(journeyResult);
    setActiveTab("map");
  };

  const handleSelectStopForPlanner = (stopName) => {
    setInitialFromStop(stopName);
    setActiveTab("planner");
  };

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {loading ? (
          <div style={{ textAlign: "center", padding: "80px", color: "var(--text-secondary)" }}>
            <h3>Loading One Delhi Transit Portal...</h3>
          </div>
        ) : (
          <>
            {activeTab === "dashboard" && (
              <Dashboard 
                routes={routes} 
                onNavigateTab={setActiveTab}
                onSelectRoute={handleSelectRouteForMap}
              />
            )}

            {activeTab === "routes" && (
              <BrowseRoutes 
                routes={routes} 
                onSelectRouteForMap={handleSelectRouteForMap}
              />
            )}

            {activeTab === "planner" && (
              <JourneyPlanner 
                routes={routes}
                onSelectPlannedJourney={handleSelectPlannedJourney}
                initialFromStop={initialFromStop}
                onTicketBooked={() => setActiveTab("tickets")}
              />
            )}

            {activeTab === "tracking" && (
              <LiveTrackingView routes={routes} />
            )}

            {activeTab === "nearby" && (
              <NearbyStops 
                routes={routes}
                onSelectStopForPlanner={handleSelectStopForPlanner}
              />
            )}

            {activeTab === "tickets" && (
              <UserTicketsView 
                onNavigatePlanner={() => setActiveTab("planner")}
              />
            )}

            {activeTab === "map" && (
              <div className="full-map-container" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div className="map-view-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h2>Interactive Delhi Transport Map</h2>
                    <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
                      {selectedRoute 
                        ? `Highlighting: ${selectedRoute.routeName}`
                        : "Showing all Delhi Metro and DTC Bus route coordinates"}
                    </p>
                  </div>
                  {selectedRoute && (
                    <button 
                      onClick={() => { setSelectedRoute(null); setPlannedJourney(null); }}
                      style={{
                        padding: "8px 16px",
                        backgroundColor: "var(--bg-card)",
                        border: "1px solid var(--border-color)",
                        color: "var(--text-primary)",
                        borderRadius: "8px",
                        cursor: "pointer"
                      }}
                    >
                      Reset / Show All Routes
                    </button>
                  )}
                </div>

                <TransitMap 
                  routes={routes}
                  selectedRoute={selectedRoute}
                  highlightedStops={plannedJourney ? {
                    origin: plannedJourney.fromStop,
                    destination: plannedJourney.toStop
                  } : null}
                  height="640px" 
                />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
