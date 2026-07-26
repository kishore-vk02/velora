import React, { useState, useMemo } from "react";
import { getAllUniqueStops } from "../../data/delhiRoutesData";
import { bookTicket } from "../../services/ticketService";
import { useAuth } from "../../context/AuthContext";
import { Search, MapPin, ArrowRight, Train, Bus, IndianRupee, Clock, CheckCircle2, Ticket, QrCode, AlertCircle, RefreshCw } from "lucide-react";

export const JourneyPlanner = ({ routes = [], onSelectPlannedJourney = null, initialFromStop = "", onTicketBooked = null }) => {
  const { currentUser, userProfile } = useAuth();
  const [fromStop, setFromStop] = useState(initialFromStop || "Rajiv Chowk (Connaught Place)");
  const [toStop, setToStop] = useState("AIIMS");
  const [matchingResults, setMatchingResults] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isBooking, setIsBooking] = useState(false);

  // Extract all unique stop names from routes dataset
  const allStops = useMemo(() => getAllUniqueStops(routes), [routes]);

  // Handle Search Execution
  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (!fromStop || !toStop || fromStop === toStop) {
      setMatchingResults([]);
      setHasSearched(true);
      return;
    }

    const results = [];

    routes.forEach((route) => {
      const stops = route.stops;
      const fromIndex = stops.findIndex(s => s.name === fromStop);
      const toIndex = stops.findIndex(s => s.name === toStop);

      if (fromIndex !== -1 && toIndex !== -1 && fromIndex !== toIndex) {
        const isForward = fromIndex < toIndex;
        const subStops = isForward 
          ? stops.slice(fromIndex, toIndex + 1)
          : stops.slice(toIndex, fromIndex + 1).reverse();
        
        const stopCount = subStops.length - 1;
        const estimatedMinutes = Math.max(5, stopCount * 3);

        results.push({
          route,
          fromStop: stops[fromIndex],
          toStop: stops[toIndex],
          subStops,
          stopCount,
          estimatedMinutes
        });
      }
    });

    setMatchingResults(results);
    setHasSearched(true);
  };

  const handleSwapStops = () => {
    const temp = fromStop;
    setFromStop(toStop);
    setToStop(temp);
  };

  // Mock Ticket Booking Generator with Firestore Storage
  const handleBookTicket = async (result) => {
    setIsBooking(true);
    try {
      const ticketRecord = await bookTicket({
        userId: currentUser?.uid || "guest_delhi_commuter",
        userName: userProfile?.name || "Delhi Commuter",
        routeId: result.route.id,
        routeName: result.route.routeName,
        mode: result.route.mode,
        fare: result.route.fare,
        fromStop: fromStop,
        toStop: toStop
      });

      setSelectedTicket(ticketRecord);
      if (onTicketBooked) onTicketBooked();
    } catch (err) {
      console.error("Booking error:", err);
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="journey-planner-container">
      <div className="planner-hero">
        <h2>Delhi Trip & Journey Planner</h2>
        <p>Find direct Metro and Bus connections across 100+ stations in the National Capital Territory.</p>

        {/* Search Card */}
        <form onSubmit={handleSearch} className="planner-search-card">
          <div className="inputs-grid">
            <div className="form-group">
              <label><MapPin size={16} className="origin-text-icon" /> From Origin Stop</label>
              <select 
                value={fromStop} 
                onChange={(e) => setFromStop(e.target.value)}
                className="planner-select"
              >
                <option value="">Select origin stop...</option>
                {allStops.map(stop => (
                  <option key={stop.name} value={stop.name}>
                    {stop.name}
                  </option>
                ))}
              </select>
            </div>

            <button type="button" className="swap-btn" onClick={handleSwapStops} title="Swap From and To">
              <RefreshCw size={18} />
            </button>

            <div className="form-group">
              <label><MapPin size={16} className="dest-text-icon" /> To Destination Stop</label>
              <select 
                value={toStop} 
                onChange={(e) => setToStop(e.target.value)}
                className="planner-select"
              >
                <option value="">Select destination stop...</option>
                {allStops.map(stop => (
                  <option key={stop.name} value={stop.name}>
                    {stop.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="planner-submit-btn">
            <Search size={18} /> Search Routes
          </button>
        </form>
      </div>

      {/* Results Section */}
      {hasSearched && (
        <div className="planner-results-section">
          <h3>
            Matching Transit Connections ({matchingResults ? matchingResults.length : 0})
          </h3>

          {!matchingResults || matchingResults.length === 0 ? (
            <div className="no-route-alert">
              <AlertCircle size={28} />
              <div>
                <h4>No direct single-line route found between these stops</h4>
                <p>Try selecting nearby major hubs like Rajiv Chowk, Kashmiri Gate, AIIMS, or Anand Vihar.</p>
              </div>
            </div>
          ) : (
            <div className="matching-routes-list">
              {matchingResults.map((item, idx) => (
                <div key={idx} className="result-card" style={{ borderLeftColor: item.route.color }}>
                  <div className="result-header">
                    <div className="result-route-title">
                      <span className="mode-badge" style={{ backgroundColor: item.route.color }}>
                        {item.route.mode === "metro" ? <Train size={14} /> : <Bus size={14} />}
                        {item.route.mode.toUpperCase()}
                      </span>
                      <h4>{item.route.routeName}</h4>
                    </div>

                    <div className="result-price-badge">
                      <IndianRupee size={16} />
                      <span>{item.route.fare}</span>
                    </div>
                  </div>

                  <div className="result-metrics">
                    <div className="metric">
                      <Clock size={16} />
                      <span>Est. Travel Time: <strong>~{item.estimatedMinutes} mins</strong></span>
                    </div>
                    <div className="metric">
                      <CheckCircle2 size={16} />
                      <span>Stops to Travel: <strong>{item.stopCount} intermediate stations</strong></span>
                    </div>
                  </div>

                  {/* Segment Stops Preview */}
                  <div className="sub-stops-preview">
                    <span className="segment-label">Route Segment:</span>
                    <div className="segment-pills">
                      {item.subStops.map((s, i) => (
                        <React.Fragment key={i}>
                          <span className={`segment-pill ${i === 0 ? "origin" : i === item.subStops.length - 1 ? "dest" : ""}`}>
                            {s.name}
                          </span>
                          {i < item.subStops.length - 1 && <ArrowRight size={12} className="pill-arrow" />}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Result Actions */}
                  <div className="result-actions">
                    {onSelectPlannedJourney && (
                      <button 
                        className="plot-map-btn"
                        onClick={() => onSelectPlannedJourney(item)}
                      >
                        <MapPin size={16} /> View Journey on Map
                      </button>
                    )}
                    <button 
                      className="book-ticket-btn"
                      onClick={() => handleBookTicket(item)}
                      disabled={isBooking}
                    >
                      <Ticket size={16} /> {isBooking ? "Booking..." : "Book E-Ticket & Get QR"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Ticket Modal */}
      {selectedTicket && (
        <div className="ticket-modal-overlay">
          <div className="ticket-modal-content">
            <button className="close-ticket-btn" onClick={() => setSelectedTicket(null)}>✕</button>
            <div className="ticket-badge">SUCCESSFULLY BOOKED & PERSISTED</div>
            <h3>{selectedTicket.routeName}</h3>
            
            <div className="ticket-qr-box">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${selectedTicket.qrCodeData}`} 
                alt="QR Code Ticket" 
              />
              <p className="qr-subtext">Scan at Delhi Metro / Bus Automated Barrier Gates</p>
            </div>

            <div className="ticket-details-table">
              <div className="row">
                <span>Ticket ID:</span>
                <strong>{selectedTicket.ticketId}</strong>
              </div>
              <div className="row">
                <span>From:</span>
                <strong>{selectedTicket.fromStop}</strong>
              </div>
              <div className="row">
                <span>To:</span>
                <strong>{selectedTicket.toStop}</strong>
              </div>
              <div className="row">
                <span>Fare Paid:</span>
                <strong>₹{selectedTicket.fare}</strong>
              </div>
              <div className="row">
                <span>Issued At:</span>
                <span>{new Date(selectedTicket.timestamp).toLocaleString()}</span>
              </div>
            </div>

            <button className="print-ticket-btn" onClick={() => window.print()}>
              <QrCode size={16} /> Save / Print QR Ticket
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
