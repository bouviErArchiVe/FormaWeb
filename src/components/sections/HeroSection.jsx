import { motion } from "framer-motion";
import Wheel3D from "../../immersive/wheel/Wheel3D";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4 }}
        className="hero-copy"
      >
        <span className="hero-label">FORMA</span>

        <h1>
          The immersive creative operating system
          for architects and visual thinkers.
        </h1>

        <p>
          Spatial workflows. Emotional interfaces.
          Cinematic creative environments.
        </p>
      </motion.div>

      <Wheel3D />
    </section>
  );
}