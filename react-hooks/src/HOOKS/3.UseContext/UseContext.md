# UseContext:-
useContext is React's hook for sharing state globally without "prop drilling" through every component level.
It reads values from a Context Provider higher in the tree.

## Core Setup:-
```tsx
import { createContext, useContext, useState } from "react";

// 1. Create context (once)
const ThemeContext = createContext();

// 2. Provider wraps your app
function App() {
const [theme, setTheme] = useState('light');
return (

<ThemeContext.Provider value={{ theme, setTheme }}>
<Header />
<Footer />
</ThemeContext.Provider>
);
}

// 3. Consume anywhere
function Button() {
const { theme, setTheme } = useContext(ThemeContext); // ✅ No props!
return <button className={theme}>Toggle Theme</button>;
}
```

### useContext vs Prop Drilling
| Prop Drilling | useContext |
| ---------------------------- | ------------------------ |
| Pass theme to 10+ components | Access anywhere |
| <Child theme={theme} /> x10 | useContext(ThemeContext) |
| Messy, repetitive | Clean, scalable |

## Practical Examples

I.Theme Toggle (Your Nav)
```tsx
const ThemeContext = createContext();

function ToursApp() {
const [darkMode, setDarkMode] = useState(false);

return (

<ThemeContext.Provider value={{ darkMode, setDarkMode }}>
<Nav /> {/* Uses darkMode */}
<Hero /> {/* Uses darkMode */}
<Footer /> {/* Uses darkMode */}
</ThemeContext.Provider>
);
}

function Nav() {
const { darkMode } = useContext(ThemeContext);
return <nav className={darkMode ? 'bg-gray-900' : 'bg-white'}>...</nav>;
}
```

II.Auth State (User Login)
```tsx
const AuthContext = createContext();

function App() {
const [user, setUser] = useState(null);

return (

<AuthContext.Provider value={{ user, login: setUser, logout: () => setUser(null) }}>
<Navbar />
<Routes />
</AuthContext.Provider>
);
}

function Navbar() {
const { user, logout } = useContext(AuthContext);
return user ? <span>Hello {user.name} <button onClick={logout}>Logout</button></span> : <Login />;
}
```

5.Key Use Cases

Auth state:==> Login status across app
Theme/UI:==> Dark mode, RTL languages
Filters:==> Search params for tours (?region=everest)
Modals:==> Open/close state for cart/drawer
SEO data:==> Meta tags, current page

Pro Tip: Combine with useReducer for complex state. Don't overuse - Context re-renders consumers when value changes

### When to Use useContext vs Other Solutions
Use Case ==> Solution
Theme, Auth, Language ==> useContext ✅
Complex form state ==> useReducer + Context ✅
Server state (API data) ==> React Query, SWR, or Redux Toolkit ✅
Highly frequent updates ==> Redux or Zustand (for performance)
Simple component state ==> useState (local)
Props that pass through many levels ==> useContext (instead of prop drilling)
