import React, { useState } from "react";

export const WithoutContext = () => {
  const [isToggle, setIsToggle] = useState(false);
  return (
    <div className=" p-5  flex flex-col items-center justify-center bg-gray-400 space-y-2">
      <h1 className="font-serif text-4xl tracking-wide  ">Parent Component</h1>
      <ChildToggle setIsToggle={setIsToggle} />
      <ChildDisplay isToggle={isToggle} />
    </div>
  );
};

const ChildToggle = ({ setIsToggle }) => {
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

const ChildDisplay = ({ isToggle }) => {
  return (
    <div>
      {/* ternary operator:-ON if true false otherwise */}
      <h1>Current State:{isToggle ? "ON" : "OFF"}</h1>
    </div>
  );
};
