// src/components/FormWithRefs.jsx
import React, { useRef } from "react";

const FormWithRefs = () => {
  // ============================================
  // CREATE REFS FOR DIRECT DOM ACCESS
  // ============================================
  // LINE: Ref for email input field - used to read value, focus, and style
  const emailRef = useRef(null);

  // LINE: Ref for password input field - used to read value, focus, and style
  const passwordRef = useRef(null);

  // LINE: Ref for error/success message div - used to update text and color
  const errorRef = useRef(null);

  // ============================================
  // VALIDATION FUNCTION
  // ============================================
  // LINE: Checks if email contains '@' and '.' (basic validation)
  const validateEmail = (email) => {
    return email.includes("@") && email.includes(".");
  };

  // ============================================
  // FORM SUBMIT HANDLER
  // ============================================
  const handleSubmit = (e) => {
    // LINE: Prevents page refresh on form submission
    e.preventDefault();

    // LINE: Reads email value directly from DOM using ref (uncontrolled component)
    const email = emailRef.current.value;

    // LINE: Reads password value directly from DOM using ref
    const password = passwordRef.current.value;

    // ============================================
    // EMAIL VALIDATION
    // ============================================
    // LINE: Check if email format is invalid
    if (!validateEmail(email)) {
      // LINE: Display error message in the error div
      errorRef.current.textContent = "Invalid email format";

      // LINE: Make error text red
      errorRef.current.style.color = "red";

      // LINE: Move cursor/focus to email field for immediate correction
      emailRef.current.focus();

      // LINE: Highlight email border in red to show which field has error
      emailRef.current.style.borderColor = "red";

      // LINE: Stop execution here - don't proceed to password validation or success
      return;
    }

    // ============================================
    // PASSWORD VALIDATION
    // ============================================
    // LINE: Check if password is shorter than 6 characters
    if (password.length < 6) {
      // LINE: Display password error message
      errorRef.current.textContent = "Password must be at least 6 characters";

      // LINE: Make error text red
      errorRef.current.style.color = "red";

      // LINE: Move cursor/focus to password field
      passwordRef.current.focus();

      // LINE: Highlight password border in red
      passwordRef.current.style.borderColor = "red";

      // LINE: Stop execution - don't show success
      return;
    }

    // ============================================
    // SUCCESS - ALL VALIDATION PASSED
    // ============================================
    // LINE: Display success message in green
    errorRef.current.textContent = "Form submitted successfully!";
    errorRef.current.style.color = "green";

    // LINE: Reset email border color to default (remove red highlight)
    emailRef.current.style.borderColor = "";

    // LINE: Reset password border color to default
    passwordRef.current.style.borderColor = "";

    // LINE: Log form data to console (would typically send to API)
    console.log("Form data:", { email, password });
  };

  return (
    <>
      <div className="bg-cyan-950 p-6">
        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Form with Refs
          </h2>

          {/* ============================================ */}
          {/* EMAIL FIELD */}
          {/* ============================================ */}
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">
              Email:
            </label>
            {/* LINE: Input field connected to emailRef */}
            <input
              ref={emailRef}
              type="email"
              placeholder="Enter email"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
            <p className="text-xs text-gray-500 mt-1">
              Must contain @ and . (e.g., name@domain.com)
            </p>
          </div>

          {/* ============================================ */}
          {/* PASSWORD FIELD */}
          {/* ============================================ */}
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">
              Password:
            </label>
            {/* LINE: Input field connected to passwordRef */}
            <input
              ref={passwordRef}
              type="password"
              placeholder="Enter password"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
            <p className="text-xs text-gray-500 mt-1">
              Must be at least 6 characters
            </p>
          </div>

          {/* ============================================ */}
          {/* ERROR/SUCCESS MESSAGE AREA */}
          {/* ============================================ */}
          {/* LINE: Empty div that displays validation messages */}
          <div
            ref={errorRef}
            className="mt-4 p-3 text-sm font-semibold rounded-md transition-all duration-200"
            style={{ minHeight: "60px" }}
          ></div>

          {/* ============================================ */}
          {/* SUBMIT BUTTON */}
          {/* ============================================ */}
          <button
            type="submit"
            className="w-full px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 active:scale-95 transition-all duration-200"
          >
            Submit
          </button>

          {/* ============================================ */}
          {/* HELPER TEXT */}
          {/* ============================================ */}
          <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 text-sm text-yellow-800">
            <p className="font-semibold">How it works:</p>
            <p>
              This form uses refs (uncontrolled components). Values are only
              read when you click Submit. No re-renders happen while typing.
            </p>
          </div>
        </form>
      </div>
    </>
  );
};

export default FormWithRefs;
