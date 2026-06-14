import React, { useState, useTransition } from "react";

const UseTransition = () => {
  const [query, setQuery] = useState("");
  const [filteredList, setFilteredList] = useState([]);
  const [isPending, startTransiton] = useTransition();

  // Fake array with 1000 slots (no values),Mapping function for each index
  const items = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);

  const handlefilter = (e) => {
    const value = e.target.value;
    setQuery(value);

    //-->.trim() removes all whitespace from both the start and end of the string
    if (!value.trim()) {
      setFilteredList([]);
      return;
    }

    startTransiton(() => {
      const filtered = items.filter((item) =>
        item.toLowerCase().includes(value.toLowerCase()),
      );
      setFilteredList(filtered);
    });
  };

  return (
    <>
     
      <div className="p-10 flex items-center justify-center bg-mauve-500">
        <div className="space-y-1">
          <h1 className="text-white text-xl font-serif font-semibold text-center ">
            UseTransition Hook
          </h1>
          <input
            type="text"
            onChange={handlefilter}
            value={query}
            placeholder="Search Items Here"
            className="p-3 border-2 border-white outline-none rounded-sm text-white text-xl placeholder:text-white  "
          />
          {isPending && (
            <p className="text-white font-sans tracking-wide text-xl font-semibold">
              Loading ...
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
      
    </>
  );
};

export default UseTransition;
