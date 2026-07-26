import React, { useState, useEffect } from "react";
import { subscribeLiveVehicles } from "../../services/vehicleService";
import { TransitMap } from "../Map/TransitMap";
import { Radio, Gauge, Navigation, Terminal, Train, Bus, Activity, RefreshCw } from "lucide-react";

export const LiveTrackingView = ({ routes = [] }) => {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  useEffect(() => {
    // Subscribe to live vehicle telemetry
    const unsubscribe = subscribeLiveVehicles((updatedVehicles) => {
      setVehicles(updatedVehicles);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="live-tracking-container">
      <div className="tracking-header">
        <div>
          <h2><Radio size={24} className="pulse-icon" /> Live Vehicle GPS Tracking</h2>
          <p className="tracking-sub">
            Real-time telemetry feeds for active Delhi Metro trains & DTC buses across the city.
          </p>
        </div>

        <div className="sim-info-badge">
          <Activity size={16} />
          <span>Realtime Listener Active ({vehicles.length} Vehicles Online)</span>
        </div>
      </div>

      {/* Terminal Node.js Command Note */}
      <div className="terminal-note-box">
        <div className="terminal-header">
          <Terminal size={16} />
          <span>INDEPENDENT VEHICLE SIMULATOR (NODE.JS)</span>
        </div>
        <p>
          To run the standalone Node.js telemetry script, open a terminal in your project directory and execute:
        </p>
        <code>node simulation/vehicleSim.js</code>
      </div>

      <div className="tracking-main-grid">
        {/* Vehicles Feed Column */}
        <div className="vehicles-list-col">
          <h3>Active Fleet Telemetry</h3>
          <div className="vehicles-cards-stack">
            {vehicles.map((v) => {
              const matchingRoute = routes.find(r => r.id === v.routeId);

              return (
                <div 
                  key={v.vehicleId} 
                  className={`vehicle-telemetry-card ${selectedVehicle?.vehicleId === v.vehicleId ? "selected" : ""}`}
                  onClick={() => setSelectedVehicle(v)}
                >
                  <div className="card-top">
                    <div className="v-identity">
                      <span className="v-mode-icon" style={{ backgroundColor: v.color || "#3B82F6" }}>
                        {v.mode === "metro" ? <Train size={14} /> : <Bus size={14} />}
                      </span>
                      <div>
                        <h4>{v.vehicleNumber}</h4>
                        <span className="v-route-name">{v.routeName}</span>
                      </div>
                    </div>

                    <div className="v-speed-badge">
                      <Gauge size={14} />
                      <span>{v.speedKmH} km/h</span>
                    </div>
                  </div>

                  <div className="telemetry-details">
                    <div className="detail-row">
                      <span>Next Station:</span>
                      <strong>{v.nextStop}</strong>
                    </div>
                    <div className="detail-row">
                      <span>GPS Pos:</span>
                      <span className="coords-font">{v.currentLat}° N, {v.currentLng}° E</span>
                    </div>
                  </div>

                  <div className="live-ping-time">
                    <span className="ping-dot"></span> Live • Updated {new Date(v.lastUpdated).toLocaleTimeString()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Map Column */}
        <div className="tracking-map-col">
          <div className="tracking-map-wrapper">
            <h3><Navigation size={18} /> Telemetry Map Display</h3>
            <TransitMap 
              routes={routes}
              selectedRoute={selectedVehicle ? routes.find(r => r.id === selectedVehicle.routeId) : null}
              height="580px"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
