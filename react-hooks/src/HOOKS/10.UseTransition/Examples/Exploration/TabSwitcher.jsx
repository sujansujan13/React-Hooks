import { useState, useTransition } from "react";
import ListView from "./ListView";
import HeavyMapView from "./HeavyMapView";

const TabSwitcher = () => {
  const [tab, setTab] = useState("list"); // 'list' or 'map'
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (newTab) => {
    // 1. URGENT: The button click should be felt immediately
    // (React handles the state change differently inside startTransition)
    startTransition(() => {
      // 2. TRANSITION: This update is marked as low priority
      setTab(newTab);
    });
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="flex gap-4 border-b border-gray-200 pb-2">
        <button
          onClick={() => handleTabChange("list")}
          className={`px-4 py-2 rounded-t-lg transition-colors ${
            tab === "list" ? "bg-blue-600 text-white" : "bg-gray-100"
          }`}
        >
          Destinations List
        </button>

        <button
          onClick={() => handleTabChange("map")}
          className={`px-4 py-2 rounded-t-lg transition-all ${
            tab === "map" ? "bg-blue-600 text-white" : "bg-gray-100"
          } ${isPending ? "animate-pulse" : ""}`}
        >
          {isPending ? "Loading Map..." : "Interactive Map"}
        </button>
      </div>

      {/* 3. VISUAL FEEDBACK: isPending is true while the HeavyMap is calculating */}
      <div
        className={
          isPending ? "opacity-40 grayscale pointer-events-none" : "opacity-100"
        }
      >
        {tab === "list" ? <ListView /> : <HeavyMapView />}
      </div>
    </div>
  );
};

export default TabSwitcher;
