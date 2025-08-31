import React from "react";
import players from "./components/players";

function App() {
  return (
    <div style={styles.container}>
      <h1>Nos Joueurs</h1>
      <div style={styles.grid}>
        {players.map((player) => (
          <div key={player.id} style={styles.card}>
            <img src={player.image} alt={player.name} style={styles.image} />
            <h2>{player.name}</h2>
            <p><strong>Équipe:</strong> {player.team}</p>
            <p><strong>Nationalité:</strong> {player.nationality}</p>
            <p><strong>Numéro:</strong> {player.number}</p>
            <p><strong>Âge:</strong> {player.age}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    padding: "20px"
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px"
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "16px",
    width: "220px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#fff"
  },
  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "12px"
  }
};

export default App;
