function SearchBar({ city, setCity, searchWeather }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      searchWeather();
    }
  };

  return (
    <div className="search-Box">
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button onClick={searchWeather}>Search</button>
    </div>
  );
}

export default SearchBar;