import { themes } from "../../themes/themes";

export default function ThemeStrip() {
  return (
    <div className="theme-strip">
      {themes.map((theme) => (
        <div key={theme.name} className="theme-card">
          <img src={theme.logo} alt={theme.name} />
          <div>
            <h3>{theme.name}</h3>
            <p>{theme.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}