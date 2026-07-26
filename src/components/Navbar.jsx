import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { AuthModal } from "./Auth/AuthModal";
import { Map, Navigation, Route, LogIn, LogOut, User, Sparkles, Radio, Compass, Ticket } from "lucide-react";

export const Navbar = ({ activeTab, setActiveTab }) => {
  const { currentUser, userProfile, logout } = useAuth();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  const openLogin = () => {
    setAuthMode("login");
    setIsAuthOpen(true);
  };

  const openSignup = () => {
    setAuthMode("signup");
    setIsAuthOpen(true);
  };

  return (
    <>
      <header className="main-navbar">
        <div className="nav-brand" onClick={() => setActiveTab("dashboard")}>
          <div className="brand-logo">
            <span className="logo-emoji">🚍</span>
            <span className="logo-pulse"></span>
          </div>
          <div className="brand-text">
            <h1>ONE DELHI</h1>
            <span className="brand-tagline">Integrated Transit Portal</span>
          </div>
        </div>

        <nav className="nav-links">
          <button 
            className={`nav-btn ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            <Sparkles size={16} /> Dashboard
          </button>
          <button 
            className={`nav-btn ${activeTab === "routes" ? "active" : ""}`}
            onClick={() => setActiveTab("routes")}
          >
            <Route size={16} /> Routes
          </button>
          <button 
            className={`nav-btn ${activeTab === "planner" ? "active" : ""}`}
            onClick={() => setActiveTab("planner")}
          >
            <Navigation size={16} /> Planner
          </button>
          <button 
            className={`nav-btn ${activeTab === "tracking" ? "active" : ""}`}
            onClick={() => setActiveTab("tracking")}
          >
            <Radio size={16} /> Live Tracking
          </button>
          <button 
            className={`nav-btn ${activeTab === "nearby" ? "active" : ""}`}
            onClick={() => setActiveTab("nearby")}
          >
            <Compass size={16} /> Nearby Stops
          </button>
          <button 
            className={`nav-btn ${activeTab === "tickets" ? "active" : ""}`}
            onClick={() => setActiveTab("tickets")}
          >
            <Ticket size={16} /> My Tickets
          </button>
          <button 
            className={`nav-btn ${activeTab === "map" ? "active" : ""}`}
            onClick={() => setActiveTab("map")}
          >
            <Map size={16} /> Map
          </button>
        </nav>

        <div className="nav-user-section">
          {currentUser ? (
            <div className="user-profile-badge">
              <div className="avatar-circle">
                <User size={16} />
              </div>
              <div className="user-info-text">
                <span className="user-name">{userProfile?.name || currentUser.email}</span>
                <span className="user-status-dot"></span>
              </div>
              <button className="logout-btn" onClick={logout} title="Log out">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="auth-btn-group">
              <button className="nav-login-btn" onClick={openLogin}>
                <LogIn size={16} /> Log In
              </button>
              <button className="nav-signup-btn" onClick={openSignup}>
                Sign Up
              </button>
            </div>
          )}
        </div>
      </header>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        initialMode={authMode} 
      />
    </>
  );
};
