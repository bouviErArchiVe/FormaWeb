import { screenshots } from "../../data/screenshots";

export default function ScreenshotGallery() {
  return (
    <div className="screenshots-grid">
      {screenshots.map((shot) => (
        <div key={shot.title} className="screenshot-card">
          <img src={shot.image} alt={shot.title} />
          <div className="screenshot-label">{shot.title}</div>
        </div>
      ))}
    </div>
  );
}