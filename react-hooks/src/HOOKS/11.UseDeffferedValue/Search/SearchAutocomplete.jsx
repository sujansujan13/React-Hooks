import { useState, useDeferredValue } from "react";
import SearchInput from "./SearchInput";
import ResultsList from "./ResultsList";

const SearchAutocomplete = () => {
  const [query, setQuery] = useState("");

  // This value stays "behind" the actual query during heavy renders
  const deferredQuery = useDeferredValue(query);

  // Check if the UI is currently lagging/working
  const isStale = query !== deferredQuery;

  return (
    <div className="max-w-md mx-auto  p-4">
      <div className="relative">
        <SearchInput value={query} onChange={setQuery} />

        {/* Visual feedback for the user */}
        {isStale && (
          <div className="absolute right-4 top-5">
            <div className="animate-spin h-5 w-5 border-2 text-white border-white outline-none border-t-transparent rounded-full"></div>
          </div>
        )}
      </div>

      <div
        className={`transition-opacity duration-300 ${isStale ? "opacity-50" : "opacity-100"} space-y-2`}
      >
        <ResultsList query={deferredQuery} />
      </div>

      {!query && (
        <p className="text-center text-white mt-2  italic">
          Start typing to explore Nepal...
        </p>
      )}
    </div>
  );
};

export default SearchAutocomplete;
