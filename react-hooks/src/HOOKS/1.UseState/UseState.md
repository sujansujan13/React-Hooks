# USESTATE
==> In React, the useState hook is the fundamental building block for adding "memory" to a functional component. It allows you to track data that changes over time, ensuring the user interface (UI) stays in sync with that data.
==>The Trigger Mechanism
State is not just a storage container; it is a trigger. When you update a state variable using its setter function:
- React schedules a re-render of the component.
- The component function executes again.
- The UI is updated based on the new value.

## CODES:
```jsx
import { useState } from 'react'; //import hook
const [state, setState] = useState(initialValue); //declare hook
```

1. Adding an Object to an Array
   To add a new item, use the spread operator (...). This creates a new array containing all existing items plus the new one.

```jsx
const [items, setItems] = useState([{ id: 1, name: "Kathmandu" }]);

const addItem = () => {
  const newItem = { id: 2, name: "Pokhara" };
  // Spread the existing items and add the new one at the end
  setItems([...items, newItem]);
};
```

2. Updating a Specific Object
   To update one item while keeping the others the same, use .map(). This function iterates through the array and returns a new array.

```jsx
const toggleVisited = (id) => {
  setItems(
    items.map((item) => {
      if (item.id === id) {
        // Return a new object with the updated property
        return { ...item, visited: true };
      }
      // Return the original object for everyone else
      return item;
    }),
  );
};
```
=======================================================

## USE CASES:

1. Handling Form Inputs
   This is perhaps the most common use case. React needs to "control" the input fields to keep the data in sync with the component's underlying logic.

Single Inputs: Storing a search query or a username.

Complex Forms: Using an object to track multiple fields like firstName, email, and password.

const [email, setEmail] = useState("");
// Update state as the user types

<input value={email} onChange={(e) => setEmail(e.target.value)} />

2. UI Toggles and Conditional Rendering
   useState is perfect for managing "binary" UI states—things that are either on or off, open or closed.

Modals & Drawers:==> Boolean state (isOpen, setIsOpen) to show or hide a popup.
Dark Mode:==> A toggle to switch between light and dark themes.
Expandable Menus:==> Controlling whether a mobile navigation menu or a "Mega Menu" is visible.

3. Managing Dynamic Lists
   When you are building applications that display collections of data, useState manages the array that stores those items.

Adding/Removing Items:==> For example, a "To-Do" list or a shopping cart.
Filtering:==> Storing a filtered version of a list based on user selection (e.g., showing only "Available" items in a gallery).
Fetching Data:==> While useEffect usually triggers the fetch, useState is used to store the resulting data so it can be displayed on the screen.

4. Tracking Interactive States
   Any time a user interacts with an element and expects immediate visual feedback, state is involved.

Active Tabs:==> Storing the ID or index of the currently selected tab in a navigation bar.
Hover/Focus Effects:==> Though often handled by CSS, complex animations sometimes require state to track if an element is being interacted with.
Loading States:==> A boolean isLoading state to show a spinner while an API request is pending.

5. Counter and Accumulators
   While simple, counters represent a broad category of numeric state tracking.

Quantity Selectors:==> Increasing or decreasing the number of items in a cart.
Pagination:==> Tracking the current page number in a long list of results.
Step-by-Step Wizards:==> Tracking which "step" a user is on in a multi-stage registration process.

```tsx
Use Case-->State Type-->Example
Search Bar-->String-->"const [query, setQuery] = useState('')"
Navigation Menu-->Boolean-->"const [isMenuOpen, setIsMenuOpen] = useState(false)"
Product Gallery-->Array-->"const [products, setProducts] = useState([])"
User Profile-->Object-->"const [user, setUser] = useState({ name: '', bio: '' })"
```


