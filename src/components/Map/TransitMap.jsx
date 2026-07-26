import React, { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import L from "leaflet";

// Custom Icon Creators using SVG HTML DivIcons for rich aesthetics
const createCustomMarkerIcon = (type, isHighlighted = false, color = "#2563EB") => {
  let iconHtml = "";
  
  if (type === "origin") {
    iconHtml = `<div class="custom-map-pin origin-pin">
      <div class="pin-head" style="background-color: #10B981;">A</div>
      <div class="pin-pulse" style="border-color: #10B981;"></div>
    </div>`;
  } else if (type === "destination") {
    iconHtml = `<div class="custom-map-pin destination-pin">
      <div class="pin-head" style="background-color: #EF4444;">B</div>
      <div class="pin-pulse" style="border-color: #EF4444;"></div>
    </div>`;
  } else if (type === "metro") {
    iconHtml = `<div class="custom-map-pin metro-pin ${isHighlighted ? 'highlighted' : ''}">
      <div class="pin-head" style="background-color: ${color};">M</div>
    </div>`;
  } else {
    iconHtml = `<div class="custom-map-pin bus-pin ${isHighlighted ? 'highlighted' : ''}">
      <div class="pin-head" style="background-color: ${color};">🚌</div>
    </div>`;
  }

  return L.divIcon({
    html: iconHtml,
    className: "leaflet-custom-marker",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16]
  });
};

// Component to dynamically auto-center and zoom map to fit route coordinates
const MapBoundsAdjuster = ({ coordinates }) => {
  const map = useMap();

  useEffect(() => {
    if (coordinates && coordinates.length > 0) {
      const bounds = L.latLngBounds(coordinates);
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
      }
    }
  }, [coordinates, map]);

  return null;
};

export const TransitMap = ({ 
  routes = [], 
  selectedRoute = null, 
  highlightedStops = null, // { origin: stopObj, destination: stopObj }
  onStopSelect = null,
  height = "500px" 
}) => {
  // Default Delhi Center: Rajiv Chowk / Connaught Place
  const defaultCenter = [28.6328, 77.2197];
  const defaultZoom = 11;

  // Determine active routes to render
  const activeRoutes = selectedRoute ? [selectedRoute] : routes;

  // Gather all polyline coordinates for bounds fitting
  const allCoordinates = [];
  activeRoutes.forEach(route => {
    route.stops?.forEach(stop => {
      if (stop.lat && stop.lng) {
        allCoordinates.push([stop.lat, stop.lng]);
      }
    });
  });

  return (
    <div className="map-wrapper" style={{ height, width: "100%", borderRadius: "16px", overflow: "hidden" }}>
      <MapContainer 
        center={defaultCenter} 
        zoom={defaultZoom} 
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {/* Auto fit bounds when routes/stops change */}
        <MapBoundsAdjuster coordinates={allCoordinates} />

        {/* Render Route Polylines */}
        {activeRoutes.map((route) => {
          const positions = route.stops?.map(s => [s.lat, s.lng]) || [];
          const isSelected = selectedRoute?.id === route.id;
          
          return (
            <Polyline
              key={route.id}
              positions={positions}
              pathOptions={{
                color: route.color || (route.mode === "metro" ? "#8B5CF6" : "#10B981"),
                weight: isSelected ? 6 : 4,
                opacity: isSelected ? 0.9 : 0.7,
                dashArray: route.mode === "bus" ? "8, 8" : null
              }}
            />
          );
        })}

        {/* Render Stop Markers */}
        {activeRoutes.map((route) => 
          route.stops?.map((stop, idx) => {
            const isOrigin = highlightedStops?.origin?.name === stop.name;
            const isDestination = highlightedStops?.destination?.name === stop.name;

            let markerType = route.mode === "metro" ? "metro" : "bus";
            if (isOrigin) markerType = "origin";
            if (isDestination) markerType = "destination";

            const customIcon = createCustomMarkerIcon(
              markerType, 
              isOrigin || isDestination, 
              route.color
            );

            return (
              <Marker
                key={`${route.id}-${stop.name}-${idx}`}
                position={[stop.lat, stop.lng]}
                icon={customIcon}
                eventHandlers={{
                  click: () => onStopSelect && onStopSelect(stop, route)
                }}
              >
                <Popup>
                  <div className="map-popup-content">
                    <div className="popup-badge" style={{ backgroundColor: route.color || "#3B82F6" }}>
                      {route.mode.toUpperCase()}
                    </div>
                    <h4>{stop.name}</h4>
                    <p className="popup-route-name">{route.routeName}</p>
                    <div className="popup-meta">
                      <span>Stop #{idx + 1} of {route.stops.length}</span>
                      <span>Fare: ₹{route.fare}</span>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })
        )}
      </MapContainer>
    </div>
  );
};
