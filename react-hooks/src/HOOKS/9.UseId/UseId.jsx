import React, { useId } from "react";

const UseId = () => {
  const id = useId();
  return (
    <>
      <div className="p-7 bg-neutral-600 ">
        <div className="flex flex-col items-center justify-center gap-2">
          <h1 className="text-white text-xl font-serif tracking-wide">
            UseId Hook
          </h1>
          {/* way before UseId
      <label htmlFor="input-1">Enter Your Name:</label>
      <input id="input-1" type="text" /> */}
          {/* after useId  */}
          <label className="text-white text-lg " htmlFor={id}>
            Enter Your Name:
          </label>
          <input
            className="outline-none border border-white rounded-lg p-3 text-white "
            id={id}
            type="text"
          />
        </div>
      </div>
    </>
  );
};

export default UseId;
