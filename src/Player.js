import React from "react";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";

// ──────────────────────────────────────────────
// Default props – shown when no value is passed
// ──────────────────────────────────────────────
const defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  position: "N/A",
  rating: 75,
  image: "https://via.placeholder.com/300x300?text=No+Image",
};

// Position badge colour mapping
const positionColors = {
  ST: "#e74c3c",
  CF: "#e74c3c",
  LW: "#27ae60",
  RW: "#27ae60",
  CAM: "#f39c12",
  CM: "#f39c12",
  CDM: "#2980b9",
  CB: "#8e44ad",
  LB: "#16a085",
  RB: "#16a085",
  GK: "#d35400",
};

// Rating colour helper
const ratingColor = (r) => {
  if (r >= 90) return "#f1c40f";
  if (r >= 85) return "#2ecc71";
  if (r >= 80) return "#3498db";
  return "#95a5a6";
};

function Player({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  position,
  rating,
  image,
}) {
  const posColor = positionColors[position] || "#7f8c8d";

  // ── Inline styles ──────────────────────────
  const cardStyle = {
    width: "260px",
    background: "linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    border: "none",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,215,0,0.15)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
    fontFamily: "'Rajdhani', 'Segoe UI', sans-serif",
    color: "#fff",
  };

  const headerBannerStyle = {
    background: `linear-gradient(135deg, ${posColor}cc, ${posColor}55)`,
    padding: "12px 16px 0",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  };

  const ratingBubbleStyle = {
    background: "rgba(0,0,0,0.5)",
    border: `2px solid ${ratingColor(rating)}`,
    borderRadius: "50%",
    width: "52px",
    height: "52px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: 1,
  };

  const imageWrapperStyle = {
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    overflow: "hidden",
    border: `3px solid ${posColor}`,
    boxShadow: `0 0 20px ${posColor}88`,
    margin: "0 auto",
    marginTop: "-20px",
    background: "#0f3460",
  };

  const playerImageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "top",
  };

  const statRowStyle = {
    display: "flex",
    justifyContent: "space-around",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "10px",
    padding: "8px 4px",
    marginTop: "12px",
  };

  const statBoxStyle = {
    textAlign: "center",
    flex: 1,
  };

  const dividerStyle = {
    width: "1px",
    background: "rgba(255,255,255,0.15)",
    margin: "0 4px",
  };

  return (
    <Card
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-10px) scale(1.02)";
        e.currentTarget.style.boxShadow = `0 30px 80px rgba(0,0,0,0.6), 0 0 0 2px ${posColor}88`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow =
          "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,215,0,0.15)";
      }}
    >
      {/* ── Header banner ── */}
      <div style={headerBannerStyle}>
        {/* Rating bubble */}
        <div style={ratingBubbleStyle}>
          <span style={{ fontSize: "18px", fontWeight: 800, color: ratingColor(rating) }}>
            {rating}
          </span>
          <span style={{ fontSize: "9px", color: "#aaa", letterSpacing: "0.5px" }}>OVR</span>
        </div>

        {/* Position + Jersey */}
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              background: posColor,
              borderRadius: "6px",
              padding: "2px 10px",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "1px",
              marginBottom: "4px",
              display: "inline-block",
            }}
          >
            {position}
          </div>
          <div style={{ fontSize: "11px", color: "#ccc" }}>
            #{jerseyNumber}
          </div>
        </div>
      </div>

      {/* ── Player photo ── */}
      <div style={{ textAlign: "center", padding: "16px 16px 0" }}>
        <div style={imageWrapperStyle}>
          <img
            src={image}
            alt={name}
            style={playerImageStyle}
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/300x300?text=" +
                encodeURIComponent(name.charAt(0));
            }}
          />
        </div>
      </div>

      {/* ── Card body ── */}
      <Card.Body style={{ padding: "12px 16px 16px", textAlign: "center" }}>
        {/* Name */}
        <h5
          style={{
            fontSize: "18px",
            fontWeight: 800,
            letterSpacing: "0.5px",
            marginBottom: "2px",
            color: "#fff",
            textShadow: "0 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          {name}
        </h5>

        {/* Team */}
        <p
          style={{
            fontSize: "12px",
            color: posColor,
            fontWeight: 600,
            letterSpacing: "1px",
            textTransform: "uppercase",
            marginBottom: "8px",
          }}
        >
          {team}
        </p>

        {/* Nationality badge */}
        <Badge
          style={{
            background: "rgba(255,255,255,0.1)",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: "20px",
            padding: "4px 12px",
            fontSize: "11px",
            fontWeight: 500,
            letterSpacing: "0.5px",
          }}
        >
          🌍 {nationality}
        </Badge>

        {/* Stats row */}
        <div style={statRowStyle}>
          <div style={statBoxStyle}>
            <div style={{ fontSize: "16px", fontWeight: 800, color: "#f1c40f" }}>
              {jerseyNumber}
            </div>
            <div style={{ fontSize: "9px", color: "#aaa", letterSpacing: "0.5px", textTransform: "uppercase" }}>
              Jersey
            </div>
          </div>
          <div style={dividerStyle} />
          <div style={statBoxStyle}>
            <div style={{ fontSize: "16px", fontWeight: 800, color: "#3498db" }}>
              {age}
            </div>
            <div style={{ fontSize: "9px", color: "#aaa", letterSpacing: "0.5px", textTransform: "uppercase" }}>
              Age
            </div>
          </div>
          <div style={dividerStyle} />
          <div style={statBoxStyle}>
            <div style={{ fontSize: "16px", fontWeight: 800, color: ratingColor(rating) }}>
              {rating}
            </div>
            <div style={{ fontSize: "9px", color: "#aaa", letterSpacing: "0.5px", textTransform: "uppercase" }}>
              Rating
            </div>
          </div>
        </div>
      </Card.Body>

      {/* ── Footer glow bar ── */}
      <div
        style={{
          height: "4px",
          background: `linear-gradient(90deg, transparent, ${posColor}, transparent)`,
        }}
      />
    </Card>
  );
}

// Default props
Player.defaultProps = defaultProps;

export default Player;
