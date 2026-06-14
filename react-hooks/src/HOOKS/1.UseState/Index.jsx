import React, { useState } from "react";

const Index = () => {
  const [count, setCount] = useState(0);
  const handleIncrease = () => {
    setCount((prev) => prev + 1);
    console.log(count); ////setCount doesn't change the count variable in the current execution of your function. It schedules a re-render. The console.log is reading the "snapshot" of count from the current render cycle, not the future one.
  };
  const handleDecrease = () => {
    setCount(count - 1);
    console.log(count);
  };
  return (
    <div className="bg-black text-white w-full h-full p-5 space-y-3">
      <p className="p-3 bg-amber-500 w-fit rounded-xl">Count:{count} </p>
      <div className="flex flex-col w-fit space-y-2">
        <button
          onClick={handleIncrease}
          className="p-5 bg-blue-700 rounded-xl outline-none"
        >
          Increase
        </button>
        <button
          onClick={handleDecrease}
          className="p-5 bg-blue-700 rounded-xl outline-none"
        >
          Decrease
        </button>
      </div>
    </div>
  );
};

export default Index;
