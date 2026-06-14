import React, { useDeferredValue, useState } from "react";

const UseDeferredValueExample = () => {
  const [query, setQuery] = useState("");

  const items = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);

  // 1. Create the deferred version of the query
  const deferredQuery = useDeferredValue(query);

  // 2. Filter right here in the component body!
  // This runs every time the component re-renders.
  const filteredItems = !deferredQuery.trim()
    ? []
    : items.filter((item) =>
        item.toLowerCase().includes(deferredQuery.toLowerCase()),
      );

  const handleInputChange = (e) => {
    // 3. ONLY update the state here.
    // Do NOT try to filter inside this function.
    setQuery(e.target.value);
  };

  return (
    <div className=" p-10 bg-olive-800 flex flex-col items-center justify-center space-y-2 ">
      <h1 className="font-serif text-2xl font-semibold text-white tracking-wide">
        UseDeferredValue Hook
      </h1>
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        placeholder="Search 10,000 items..."
        className="border-2 border-white outline-none p-2 rounded text-white placeholder:text-white"
      />

      <ul>
        {filteredItems.map((item, index) => (
          <li
            className="text-white tracking-wide font-mono text-lg"
            key={index}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UseDeferredValueExample;
