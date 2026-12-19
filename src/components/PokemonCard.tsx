import LikeButton from "./LikeButton";

type PokemonCardProps = {
  url: string;
};

export default async function PokemonCard({ url }: PokemonCardProps) {
 const response = await fetch(url, { cache: "force-cache" });
  const pokemon = await response.json();

  const image = pokemon.sprites.other["official-artwork"].front_default;

  return (
    <article className="pokemon-card">
      <p className="pokemon-number">#{String(pokemon.id).padStart(3, "0")}</p>
      <LikeButton />
      <div className="pokemon-art">
        <img src={image} alt={pokemon.name} />
      </div>
      <h2>{pokemon.name}</h2>
    </article>
  );
}