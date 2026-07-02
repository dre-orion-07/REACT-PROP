import React from "react";
import Player from "./Player";
import players from "./players";

function PlayersList() {
  return (
    <div style={styles.wrapper}>
      <div style={styles.grid}>
        {players.map((player) => (
          <Player key={player.id} {...player} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    padding: "40px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "32px",
    justifyContent: "center",
    maxWidth: "1200px",
  },
};

export default PlayersList;
