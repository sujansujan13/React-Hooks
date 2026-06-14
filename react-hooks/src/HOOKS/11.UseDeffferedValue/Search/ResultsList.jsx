import React, { memo } from "react";

// Memoized to prevent unnecessary heavy renders
const ResultsList = memo(({ query }) => {
  // Simulating a large dataset of 100+ destinations
  const destinations = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    name: `Destination ${query} #${i + 1}`,
    image: `https://picsum.photos/seed/${i}/100/60`,
  }));

  if (!query) return null;

  return (
    <ul className="mt-4 space-y-3 max-h-96 overflow-y-auto p-2">
      {destinations.map((item) => (
        <li
          key={item.id}
          className="flex items-center gap-4 p-2 bg-white rounded-lg shadow-sm border border-gray-100 hover:bg-blue-50 transition-colors"
        >
          <img
            src={item.image}
            alt="trek"
            className="w-16 h-10 rounded object-cover"
          />
          <span className="font-medium text-gray-800">{item.name}</span>
        </li>
      ))}
    </ul>
  );
});

export default ResultsList;
