import React from "react";

const HeavyMapView = () => {
  // Simulate a heavy render by creating 5000 items
  const items = Array.from({ length: 5000 }, (_, i) => i);

  return (
    <div className="p-6 bg-slate-800 rounded-xl mt-4">
      <h2 className="text-white text-xl mb-4">Interactive Map of Nepal</h2>
      <div className="grid grid-cols-50 gap-1">
        {items.map((item) => (
          <div
            key={item}
            className="w-2 h-2 bg-blue-500 rounded-full opacity-20"
          />
        ))}
      </div>
      <p className="text-blue-300 mt-4 text-sm italic">
        (Simulated: 5,000 data points rendered)
      </p>
    </div>
  );
};

export default HeavyMapView;
