import ImmersiveScene from "./components/layout/ImmersiveScene";
import HeroSection from "./components/sections/HeroSection";
import ThemeExperience from "./components/sections/ThemeExperience";
import ScreenshotSection from "./components/sections/ScreenshotSection";

export default function App() {
  return (
    <div className="forma-app">
      <ImmersiveScene />

      <main className="forma-content">
        <HeroSection />
        <ThemeExperience />
        <ScreenshotSection />
      </main>
    </div>
  );
}