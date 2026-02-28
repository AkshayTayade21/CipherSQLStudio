import { BrowserRouter, Routes, Route } from "react-router-dom";
// import AssigmentList from "./pages/AssigmentList";
import AssigmentAttempt from "./pages/AsssigmentAttempt";
import Navbar from "./components/Navbar";
import "./styles/main.scss";
import { useEffect, useState } from "react";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <BrowserRouter>
     <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Routes>
        {/* <Route path="/" element={<AssigmentList />} /> */}
        <Route path="/"  element={<AssigmentAttempt theme={theme}/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;