import PokemonCard from "./PokemonCard";

type PokemonItem = {
  name: string;
  url: string;
};

export default async function PokemonList() {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
  const data = await response.json();

  return (
    <div className="pokemon-grid">
      {data.results.map((pokemon: PokemonItem) => (
        <PokemonCard key={pokemon.name} url={pokemon.url} />
      ))}
    </div>
  );
}