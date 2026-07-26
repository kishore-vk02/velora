import React, { useState } from "react";
import { Train, Bus, Search, Filter, ArrowRight, IndianRupee, MapPin, Eye } from "lucide-react";
import { RouteDetailModal } from "./RouteDetailModal";

export const BrowseRoutes = ({ routes = [], onSelectRouteForMap = null }) => {
  const [filterMode, setFilterMode] = useState("all"); // 'all', 'metro', 'bus'
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRoute, setSelectedRoute] = useState(null);

  // Filtering logic
  const filteredRoutes = routes.filter(route => {
    const matchesMode = filterMode === "all" || route.mode === filterMode;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery = !q || 
      route.routeName.toLowerCase().includes(q) ||
      route.stops.some(stop => stop.name.toLowerCase().includes(q));

    return matchesMode && matchesQuery;
  });

  return (
    <div className="browse-routes-container">
      <div className="section-header">
        <div>
          <h2>Delhi Transit Routes & Line Network</h2>
          <p className="section-desc">
            Explore {routes.length} official Delhi Metro and DTC Bus routes with real-time station mappings.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="route-filter-bar">
          <div className="search-input-wrapper">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search by route name or station (e.g. Rajiv Chowk, AIIMS)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="mode-filter-tabs">
            <button 
              className={`filter-btn ${filterMode === "all" ? "active" : ""}`}
              onClick={() => setFilterMode("all")}
            >
              All ({routes.length})
            </button>
            <button 
              className={`filter-btn ${filterMode === "metro" ? "active" : ""}`}
              onClick={() => setFilterMode("metro")}
            >
              <Train size={16} /> Metro ({routes.filter(r => r.mode === "metro").length})
            </button>
            <button 
              className={`filter-btn ${filterMode === "bus" ? "active" : ""}`}
              onClick={() => setFilterMode("bus")}
            >
              <Bus size={16} /> DTC Bus ({routes.filter(r => r.mode === "bus").length})
            </button>
          </div>
        </div>
      </div>

      {/* Routes Grid */}
      {filteredRoutes.length === 0 ? (
        <div className="no-results-box">
          <Filter size={32} />
          <h3>No matching transit routes found</h3>
          <p>Try clearing your search query or switching filters.</p>
        </div>
      ) : (
        <div className="routes-grid">
          {filteredRoutes.map((route) => {
            const firstStop = route.stops[0];
            const lastStop = route.stops[route.stops.length - 1];

            return (
              <div key={route.id} className="route-card" style={{ borderTopColor: route.color }}>
                <div className="card-header">
                  <span className="mode-badge" style={{ backgroundColor: route.color }}>
                    {route.mode === "metro" ? <Train size={14} /> : <Bus size={14} />}
                    {route.mode.toUpperCase()}
                  </span>
                  <span className="fare-badge">
                    <IndianRupee size={14} /> {route.fare}
                  </span>
                </div>

                <h3 className="route-title">{route.routeName}</h3>

                <div className="route-path-preview">
                  <div className="stop-point">
                    <MapPin size={14} className="origin-icon" />
                    <span>{firstStop?.name}</span>
                  </div>
                  <ArrowRight size={16} className="path-arrow" />
                  <div className="stop-point">
                    <MapPin size={14} className="dest-icon" />
                    <span>{lastStop?.name}</span>
                  </div>
                </div>

                <div className="card-footer">
                  <span className="stops-count">{route.stops.length} Stops</span>
                  <div className="card-actions">
                    <button 
                      className="view-detail-btn"
                      onClick={() => setSelectedRoute(route)}
                    >
                      <Eye size={16} /> Details
                    </button>
                    {onSelectRouteForMap && (
                      <button 
                        className="view-map-btn"
                        onClick={() => onSelectRouteForMap(route)}
                      >
                        Show Map
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Route Detail Modal */}
      {selectedRoute && (
        <RouteDetailModal
          route={selectedRoute}
          onClose={() => setSelectedRoute(null)}
        />
      )}
    </div>
  );
};
