import { Suspense } from "react";
import PokemonCard from "./PokemonCard";
import PokemonCardSkeleton from "./PokemonCardSkeleton";

type PokemonItem = {
  name: string;
  url: string;
};

type PokemonListProps = {
  search: string;
};

export default async function PokemonList({ search }: PokemonListProps) {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151", {
    cache: "force-cache",
  });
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
        <Suspense key={pokemon.name} fallback={<PokemonCardSkeleton />}>
          <PokemonCard url={pokemon.url} />
        </Suspense>
      ))}
    </div>
  );
}