import { themes } from "../../themes/themes";

export default function ImmersiveWheel() {
  return (
    <div className="wheel-wrapper">
      <div className="wheel-glow" />

      <div className="wheel">
        {themes.map((theme, index) => (
          <div
            key={theme.name}
            className="wheel-card"
            style={{
              transform: `rotate(${index * 30}deg) translateY(-280px)`
            }}
          >
            <img src={theme.logo} alt={theme.name} />
            <span>{theme.name}</span>
          </div>
        ))}
      </div>

      <div className="center-core">
        <h1>FORMA</h1>
        <p>Immersive Architecture Interface</p>
      </div>
    </div>
  );
}