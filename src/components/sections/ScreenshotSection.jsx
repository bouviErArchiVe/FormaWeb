import { screenshots } from "../../data/screenshots";

export default function ScreenshotSection() {
  return (
    <section className="screenshots-section">
      <div className="section-heading">
        <span>Spatial Workflow</span>
        <h2>Designed for real architectural creation.</h2>
      </div>

      <div className="screenshots-grid">
        {screenshots.map((shot) => (
          <div className="screenshot-card" key={shot.title}>
            <img src={shot.image} alt={shot.title} />
            <div className="overlay">
              <span>{shot.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}