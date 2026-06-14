// src/components/Timer.jsx
import React, { useRef, useState } from "react";

const Timer = () => {
  // LINE: Creates state variable 'seconds' to track elapsed time (starts at 0)
  const [seconds, setSeconds] = useState(0);

  // LINE: Creates a ref to store the interval ID
  // This persists across renders without causing re-renders
  // Used to keep track of the running timer so we can stop it later
  const intervalRef = useRef(null);

  // ============================================
  // START TIMER FUNCTION
  // ============================================
  const startTimer = () => {
    // LINE: Checks if timer is already running
    // intervalRef.current will have a value if timer is active
    // If timer IS running, exit function early (prevent multiple intervals)
    if (intervalRef.current) return; //-->If the ref currently contains a value (not null, not undefined)

    // LINE: Starts a new interval that runs every 1000ms (1 second)
    // setInterval returns a unique ID that identifies this interval
    intervalRef.current = setInterval(() => {
      // LINE: Updates seconds by adding 1 to the previous value
      // Using functional update (prev => prev + 1) ensures we get the latest value
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  // ============================================
  // STOP TIMER FUNCTION
  // ============================================
  const stopTimer = () => {
    // LINE: Checks if there IS a running interval
    if (intervalRef.current) {
      // LINE: Clears/kills the running interval using its ID
      clearInterval(intervalRef.current);

      // LINE: Resets the ref to null to indicate no timer is running
      // This allows startTimer to work again
      intervalRef.current = null;
    }
  };

  // ============================================
  // RESET TIMER FUNCTION
  // ============================================
  const resetTimer = () => {
    // LINE: Calls stopTimer to clear any running interval
    stopTimer();

    // LINE: Resets the seconds state back to 0
    setSeconds(0);
  };

  return (
    <>
      <div className="bg-cyan-950 ">
        <div className="max-w-md mx-auto  p-6 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Timer
          </h2>

          {/* LINE: Displays the current timer value */}
          <div className="text-center mb-8">
            <p className="text-sm text-gray-600 font-semibold uppercase tracking-wide">
              Elapsed Time
            </p>
            <p className="text-5xl font-bold text-blue-600">
              {seconds} seconds
            </p>
          </div>

          {/* LINE: Button container with flex layout */}
          <div className="flex gap-4 justify-center">
            {/* LINE: Start button - begins counting */}
            <button
              onClick={startTimer}
              className="px-6 py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 active:scale-95 transition-all duration-200"
            >
              Start
            </button>

            {/* LINE: Stop button - pauses counting */}
            <button
              onClick={stopTimer}
              className="px-6 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 active:scale-95 transition-all duration-200"
            >
              Stop
            </button>

            {/* LINE: Reset button - stops and resets to 0 */}
            <button
              onClick={resetTimer}
              className="px-6 py-2 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 active:scale-95 transition-all duration-200"
            >
              Reset
            </button>
          </div>

          {/* LINE: Help text explaining the timer behavior */}
          <div className="mt-6 p-3 bg-blue-50 border-l-4 border-blue-400 text-sm text-blue-800">
            <p className="font-semibold">How it works:</p>
            <p>
              Start begins counting up every second. Stop pauses the timer.
              Reset stops and returns to 0.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Timer;
