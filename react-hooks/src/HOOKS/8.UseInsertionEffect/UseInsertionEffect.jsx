import React, { useInsertionEffect } from "react";

const UseInsertionEffect = () => {
  useInsertionEffect(() => {
    //--> create a style tag and enter a dynamic css
    const style = document.createElement("style");
    style.textContent = `
    .dynamic-class {
    color:white;
    background-color:blue;
    padding:10px;
     border-radius:10px;
    }
    `;
    document.head.appendChild(style);

    //--> clears the style tag when the component unmounts
    return () => {
      document.head.removeChild(style);
    };
  });

  return (
    <div className="flex flex-col items-center justify-center p-10 bg-emerald-950 space-y-2">
      <h1 className="text-xl font-serif text-white font-semibold">
        UseInsertionEffect Hook
      </h1>
      <div className="dynamic-class">Styled with UseInsertionEffect Hook </div>
    </div>
  );
};

export default UseInsertionEffect;
