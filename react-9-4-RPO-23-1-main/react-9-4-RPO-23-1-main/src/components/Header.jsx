import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const LINKS = [["/", "Главная"], ["/profile", "Моя страница"], ["/settings", "Настройки"], ["/about", "О проекте"], ["/weather", "Погода"], ["/currency", "Курсы валют"]];

function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className={`header theme-${theme}`}>
      <div className="brand-row"><h1>Сфера</h1><p>социальная сеть для своих</p></div>
      <nav className="navigation">
        {LINKS.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `nav-link theme-${theme}${isActive ? " active" : ""}`}>{label}</NavLink>
        ))}
        <button className="toggle" onClick={toggleTheme}>{theme === "light" ? "🌙" : "🌞"}</button>
      </nav>
    </header>
  );
}
export default Header;