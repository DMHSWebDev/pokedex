import { useState } from 'react';
import pokemonData from './data.json';
import PokemonCard from './PokemonCard';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  // Hint: Use pokemonData.data to access the actual array
  const pokemonList = pokemonData.data;

  return (
    <div className="app">
      <h1>Pro Pokedex</h1>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name..."
          className="search-bar"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="card-container">
        {pokemonList
          .filter((pokemon) =>
            pokemon.displayName.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .map((pokemon, keyVal) => (
            <PokemonCard key={keyVal} {...pokemon} />
          ))}
      </div>

    </div>
  );
}
export default App;


