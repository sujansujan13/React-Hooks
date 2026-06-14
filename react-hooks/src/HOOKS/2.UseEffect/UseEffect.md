1. # UseEffect:-
==>useEffect is React's hook for handling side effects in functional components, replacing class lifecycle methods like componentDidMount, componentDidUpdate, and componentWillUnmount.
==>It runs after every render by default, but you control exactly when through its dependency array.

2. ## Syntax Breakdown:-
```tsx
useEffect(() => {
// Side effect code here
return () => {
// Cleanup function (optional)
};
}, [dependencies]); // Empty [] = run once, no deps = every render
```

3. ### Parameters:-
First arg:==> Effect function (your side effect logic)
Second arg==> Dependency array (controls re-runs)
Return:==> Cleanup function (runs before re-run or unmount)

4. ### Dependency Patterns:-
| Pattern | When it Runs | Use Case |
| ------------------------------ | -------------------- | ------------------- |
| useEffect(() => {}, []) | Once on mount | API calls, setup |
| useEffect(() => {}, [userId]) | When userId changes | Prop-based effects |
| useEffect(() => {},) | Every render | Rare, usually wrong |
| useEffect(() => {}, [a, b, c]) | When any dep changes | Multiple triggers |

5. ## Practical Examples:-

I. Data Fetching (Most Common)
```tsx
function UserProfile({ userId }) {
const [user, setUser] = useState(null);

useEffect(() => {
fetch(`/api/users/${userId}`)
.then(res => res.json())
.then(setUser);
}, [userId]); // Re-fetch when userId changes

return <div>{user?.name}</div>;
}
```

II.Document Title (Classic Example)
```tsx
function Counter() {
const [count, setCount] = useState(0);

useEffect(() => {
document.title = `Count: ${count}`;
}, [count]); // Updates title when count changes

return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
``` 

III. Event Listeners (With Cleanup)
```tsx
function WindowWidth() {
const [width, setWidth] = useState(window.innerWidth);

useEffect(() => {
const handleResize = () => setWidth(window.innerWidth);
window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);

}, []); // Empty deps = setup once

return <div>Width: {width}px</div>;
}
```

IV. Timers/Intervals
```tsx
function Timer() {
const [seconds, setSeconds] = useState(0);

useEffect(() => {
const interval = setInterval(() => {
setSeconds(s => s + 1);
}, 1000);

    return () => clearInterval(interval); // Prevent memory leaks

}, []);

return <div>Seconds: {seconds}</div>;
}
```