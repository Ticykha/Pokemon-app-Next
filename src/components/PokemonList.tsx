import PokemonCard from "./PokemonCard";

type PokemonItem = {
  name: string;
  url: string;
};

export default async function PokemonList() {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
  const data = await response.json();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
      {data.results.map((pokemon: PokemonItem) => (
        <PokemonCard key={pokemon.name} url={pokemon.url} />
      ))}
    </div>
  );
}