import AtmosphereLayer from "../../immersive/atmosphere/AtmosphereLayer";
import LightingSystem from "../../immersive/lighting/LightingSystem";

export default function ImmersiveScene() {
  return (
    <>
      <AtmosphereLayer />
      <LightingSystem />
    </>
  );
}