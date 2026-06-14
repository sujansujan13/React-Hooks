import React, { use, useReducer } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "double":
      return { count: state.count * 2 };
    default:
      console.log("No action type");
  }
};

const WithReducer = () => {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div className="flex flex-col items-center justify-between p-8 bg-indigo-950 text-white space-y-2 ">
      <h1>Count:{state.count}</h1>
      <div className="flex items-center gap-3">
        <button
          // onClick={() => setCount + 1} //* adding 1 to function itself-not valid */
          onClick={() => dispatch({ type: "increment" })}
          className="p-2 bg-black border rounded text-white text-lg font-bold"
        >
          +
        </button>
        <button
          onClick={() => dispatch({ type: "decrement" })}
          disabled={state.count === 0} //disabled if count goes to zero avoiding negative results
          className={`p-2 border rounded text-white text-lg font-bold transition ${
            state.count === 0
              ? "bg-gray-500 cursor-not-allowed opacity-50"
              : "bg-black hover:bg-gray-800"
          }`}
        >
          -
        </button>
        <button
          onClick={() => {
            dispatch({ type: "double" });
          }}
          className="p-2 bg-black border rounded text-white text-lg font-bold"
        >
          *
        </button>
      </div>
      {state.count === 0 && (
        <p className="text-sm text-yellow-300 mt-2">
          Minimum value reached (0)
        </p>
      )}
    </div>
  );
};

export default WithReducer;
