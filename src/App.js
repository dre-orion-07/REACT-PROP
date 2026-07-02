import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import PlayersList from "./PlayersList";
import "./App.css";

function App() {
  return (
    <div className="app-wrapper">
      {/* ── Hero Header ── */}
      <header className="app-header">
        <div className="header-glow" />
        <div className="header-content">
          <div className="trophy-icon">⚽</div>
          <h1 className="app-title">FIFA Player Cards</h1>
          <p className="app-subtitle">
            Elite footballers · Season 2024/25
          </p>
          <div className="header-divider" />
        </div>
      </header>

      {/* ── Cards Grid ── */}
      <main>
        <PlayersList />
      </main>

      {/* ── Footer ── */}
      <footer className="app-footer">
        <p>Built with ⚛️ React &amp; React Bootstrap</p>
      </footer>
    </div>
  );
}

export default App;
