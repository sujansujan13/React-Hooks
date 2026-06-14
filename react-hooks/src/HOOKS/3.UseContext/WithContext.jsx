import React, { createContext, useContext, useState } from "react";

const GlobalStateContext = createContext(null);

export const WithContext = () => {
  const [isToggle, setIsToggle] = useState(false);
  return (
    <GlobalStateContext.Provider value={{ isToggle, setIsToggle }}>
      <div className=" p-5  flex flex-col items-center justify-center bg-gray-400 space-y-2">
        <h1 className="font-serif text-4xl tracking-wide bg-red-300 rounded-xl whitespace-nowrap object-cover ">
          WithContext
        </h1>
        <h1 className="font-serif text-3xl tracking-wide  ">
          Parent Component
        </h1>
        <ChildToggle />
        <ChildDisplay />
      </div>
    </GlobalStateContext.Provider>
  );
};

const ChildToggle = () => {
  const { setIsToggle } = useContext(GlobalStateContext);
  return (
    <div className="flex flex-col items-center justify-center bg-gray-400 space-y-2 ">
      <button
        onClick={() => setIsToggle((prev) => !prev)}
        className="px-5 py-2 border bg-green-200 text-lg font-sans rounded-lg "
      >
        Toggle
      </button>
    </div>
  );
};

const ChildDisplay = () => {
  const { isToggle } = useContext(GlobalStateContext);
  return (
    <div>
      {/* ternary operator:-ON if true false otherwise */}
      <h1>Current State:{isToggle ? "ON" : "OFF"}</h1>
    </div>
  );
};
