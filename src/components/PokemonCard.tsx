import LikeButton from "./LikeButton";

type PokemonCardProps = {
  url: string;
};

export default async function PokemonCard({ url }: PokemonCardProps) {
  const response = await fetch(url);
  const pokemon = await response.json();

  const image = pokemon.sprites.other["official-artwork"].front_default;

  return (
    <div className="relative border border-gray-300 rounded-xl p-4 text-center">
      <p className="absolute top-3 left-4 text-gray-500 text-sm">#{pokemon.id}</p>
      <LikeButton />
      <img src={image} alt={pokemon.name} className="h-40 mx-auto mt-4" />
      <h2 className="text-lg font-bold capitalize mt-4">{pokemon.name}</h2>
    </div>
  );
}