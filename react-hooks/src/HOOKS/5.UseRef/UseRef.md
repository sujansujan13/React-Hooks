1.What is useRef?
==>useRef is a React Hook that provides a way to create mutable references that persist throughout the component's lifecycle without causing re-renders when changed.

2.Key Characteristics:-
==>Persistent Storage: Maintains value between renders
==>No Re-renders: Changing .current doesn't trigger re-renders
==>Direct DOM Access: Can reference DOM elements directly
==>Mutable Object: Returns an object with a current property

3.Syntax:-
-->const refContainer = useRef(initialValue);

4.Practical Examples:-

I.Basic Implementation
-->// src/hooks/useRefBasic.jsx
import React, { useRef, useState } from 'react';

const UseRefBasic = () => {
const renderCount = useRef(0);
const [state, setState] = useState('');

// This increments on every render (including state changes)
renderCount.current = renderCount.current + 1;

return (

<div>
<h3>Component Rendered: {renderCount.current} times</h3>
<input
value={state}
onChange={(e) => setState(e.target.value)}
placeholder="Type something..."
/>
<p>State value: {state}</p>
<p>Note: Changing input doesn't cause re-render from useRef</p>
</div>
);
};

export default UseRefBasic;

II. DOM Element Reference
-->// src/components/FocusInput.jsx
import React, { useRef } from 'react';

const FocusInput = () => {
const inputRef = useRef(null);
const buttonRef = useRef(null);

const handleFocus = () => {
inputRef.current.focus();
inputRef.current.style.backgroundColor = '#f0f0f0';
};

const handleBlur = () => {
inputRef.current.style.backgroundColor = 'white';
};

const handleClickButton = () => {
buttonRef.current.style.transform = 'scale(0.95)';
setTimeout(() => {
if (buttonRef.current) {
buttonRef.current.style.transform = 'scale(1)';
}
}, 200);
};

return (

<div>
<input
        ref={inputRef}
        onBlur={handleBlur}
        placeholder="Click button to focus me"
      />
<button
ref={buttonRef}
onClick={() => {
handleFocus();
handleClickButton();
}} >
Focus Input
</button>
</div>
);
};

export default FocusInput;
