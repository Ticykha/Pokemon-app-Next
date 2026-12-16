import { Suspense } from "react";
import PokemonList from "@/components/PokemonList";

export default function Home() {
  return (
    <main className="pokedex-page">
      <header className="pokedex-header">
        <p className="pokedex-eyebrow">Explore the Pokémon</p>
        <h1>Pokédex</h1>
      </header>
      <Suspense fallback={<p className="pokedex-loading">Loading Pokémon...</p>}>
        <PokemonList />
      </Suspense>
    </main>
  );
}