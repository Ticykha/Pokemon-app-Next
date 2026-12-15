import { Suspense } from "react";
import PokemonList from "@/components/PokemonList";

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold text-center mb-8">Pokédex</h1>
      <Suspense fallback={<p className="text-center">Loading...</p>}>
        <PokemonList />
      </Suspense>
    </main>
  );
}