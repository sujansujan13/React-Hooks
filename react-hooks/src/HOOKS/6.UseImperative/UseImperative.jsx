import React, { forwardRef, useImperativeHandle, useRef } from "react";

export const UseImperative = () => {
  const inputRef = useRef();

  return (
    <div className="p-5 bg-green-950 ">
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          useImperativeHandle Demo
        </h2>

        <CustomInput ref={inputRef} />

        <div className="flex gap-4 mt-6">
          {/*  FIX 1: Added onClick handler */}
          <button
            onClick={() => inputRef.current.focusInput()}
            className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 active:scale-95 transition-all duration-200"
          >
            Focus Input
          </button>

          {/*  FIX 2: Fixed 'lassName' to 'className' and added onClick */}
          <button
            onClick={() => inputRef.current.clearInput()}
            className="px-6 py-2 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 active:scale-95 transition-all duration-200"
          >
            Clear Input
          </button>
        </div>
      </div>
    </div>
  );
};

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focusInput: () => {
      inputRef.current.focus();
    },
    clearInput: () => {
      inputRef.current.value = "";
    },
  }));

  return (
    <input
      type="text"
      ref={inputRef}
      placeholder="Type something..."
      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
    />
  );
});

export default UseImperative;
