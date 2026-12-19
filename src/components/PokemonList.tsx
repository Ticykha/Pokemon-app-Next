import PokemonCard from "./PokemonCard";

type PokemonItem = {
  name: string;
  url: string;
};

type PokemonListProps = {
  search: string;
};

export default async function PokemonList({ search }: PokemonListProps) {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
  const data = await response.json();

  const filtered = data.results.filter((pokemon: PokemonItem) =>
    pokemon.name.includes(search.toLowerCase())
  );

  if (filtered.length === 0) {
    return <p className="pokedex-loading">No Pokémon found for "{search}"</p>;
  }

  return (
    <div className="pokemon-grid">
      {filtered.map((pokemon: PokemonItem) => (
        <PokemonCard key={pokemon.name} url={pokemon.url} />
      ))}
    </div>
  );
}