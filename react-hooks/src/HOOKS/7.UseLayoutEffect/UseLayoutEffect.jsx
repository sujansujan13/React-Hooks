import React, { useLayoutEffect, useRef, useState } from "react";

const UseLayoutEffect = () => {
  const [boxWidth, setBoxWidth] = useState(0);
  const boxRef = useRef();
  useLayoutEffect(() => {
    if (boxRef.current) {
      setBoxWidth(boxRef.current.offsetWidth);
    }
  });
  return (
    <div className="flex flex-col items-center justify-center bg-taupe-600 space-y-1">
      <h1 className="text-xl text-white font-serif font-semibold p-5 ">
        UseLayoutEffect
      </h1>
      <div
        ref={boxRef}
        className="w-70  p-5 box-border border bg-gray-600 text-white rounded-xl text-center text-xl "
      >
        Resize Me!!!
      </div>
      <p className="text-white ">The Box Width is: {boxWidth}px </p>
    </div>
  );
};

export default UseLayoutEffect;
