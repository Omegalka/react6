import { BrowserRouter, NavLink, Route, Routes } from "react-router";

import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";

type NavigationItem = {
  path: string;
  label: string;
};

const navigationItems: NavigationItem[] = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

const App = () => {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="nav">
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;