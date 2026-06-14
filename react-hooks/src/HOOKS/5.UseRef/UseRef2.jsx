import React, { useEffect, useRef, useState } from "react";

const UseRef2 = () => {
  const [count, setCount] = useState(0);
  const previousCount = useRef(0); //-->declared a useRef and set its variable value to 0
  useEffect(() => {
    previousCount.current = count; //-->keep the previous value of count whenever it is increased
  }, [count]);
  return (
    <>
      <div className="p-10 flex flex-col items-center justify-center bg-cyan-950 text-white space-y-2">
        <p>Count:{count}</p>
        {/*==> displays the previous value of count whenever it is increased */}
        <p>PreviousCount :{previousCount.current}</p>
        <button
          onClick={() => setCount((prev) => prev + 1)}
          className="p-3 border bg-gray-600 rounded text-white text-lg font-semibold"
        >
          Increase
        </button>
      </div>
    </>
  );
};

export default UseRef2;
