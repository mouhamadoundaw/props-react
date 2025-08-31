import React from "react";

function Player({ name, age, team, nationality, number, image }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "10px",
      margin: "10px",
      width: "200px",
      textAlign: "center"
    }}>
      <img src={image} alt={name} style={{ width: "100%", borderRadius: "8px" }} />
      <h3>{name}</h3>
      <p>Âge : {age}</p>
      <p>Équipe : {team}</p>
      <p>Nationalité : {nationality}</p>
      <p>Numéro : {number}</p>
    </div>
  );
  const cardStyle = {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "15px",
    margin: "10px",
    width: "220px",
    textAlign: "center",
    boxShadow: "2px 2px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
  };

  const imgStyle = {
    width: "100%",
    borderRadius: "10px",
    marginBottom: "10px",
  };

  const nameStyle = {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "5px",
  };

  const infoStyle = {
    margin: "2px 0",
    fontSize: "14px",
  };

  return (
    <div style={cardStyle}>
      <img src={image} alt={name} style={imgStyle} />
      <h3 style={nameStyle}>{name}</h3>
      <p style={infoStyle}>Âge : {age}</p>
      <p style={infoStyle}>Équipe : {team}</p>
      <p style={infoStyle}>Nationalité : {nationality}</p>
      <p style={infoStyle}>Numéro : {number}</p>
    </div>
  );
}

export default Player;
