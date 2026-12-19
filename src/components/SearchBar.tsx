import Link from "next/link";

type SearchBarProps = {
  search: string;
};

export default function SearchBar({ search }: SearchBarProps) {
  return (
    <form className="search-form">
      <input
        type="text"
        name="search"
        defaultValue={search}
        placeholder="Search a Pokémon (ex: pikachu)"
        className="search-input"
      />
      <button type="submit" className="search-button">
        Search
      </button>
      {search !== "" && (
        <Link href="/" className="search-clear">
          Clear
        </Link>
      )}
    </form>
  );
}