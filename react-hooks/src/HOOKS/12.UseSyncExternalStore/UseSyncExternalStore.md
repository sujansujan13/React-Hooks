# UseSyncExternalStore:-

- The useSyncExternalStore hook is a specialized tool introduced in React 18. It is designed to solve a specific problem called "<<tearing>>"—where different parts of the UI show different values for the same data during a single render.
- useSyncExternalStore is a React hook that allows you to subscribe to external stores (non-React state) while ensuring tearing prevention and consistent concurrent rendering. It's the recommended way to read and subscribe to external data sources in React 18+.

## Why it exists:

- To safely integrate with external state management systems, browser APIs, or any data source outside React's control, especially during concurrent rendering.

## Syntax:-

const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

- subscribe(listener): Listen for external changes
- getSnapshot(): Read current external value
- getServerSnapshot(): SSR version (optional)

## Professional Use Cases

1. Global State Management
   If you are building your own lightweight state management system (like a Store class) for Himalayan Ripple to avoid the overhead of Redux, this hook is the bridge between your JS class and the React UI.

2. Browser APIs (Window Size, Scroll, History)
   Monitoring the window.innerWidth or the current scroll position. Using useSyncExternalStore is more efficient than useEffect + useState because it prevents unnecessary renders and "tearing."

3. Subscribing to WebSockets
   If your NepalExplore app has a live chat or real-time booking updates, you can use this hook to subscribe to the socket's data buffer.

## It guarantees visual consistency by preventing "tearing" (mismatched data on screen) when React 18's concurrent rendering interrupts a UI update.
