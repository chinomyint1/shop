import styles from "./Searchbar.module.css";

function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      className={styles.input}
      placeholder="Søg efter produkter..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;