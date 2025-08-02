
import React from "react";
import PokemonCard from "./PokemonCard";
import pokemons from "./pokemons";

function PokeGallery() {
  return (
    <div>
      <h1>🌟 Galerie Pokémon</h1>
      <div className="gallery">
        {pokemons.map((pokemon, index) => (
          <PokemonCard
            key={index}
            name={pokemon.name}
            types={pokemon.types}
            image={pokemon.image}
          />
        ))}
      </div>
    </div>
  );
}

export default PokeGallery;
