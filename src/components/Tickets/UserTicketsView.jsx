import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { getUserTickets } from "../../services/ticketService";
import { Ticket, QrCode, Train, Bus, Calendar, IndianRupee, MapPin, CheckCircle2, ArrowRight } from "lucide-react";

export const UserTicketsView = ({ onNavigatePlanner }) => {
  const { currentUser, userProfile } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTickets = async () => {
      setLoading(true);
      const userId = currentUser?.uid || "guest_delhi_commuter";
      const userTickets = await getUserTickets(userId);
      setTickets(userTickets);
      setLoading(false);
    };

    fetchTickets();
  }, [currentUser]);

  return (
    <div className="tickets-view-container">
      <div className="tickets-header">
        <div>
          <h2><Ticket size={24} className="header-icon" /> My Transit Ticket Wallet</h2>
          <p className="tickets-sub">
            View active e-tickets and travel history for {userProfile?.name || "Delhi Commuter"}.
          </p>
        </div>

        <button className="book-new-btn" onClick={onNavigatePlanner}>
          + Book New Journey Ticket
        </button>
      </div>

      {loading ? (
        <div className="tickets-loading">Loading your ticket history...</div>
      ) : tickets.length === 0 ? (
        <div className="empty-wallet-card">
          <Ticket size={48} />
          <h3>No Active Tickets Found</h3>
          <p>You haven't booked any Delhi Metro or DTC Bus tickets yet.</p>
          <button className="book-now-btn" onClick={onNavigatePlanner}>
            Plan a Trip & Book Ticket
          </button>
        </div>
      ) : (
        <div className="tickets-grid">
          {tickets.map((tkt) => (
            <div key={tkt.ticketId} className="user-ticket-card">
              <div className="ticket-card-header">
                <div className="ticket-badge">
                  {tkt.mode === "metro" ? <Train size={14} /> : <Bus size={14} />}
                  {tkt.mode.toUpperCase()} E-TICKET
                </div>
                <span className="ticket-status-pill active">
                  <CheckCircle2 size={12} /> {tkt.status || "VALID"}
                </span>
              </div>

              <h4 className="ticket-route-name">{tkt.routeName}</h4>

              <div className="ticket-trip-points">
                <div className="point">
                  <MapPin size={14} className="origin-pin" />
                  <span>{tkt.fromStop}</span>
                </div>
                <ArrowRight size={14} className="arrow-icon" />
                <div className="point">
                  <MapPin size={14} className="dest-pin" />
                  <span>{tkt.toStop}</span>
                </div>
              </div>

              <div className="ticket-meta-footer">
                <div className="meta">
                  <Calendar size={14} />
                  <span>{new Date(tkt.timestamp).toLocaleDateString()}</span>
                </div>
                <div className="fare">
                  <IndianRupee size={16} />
                  <span>{tkt.fare}</span>
                </div>
              </div>

              <button 
                className="view-qr-btn"
                onClick={() => setSelectedTicket(tkt)}
              >
                <QrCode size={16} /> Show QR Code
              </button>
            </div>
          ))}
        </div>
      )}

      {/* QR Ticket Modal */}
      {selectedTicket && (
        <div className="ticket-modal-overlay">
          <div className="ticket-modal-content">
            <button className="close-ticket-btn" onClick={() => setSelectedTicket(null)}>✕</button>
            <div className="ticket-badge">OFFICIAL DELHI METRO / DTC E-TICKET</div>
            <h3>{selectedTicket.routeName}</h3>

            <div className="ticket-qr-box">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${selectedTicket.qrCodeData || selectedTicket.ticketId}`} 
                alt="Ticket QR Code" 
              />
              <p className="qr-subtext">Scan at Delhi Transport Automated Barrier Gates</p>
            </div>

            <div className="ticket-details-table">
              <div className="row">
                <span>Ticket ID:</span>
                <strong>{selectedTicket.ticketId}</strong>
              </div>
              <div className="row">
                <span>Passenger:</span>
                <strong>{userProfile?.name || "Delhi Commuter"}</strong>
              </div>
              <div className="row">
                <span>From Stop:</span>
                <strong>{selectedTicket.fromStop}</strong>
              </div>
              <div className="row">
                <span>To Stop:</span>
                <strong>{selectedTicket.toStop}</strong>
              </div>
              <div className="row">
                <span>Fare Paid:</span>
                <strong>₹{selectedTicket.fare}</strong>
              </div>
            </div>

            <button className="print-ticket-btn" onClick={() => window.print()}>
              <QrCode size={16} /> Print / Save E-Ticket
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
