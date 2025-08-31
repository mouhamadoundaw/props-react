import React from "react";
import Player from "./Player";       // on importe Player.js
import players from "./players";     // on importe les données

function PlayersList() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {players.map((player) => (
        <Player
          key={player.id}
          name={player.name}
          age={player.age}
          team={player.team}
          nationality={player.nationality}
          number={player.number}
          image={player.image}
        />
      ))}
    </div>
  );
}

export default PlayersList;
