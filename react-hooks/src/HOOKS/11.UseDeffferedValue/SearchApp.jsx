import SearchAutocomplete from "./Search/SearchAutocomplete";

function SearchApp() {
  return (
    <div className="min-h-full  bg-olive-800 flex flex-col items-center">
      <header className="w-full bg-blue-600 p-3 text-white text-center shadow-md">
        <h1 className="text-xl font-bold">NepalExplore</h1>
      </header>
      <SearchAutocomplete />
    </div>
  );
}

export default SearchApp;
