import { themes } from "../../themes/themes";

export default function ThemeExperience() {
  return (
    <section className="themes-grid-section">
      <div className="section-heading">
        <span>Creative Universes</span>
        <h2>Every Forma theme becomes a living atmosphere.</h2>
      </div>

      <div className="themes-grid">
        {themes.map((theme) => (
          <div className="theme-panel" key={theme.name}>
            <img src={theme.logo} alt={theme.name} />

            <div>
              <h3>{theme.name}</h3>
              <p>{theme.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}