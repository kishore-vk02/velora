import React from "react";
import { TransitMap } from "./Map/TransitMap";
import { JourneyPlanner } from "./Planner/JourneyPlanner";
import { Train, Bus, MapPin, Navigation, Radio, Compass, Ticket, ArrowRight, Activity, Zap, Layers } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export const Dashboard = ({ routes = [], onNavigateTab, onSelectRoute }) => {
  const { currentUser, userProfile } = useAuth();

  const metroRoutes = routes.filter(r => r.mode === "metro");
  const busRoutes = routes.filter(r => r.mode === "bus");

  // Calculate unique stations
  const totalStations = new Set(
    routes.flatMap(r => r.stops.map(s => s.name))
  ).size;

  return (
    <div className="dashboard-container">
      {/* Cyber Hero Executive Banner */}
      <div className="dashboard-hero-banner">
        <div className="banner-left">
          <div className="hero-tag">
            <Zap size={14} /> UNIFIED DELHI TRANSIT CONTROL HUB
          </div>
          <h2 className="hero-heading">
            {currentUser 
              ? `Welcome back, ${userProfile?.name || "Commuter"}` 
              : "Delhi's Integrated Metro & Bus Network"}
          </h2>
          <p className="hero-subtext">
            Search direct transit connections, view live GPS vehicle feeds, pinpoint nearby stations, and generate instant e-passes for Delhi Metro and DTC Buses.
          </p>

          <div className="hero-actions">
            <button className="btn-primary-neon" onClick={() => onNavigateTab("planner")}>
              <Navigation size={18} /> Plan a Trip
            </button>
            <button className="btn-secondary-glass" onClick={() => onNavigateTab("tracking")}>
              <Radio size={18} /> Live GPS Radar
            </button>
            <button className="btn-secondary-glass" onClick={() => onNavigateTab("nearby")}>
              <Compass size={18} /> Nearby Stops
            </button>
          </div>
        </div>

        {/* Live Metrics Stack */}
        <div className="metrics-stack">
          <div className="metric-tile">
            <div className="metric-icon-wrap yellow">
              <Train size={24} />
            </div>
            <div>
              <span className="metric-num">{metroRoutes.length} Metro Lines</span>
              <span className="metric-desc">High-Speed Corridor Grid</span>
            </div>
          </div>

          <div className="metric-tile">
            <div className="metric-icon-wrap emerald">
              <Bus size={24} />
            </div>
            <div>
              <span className="metric-num">{busRoutes.length} DTC Lines</span>
              <span className="metric-desc">Electric & Fleet Routes</span>
            </div>
          </div>

          <div className="metric-tile">
            <div className="metric-icon-wrap cyan">
              <MapPin size={24} />
            </div>
            <div>
              <span className="metric-num">{totalStations}+ Hubs</span>
              <span className="metric-desc">Mapped GPS Coordinates</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Trip Planner + Live Map */}
      <div className="dashboard-main-grid">
        <div className="grid-planner-col">
          <JourneyPlanner 
            routes={routes} 
            onSelectPlannedJourney={(result) => {
              onSelectRoute(result.route);
              onNavigateTab("map");
            }}
            onTicketBooked={() => onNavigateTab("tickets")}
          />
        </div>

        <div className="grid-map-col">
          <div className="map-canvas-container">
            <div className="map-header-strip">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={18} color="var(--neon-cyan)" />
                <h3 style={{ fontSize: '16px', fontWeight: 800 }}>Delhi Network Topology Map</h3>
              </div>
              <button className="expand-map-btn" onClick={() => onNavigateTab("map")}>
                Full Screen Map <ArrowRight size={14} />
              </button>
            </div>
            <TransitMap routes={routes} height="460px" />
          </div>
        </div>
      </div>

      {/* Featured Lines Strip */}
      <div className="featured-routes-section" style={{ marginTop: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: 800 }}>Key Transit Lines & Corridors</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Click any line to explore full stop sequences on the map.</p>
          </div>
          <button className="btn-secondary-glass" onClick={() => onNavigateTab("routes")}>
            <Layers size={16} /> View All {routes.length} Lines
          </button>
        </div>

        <div className="routes-grid">
          {routes.slice(0, 4).map(route => (
            <div 
              key={route.id} 
              className="route-card"
              style={{ borderTopColor: route.color }}
              onClick={() => {
                onSelectRoute(route);
                onNavigateTab("routes");
              }}
            >
              <div className="card-header">
                <span className="mode-badge" style={{ backgroundColor: route.color }}>
                  {route.mode === "metro" ? <Train size={14} /> : <Bus size={14} />}
                  {route.mode.toUpperCase()}
                </span>
                <span className="fare-badge">₹{route.fare}</span>
              </div>
              <h3 className="route-title">{route.routeName}</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                {route.stops.length} Stations • {route.stops[0]?.name} ↔ {route.stops[route.stops.length - 1]?.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
