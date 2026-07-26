import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { AuthModal } from "./Auth/AuthModal";
import { Map, Navigation, Route, LogIn, LogOut, User, Sparkles, Radio, Compass, Ticket, Shield, Cpu, Activity } from "lucide-react";

export const Navbar = ({ activeTab, setActiveTab }) => {
  const { currentUser, userProfile, logout } = useAuth();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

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
      {/* Top Cybernetic Status Ticker Bar */}
      <div className="top-status-ticker">
        <div className="ticker-left">
          <div className="live-badge">
            <span className="dot"></span> REALTIME GPS SYSTEM ACTIVE
          </div>
          <span>• DELHI METRO & DTC BUS TELEMETRY FEED</span>
        </div>
        <div className="ticker-right">
          <span><Activity size={12} style={{ display: 'inline', marginRight: '4px' }} /> LATENCY: 12ms</span>
          <span>IST TIME: {currentTime}</span>
        </div>
      </div>

      {/* Main Cyber Navbar */}
      <header className="cyber-navbar">
        <div className="brand-wrapper" onClick={() => setActiveTab("dashboard")}>
          <div className="brand-icon-box">
            <span>⚡</span>
          </div>
          <div>
            <h1 className="brand-title">ONE DELHI</h1>
            <span className="brand-subtitle">CYBERNETIC TRANSIT PORTAL</span>
          </div>
        </div>

        {/* Interconnected Module Navigation Tabs */}
        <nav className="nav-tabs-group">
          <button 
            className={`tab-link ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            <Sparkles size={16} /> Overview
          </button>
          <button 
            className={`tab-link ${activeTab === "routes" ? "active" : ""}`}
            onClick={() => setActiveTab("routes")}
          >
            <Route size={16} /> Routes
          </button>
          <button 
            className={`tab-link ${activeTab === "planner" ? "active" : ""}`}
            onClick={() => setActiveTab("planner")}
          >
            <Navigation size={16} /> Trip Planner
          </button>
          <button 
            className={`tab-link ${activeTab === "tracking" ? "active" : ""}`}
            onClick={() => setActiveTab("tracking")}
          >
            <Radio size={16} /> Live GPS
          </button>
          <button 
            className={`tab-link ${activeTab === "nearby" ? "active" : ""}`}
            onClick={() => setActiveTab("nearby")}
          >
            <Compass size={16} /> Nearby Radar
          </button>
          <button 
            className={`tab-link ${activeTab === "tickets" ? "active" : ""}`}
            onClick={() => setActiveTab("tickets")}
          >
            <Ticket size={16} /> E-Pass Wallet
          </button>
          <button 
            className={`tab-link ${activeTab === "map" ? "active" : ""}`}
            onClick={() => setActiveTab("map")}
          >
            <Map size={16} /> Transit Map
          </button>
        </nav>

        {/* User Account Controls */}
        <div className="user-section">
          {currentUser ? (
            <div className="user-account-badge">
              <div className="user-avatar">
                <User size={16} />
              </div>
              <div className="user-details">
                <span className="user-name-text">{userProfile?.name || currentUser.email}</span>
                <span className="user-role-text">VERIFIED COMMUTER</span>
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
                Create Pass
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
