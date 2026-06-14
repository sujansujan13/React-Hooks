// src/components/FocusInput.jsx
import React, { useRef } from "react";

const FocusInput = () => {
  // Creates references to DOM elements so we can manipulate them directly
  const inputRef = useRef(null); // Reference to the input field
  const buttonRef = useRef(null); // Reference to the button

  // HANDLES FOCUS & BACKGROUND COLOR CHANGE
  const handleFocus = () => {
    // LINE: Makes the input field become focused (cursor appears)
    inputRef.current.focus();

    // LINE: Changes input field's background color to light gray
    inputRef.current.style.backgroundColor = "#f0f0f0";
  };

  // HANDLES BACKGROUND COLOR RETURN TO WHITE
  const handleBlur = () => {
    // LINE: When clicking away from input, background returns to white
    inputRef.current.style.backgroundColor = "white";
  };

  // HANDLES BUTTON SHRINK EFFECT
  const handleClickButton = () => {
    // LINE: Button visually shrinks slightly when clicked
    buttonRef.current.style.transform = "scale(0.95)";

    // LINE: After 200ms, button returns to normal size
    setTimeout(() => {
      if (buttonRef.current) {
        buttonRef.current.style.transform = "scale(1)";
      }
    }, 200);
  };

  return (
    <div className="flex gap-4 justify-center items-center p-6 bg-cyan-950">
      {/* LINE: Creates the text input field */}
      <input
        ref={inputRef} // Connects input to inputRef
        onBlur={handleBlur} // LINE: Triggers color change when clicking away
        placeholder="Click button to focus me"
        className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder:text-white"
      />

      {/* LINE: Creates the button */}
      <button
        ref={buttonRef} // Connects button to buttonRef
        onClick={() => {
          // LINE: When button is clicked...
          handleFocus(); // ...focus input + change its color
          handleClickButton(); // ...shrink button then return to normal
        }}
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 active:scale-95 transition-all duration-200"
      >
        Focus Input
      </button>
    </div>
  );
};

export default FocusInput;
