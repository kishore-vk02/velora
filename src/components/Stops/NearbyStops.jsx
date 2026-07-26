import React, { useState, useEffect } from "react";
import { getAllUniqueStops } from "../../data/delhiRoutesData";
import { MapPin, Navigation, Compass, Train, Bus, ArrowRight, RefreshCw, AlertCircle } from "lucide-react";

// Haversine Distance Formula (calculates distance in km between 2 lat/lng points)
function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in kilometers
}

// Preset Delhi Landmarks for quick manual location selection
const DELHI_LANDMARK_PRESETS = [
  { name: "Rajiv Chowk (Connaught Place)", lat: 28.6328, lng: 77.2197 },
  { name: "AIIMS / Green Park", lat: 28.5659, lng: 77.2078 },
  { name: "Kashmiri Gate ISBT", lat: 28.6665, lng: 77.2273 },
  { name: "Nehru Place", lat: 28.5487, lng: 77.2514 },
  { name: "Dwarka Sector 21", lat: 28.5524, lng: 77.0583 },
  { name: "Anand Vihar ISBT", lat: 28.6469, lng: 77.3160 }
];

export const NearbyStops = ({ routes = [], onSelectStopForPlanner = null, onSelectStopForMap = null }) => {
  // Default user location: Rajiv Chowk, New Delhi
  const [userLocation, setUserLocation] = useState({
    lat: 28.6328,
    lng: 77.2197,
    locationName: "Rajiv Chowk, Central Delhi"
  });

  const [geoStatus, setGeoStatus] = useState("idle"); // 'idle', 'locating', 'success', 'error'
  const [radiusKm, setRadiusKm] = useState(5); // 5km search radius

  // Fetch current browser GPS position
  const fetchCurrentLocation = () => {
    setGeoStatus("locating");
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            locationName: "Your Current GPS Location"
          });
          setGeoStatus("success");
        },
        (error) => {
          console.warn("Geolocation permission error/denied:", error);
          setGeoStatus("error");
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setGeoStatus("error");
    }
  };

  // Calculate nearby stops relative to userLocation
  const nearbyStopsWithRoutes = React.useMemo(() => {
    const allStops = getAllUniqueStops(routes);

    return allStops
      .map((stop) => {
        const distKm = calculateHaversineDistance(
          userLocation.lat,
          userLocation.lng,
          stop.lat,
          stop.lng
        );

        // Find all routes passing through this stop
        const passingRoutes = routes.filter(r => 
          r.stops.some(s => s.name === stop.name)
        );

        const walkTimeMins = Math.max(1, Math.round((distKm / 4.5) * 60)); // ~4.5 km/h walking speed

        return {
          ...stop,
          distKm: Number(distKm.toFixed(2)),
          walkTimeMins,
          passingRoutes
        };
      })
      .filter((stop) => stop.distKm <= radiusKm)
      .sort((a, b) => a.distKm - b.distKm);
  }, [routes, userLocation, radiusKm]);

  return (
    <div className="nearby-stops-container">
      <div className="nearby-header">
        <div>
          <h2><Compass size={24} className="header-icon" /> Find Nearby Bus & Metro Stops</h2>
          <p className="header-sub">
            Locate nearest transport hubs based on your real-time GPS coordinates.
          </p>
        </div>

        <div className="location-control-bar">
          <button 
            className="gps-btn"
            onClick={fetchCurrentLocation}
            disabled={geoStatus === "locating"}
          >
            <Navigation size={16} /> 
            {geoStatus === "locating" ? "Locating..." : "Use My GPS Location"}
          </button>
        </div>
      </div>

      {/* Preset Landmarks Quick Selector */}
      <div className="presets-strip">
        <span className="preset-label">Quick Location Presets:</span>
        <div className="preset-buttons">
          {DELHI_LANDMARK_PRESETS.map((preset, idx) => (
            <button
              key={idx}
              className={`preset-btn ${userLocation.locationName === preset.name ? "active" : ""}`}
              onClick={() => {
                setUserLocation({
                  lat: preset.lat,
                  lng: preset.lng,
                  locationName: preset.name
                });
                setGeoStatus("success");
              }}
            >
              <MapPin size={12} /> {preset.name}
            </button>
          ))}
        </div>
      </div>

      {geoStatus === "error" && (
        <div className="geo-alert">
          <AlertCircle size={18} />
          <span>Could not fetch exact device GPS position. Showing stops relative to default location preset.</span>
        </div>
      )}

      {/* Results Header */}
      <div className="nearby-results-header">
        <h3>
          Nearest Stops ({nearbyStopsWithRoutes.length} found within {radiusKm} km)
        </h3>
        <div className="radius-filter">
          <label>Filter Radius:</label>
          <select value={radiusKm} onChange={(e) => setRadiusKm(Number(e.target.value))}>
            <option value={2}>Within 2 km</option>
            <option value={5}>Within 5 km</option>
            <option value={10}>Within 10 km</option>
          </select>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="nearby-grid">
        {nearbyStopsWithRoutes.length === 0 ? (
          <div className="no-stops-box">
            <MapPin size={32} />
            <h4>No transport stops found within {radiusKm} km</h4>
            <p>Try increasing the search radius filter above.</p>
          </div>
        ) : (
          nearbyStopsWithRoutes.map((stop, idx) => (
            <div key={idx} className="nearby-stop-card">
              <div className="stop-card-top">
                <div className="stop-title-wrap">
                  <div className="stop-pin-icon">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4>{stop.name}</h4>
                    <span className="stop-dist-tag">{stop.distKm} km away</span>
                  </div>
                </div>

                <div className="walk-badge">
                  <span>~{stop.walkTimeMins} mins walk</span>
                </div>
              </div>

              <div className="passing-routes-section">
                <span className="routes-label">Available Transit Lines:</span>
                <div className="route-tags-list">
                  {stop.passingRoutes.map(r => (
                    <span key={r.id} className="passing-route-pill" style={{ backgroundColor: r.color }}>
                      {r.mode === "metro" ? <Train size={12} /> : <Bus size={12} />}
                      {r.routeName}
                    </span>
                  ))}
                </div>
              </div>

              <div className="stop-card-actions">
                {onSelectStopForPlanner && (
                  <button 
                    className="plan-from-btn"
                    onClick={() => onSelectStopForPlanner(stop.name)}
                  >
                    Plan Journey From Here <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
