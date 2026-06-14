import React, { useState } from "react";

const IndexSecond = () => {
  const [inputValue, setInputValue] = useState("");
  return (
    <div className="bg-black text-white w-full h-full p-5 space-y-3">
      <input
        type="text"
        placeholder="Enter Sth Here... "
        className="placeholder:text-white outline-none border rounded-sm p-4"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <p className="uppercase">
        the input here is <strong> {inputValue} </strong>
      </p>
    </div>
  );
};

export default IndexSecond;
