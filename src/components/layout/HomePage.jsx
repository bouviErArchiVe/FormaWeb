import ImmersiveWheel from "../immersive/ImmersiveWheel";
import ThemeStrip from "../ui/ThemeStrip";
import ScreenshotGallery from "../ui/ScreenshotGallery";
import { textures } from "../../data/textures";

export default function HomePage() {
  return (
    <main className="forma-shell">
      <div className="ambient-layer" />

      <section className="hero-section">
        <ImmersiveWheel />
      </section>

      <section className="gallery-section">
        <ScreenshotGallery />
      </section>

      <section className="themes-section">
        <ThemeStrip />
      </section>

      <div
        className="texture-overlay"
        style={{
          backgroundImage: `url(${textures.grain})`
        }}
      />
    </main>
  );
}