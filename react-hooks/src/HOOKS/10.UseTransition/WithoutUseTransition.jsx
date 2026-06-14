import React, { useState } from "react";

const WithoutTransition = () => {
  const [query, setQuery] = useState("");
  const [filteredList, setFilteredList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const items = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);

  const handleFilter = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setFilteredList([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    // setTimeout is a built-in JavaScript function that delays the execution of a piece of code by pushing it to run after the current task is finished.
    setTimeout(() => {
      const filtered = items.filter((item) =>
        item.toLowerCase().includes(value.toLowerCase()),
      );
      setFilteredList(filtered);
      setIsLoading(false);
    }, 0);
  };

  return (
    <div className="pt-7  flex items-center justify-center bg-mauve-500">
      <div className="space-y-1">
        <h1 className="text-white text-xl font-serif font-semibold text-center">
          Without UseTransition
        </h1>
        <input
          type="text"
          onChange={handleFilter}
          value={query}
          placeholder="Search Items Here"
          className="p-3 border-2 border-white outline-none rounded-sm text-white text-xl placeholder:text-white"
        />
        {isLoading && (
          <p className="text-white font-sans tracking-wide text-xl font-semibold">
            Loading...
          </p>
        )}
        <ul>
          {filteredList.map((item, index) => (
            <li
              className="text-white font-serif tracking-wide text-xl font-semibold leading-relaxed"
              key={index}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default WithoutTransition;
