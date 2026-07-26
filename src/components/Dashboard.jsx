import React from "react";
import { TransitMap } from "./Map/TransitMap";
import { JourneyPlanner } from "./Planner/JourneyPlanner";
import { Train, Bus, MapPin, Navigation, ShieldCheck, Zap, Layers, ArrowRight, UserCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export const Dashboard = ({ routes = [], onNavigateTab, onSelectRoute }) => {
  const { currentUser, userProfile } = useAuth();

  const metroRoutes = routes.filter(r => r.mode === "metro");
  const busRoutes = routes.filter(r => r.mode === "bus");

  // Calculate total stations covered across Delhi
  const totalStations = new Set(
    routes.flatMap(r => r.stops.map(s => s.name))
  ).size;

  return (
    <div className="dashboard-container">
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div className="banner-text">
          <div className="status-pill">
            <span className="pulse-dot"></span> LIVE DELHI TRANSIT NETWORK
          </div>
          <h2>
            {currentUser 
              ? `Namaste, ${userProfile?.name || "Commuter"}!` 
              : "Welcome to Delhi's Unified Transit App"}
          </h2>
          <p>
            Plan trips across Delhi Metro lines and DTC Bus routes, search direct stops, view live interactive maps, and issue instant QR tickets.
          </p>
          <div className="banner-cta-group">
            <button className="cta-primary" onClick={() => onNavigateTab("planner")}>
              <Navigation size={18} /> Plan a Trip
            </button>
            <button className="cta-secondary" onClick={() => onNavigateTab("routes")}>
              <Layers size={18} /> Browse {routes.length} Routes
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="dashboard-stats-grid">
          <div className="stat-card">
            <div className="stat-icon metro-icon">
              <Train size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-value">{metroRoutes.length} Lines</span>
              <span className="stat-label">Delhi Metro Lines</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bus-icon">
              <Bus size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-value">{busRoutes.length} Routes</span>
              <span className="stat-label">DTC Bus Routes</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon station-icon">
              <MapPin size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-value">{totalStations}+ Stops</span>
              <span className="stat-label">Stations Mapped</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid split into Planner + Map */}
      <div className="dashboard-main-grid">
        <div className="grid-planner-col">
          <JourneyPlanner routes={routes} onSelectPlannedJourney={(result) => {
            onSelectRoute(result.route);
            onNavigateTab("map");
          }} />
        </div>

        <div className="grid-map-col">
          <div className="map-card">
            <div className="map-card-header">
              <h3><MapPin size={18} /> Live Delhi Route Map</h3>
              <button className="expand-map-btn" onClick={() => onNavigateTab("map")}>
                Full Map Mode <ArrowRight size={14} />
              </button>
            </div>
            <TransitMap routes={routes} height="420px" />
          </div>
        </div>
      </div>

      {/* Featured Routes Strip */}
      <div className="featured-routes-section">
        <h3>Popular Transit Routes</h3>
        <div className="featured-grid">
          {routes.slice(0, 4).map(route => (
            <div 
              key={route.id} 
              className="featured-route-card"
              onClick={() => {
                onSelectRoute(route);
                onNavigateTab("routes");
              }}
            >
              <div className="route-badge" style={{ backgroundColor: route.color }}>
                {route.mode.toUpperCase()}
              </div>
              <h4>{route.routeName}</h4>
              <p>{route.stops.length} Stations • ₹{route.fare} Fare</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
