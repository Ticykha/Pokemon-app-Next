"use client";

type Pokemon = {
  name: string;
  url: string;
};

type PokemonResponse = {
  results: Pokemon[];
};

async function getPokemons(): Promise<Pokemon[]> {
  const url = "https://pokeapi.co/api/v2/pokemon/";
  const res =await fetch(url);
  return await res.json
}
export default function Home() {
  const pokemons = [];
  return <div>
    <h1>Pokemons</h1>
    <ul>
      {pokemons.map(pokemon => <li key={pokemon.name}>pokemon</li>)}
    </ul>
  </div>
};

