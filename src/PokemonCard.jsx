
import React from "react";
import "./PokemonCard.css"; 

function PokemonCard({ name, types, image }) {
  return (
    <div className="pokemon-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p><strong>Types:</strong> {types.join(", ")}</p>
    </div>
  );
}

export default PokemonCard;
