// src/hooks/usePrevious.jsx
import React, { useRef, useEffect, useState } from "react";

// ============================================
// CUSTOM HOOK: Tracks and returns the previous value of any variable
// ============================================
const usePrevious = (value) => {
  // LINE: Creates a ref to store the previous value
  // Ref persists across renders without causing re-renders
  const ref = useRef();

  // LINE: useEffect runs AFTER every render
  // This stores the CURRENT value into the ref
  // BUT it happens after the component has already rendered with the old value
  useEffect(() => {
    ref.current = value; // Store current value for NEXT render to use
  }, [value]); // Only runs when 'value' changes

  // LINE: Returns the OLD value (what was stored before this render)
  // On first render, this is undefined
  // On subsequent renders, it's whatever 'value' was last time
  return ref.current;
};

// ============================================
// MAIN COMPONENT: Demonstrates tracking previous value
// ============================================
const PreviousValueTracker = () => {
  // LINE: Creates state variable 'count' starting at 0
  const [count, setCount] = useState(0);

  // LINE: Calls custom hook to track previous count value
  // previousCount will always be what 'count' WAS before current render
  const previousCount = usePrevious(count);

  return (
    <>
      <div className="bg-cyan-950 p-10">
        <div className="max-w-md mx-auto  p-6 bg-white rounded-lg shadow-md ">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Previous Value Tracker
          </h2>

          <div className="space-y-4">
            {/* LINE: Displays the CURRENT count */}
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-600 font-semibold">
                CURRENT VALUE
              </p>
              <p className="text-3xl font-bold text-blue-700">{count}</p>
            </div>

            {/* LINE: Displays the PREVIOUS count (what it was before) */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 font-semibold">
                PREVIOUS VALUE
              </p>
              <p className="text-3xl font-bold text-gray-700">
                {previousCount !== undefined ? previousCount : "—"}
              </p>
              {/* LINE: Shows '—' on first render since no previous value exists */}
            </div>

            {/* LINE: Button to increment count */}
            <button
              onClick={() => setCount(count + 1)} // LINE: Updates state, triggers re-render
              className="w-full px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 active:scale-95 transition-all duration-200"
            >
              Increment
            </button>
          </div>

          {/* LINE: Explanation of what's happening */}
          <div className="mt-6 p-3 bg-yellow-50 border-l-4 border-yellow-400 text-sm text-yellow-800">
            <p className="font-semibold">How it works:</p>
            <p>
              Each click increments the counter. The "Previous Value" shows what
              the count was BEFORE the current render.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default PreviousValueTracker;
