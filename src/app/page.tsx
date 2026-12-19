import { Suspense } from "react";
import PokemonList from "@/components/PokemonList";
import PokemonCardSkeleton from "@/components/PokemonCardSkeleton";
import SearchBar from "@/components/SearchBar";

type HomeProps = {
  searchParams: Promise<{ search?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const search = params.search ?? "";

  return (
    <main className="pokedex-page">
      <header className="pokedex-header">
        <p className="pokedex-eyebrow">Here are the Pokémons</p>
        <h1>Pokédex</h1>
      </header>
      <SearchBar search={search} />
      <Suspense
        key={search}
        fallback={
          <div className="pokemon-grid">
            <PokemonCardSkeleton />
            <PokemonCardSkeleton />
            <PokemonCardSkeleton />
            <PokemonCardSkeleton />
            <PokemonCardSkeleton />
            <PokemonCardSkeleton />
            <PokemonCardSkeleton />
            <PokemonCardSkeleton />
          </div>
        }
      >
        <PokemonList search={search} />
      </Suspense>
    </main>
  );
}