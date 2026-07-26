import React from "react";
import { TransitMap } from "../Map/TransitMap";
import { X, Navigation, Train, Bus, MapPin, IndianRupee, Layers, Bookmark } from "lucide-react";

export const RouteDetailModal = ({ route, onClose, onSaveRoute, isSaved }) => {
  if (!route) return null;

  const firstStop = route.stops[0];
  const lastStop = route.stops[route.stops.length - 1];

  return (
    <div className="route-detail-overlay">
      <div className="route-detail-content">
        <button className="close-detail-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="route-detail-header">
          <div className="route-title-badge" style={{ borderColor: route.color }}>
            {route.mode === "metro" ? <Train size={20} color={route.color} /> : <Bus size={20} color={route.color} />}
            <span className="mode-tag" style={{ backgroundColor: route.color }}>
              {route.mode.toUpperCase()}
            </span>
          </div>
          <h2>{route.routeName}</h2>
          
          <div className="route-meta-strip">
            <div className="meta-item">
              <IndianRupee size={16} />
              <span>Fare: <strong>₹{route.fare}</strong></span>
            </div>
            <div className="meta-item">
              <Layers size={16} />
              <span>Stops: <strong>{route.stops.length} Stations</strong></span>
            </div>
            <div className="meta-item">
              <Navigation size={16} />
              <span>Span: {firstStop?.name} ↔ {lastStop?.name}</span>
            </div>
          </div>
        </div>

        <div className="route-detail-body">
          {/* Map Preview */}
          <div className="detail-map-section">
            <h3>Interactive Route Line</h3>
            <TransitMap selectedRoute={route} height="320px" />
          </div>

          {/* Stop List Timeline */}
          <div className="detail-timeline-section">
            <h3>Station Stop Timeline</h3>
            <div className="stops-timeline">
              {route.stops.map((stop, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="timeline-marker" style={{ borderColor: route.color }}>
                    <div className="marker-dot" style={{ backgroundColor: route.color }}></div>
                  </div>
                  <div className="timeline-details">
                    <span className="stop-index">Stop #{idx + 1}</span>
                    <h4 className="stop-name">{stop.name}</h4>
                    <span className="stop-coords">
                      <MapPin size={12} /> {stop.lat.toFixed(4)}° N, {stop.lng.toFixed(4)}° E
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="route-detail-footer">
          {onSaveRoute && (
            <button 
              className={`save-route-btn ${isSaved ? "saved" : ""}`}
              onClick={() => onSaveRoute(route.id)}
            >
              <Bookmark size={18} /> {isSaved ? "Saved to Profile" : "Save Route"}
            </button>
          )}
          <button className="close-action-btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
