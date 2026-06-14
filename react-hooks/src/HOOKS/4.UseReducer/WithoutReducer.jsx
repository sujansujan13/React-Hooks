import React, { use, useState } from "react";

const WithoutReducer = () => {
  const [count, setCount] = useState(0);

  const handleDecrement = () => {
    if (count == 0) {
      alert("Cannot go beyond 0");
    } else {
      setCount(count - 1);
    }
  };
  return (
    <div className="flex flex-col items-center justify-between p-8 bg-indigo-950 text-white space-y-2 ">
      <h1>Count:{count}</h1>
      <div className="flex items-center gap-3">
        <button
          // onClick={() => setCount + 1} //* adding 1 to function itself-not valid */
          onClick={() => setCount(count + 1)}
          className="p-2 bg-black border rounded text-white text-lg font-bold"
        >
          +
        </button>
        <button
          onClick={handleDecrement}
          disabled={count === 0} //disabled if count goes to zero avoiding negative results
          className={`p-2 border rounded text-white text-lg font-bold transition ${
            count === 0
              ? "bg-gray-500 cursor-not-allowed opacity-50"
              : "bg-black hover:bg-gray-800"
          }`}
        >
          -
        </button>
        <button
          onClick={() => {
            setCount(count * 2);
          }}
          className="p-2 bg-black border rounded text-white text-lg font-bold"
        >
          *
        </button>
      </div>
      {count === 0 && (
        <p className="text-sm text-yellow-300 mt-2">
          Minimum value reached (0)
        </p>
      )}
    </div>
  );
};

export default WithoutReducer;
