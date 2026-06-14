import React, { useEffect, useRef } from "react";

const UseRef = () => {
  const onClick = () => {
    // console.log(inputRef.current.value); //-->show the current value of input in console
    inputRef.current.focus(); //-->applies focus on the input or ref element
    inputRef.current.value = "Coder"; //-->automatically writes or changes to "coder" when clicked the button
  };
  const inputRef = useRef(); //-->declaration of useRef hook
  useEffect(() => {
    console.log("page Rerendered"); //-->doesn't rerender as clicked the button as it uses UseRef
  });

  return (
    <>
      <div className="p-10 flex flex-col items-center justify-center bg-cyan-950 text-white space-y-2">
        <h1 className="text-xl tracking-wider font-serif font-medium ">
          UseRef Example
        </h1>
        <input
          type="text"
          ref={inputRef} //-->referencing the useRef hook
          placeholder="Enter Here"
          className="p-3 border bg-gray-700 text-white placeholder:text-white rounded outline-none"
        />
        <button
          onClick={onClick}
          className="p-3 border bg-gray-400 rounded text-white text-lg font-semibold"
        >
          Console.log
        </button>
      </div>
    </>
  );
};

export default UseRef;
