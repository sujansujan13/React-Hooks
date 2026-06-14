# UseTransition Hook:-

==>The useTransition hook is a performance-focused React hook introduced in version 18.
==>useTransition marks state updates as non-urgent so React prioritizes immediate UI (typing, clicks) over heavy tasks (filtering, API calls).
==>Returns [isPending, startTransition].

- Prevents laggy UIs during slow updates.

## Basic Syntax

```jsx
const [isPending, startTransition] = useTransition();

startTransition = () => {
  setHeavyState(newValue); //--> Non Blocking
};

{
  isPending && <Spinner />;
} //--> Show loading
```

Part --> What It Does --> Example
const [isPending, startTransition] = useTransition(); --> Gets boolean + function --> isPending: true/false
startTransition(() => { ... }) --> Wraps slow setState calls --> startTransition(() => setTours(data))
isPending ? <Spinner /> : <Content /> --> Shows loading UI --> Fallback during transition
|

## Professional Use Cases

1. Large Data Filtering/Sorting
   In your NepalExplore project, if you have a page showing 500+ trekking packages, filtering them by price or difficulty can cause the search bar to "lag." useTransition keeps the search bar smooth while the list catches up.

2. Tab Switching with Heavy Content
   Switching between a "Map View" and a "List View." Maps are heavy to render; using a transition allows the tab button to feel responsive even if the map takes a moment to initialize.

3. Slow Data Fetching (Transitions + Suspense)
   When navigating between pages in a web app, you can use transitions to keep the current page visible while the next page's data is loading in the background, rather than showing a blank white screen.

The core difference using useTransition and without it:

![alt text](image.png)
![alt text](image-1.png)

## Simple analogy:

==>useTransition is like a smart assistant who stops what they are doing when you give them a new instruction.
==>setTimeout is like a printer queue — every job gets printed in order even if you changed your mind halfway through.
