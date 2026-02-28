

function Navbar({ toggleTheme, theme }) {
  return (
    <nav className="navbar">
      <h2 className="navbar-title">CipherSQLStudio</h2>

      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>
    </nav>
  );
}

export default Navbar;