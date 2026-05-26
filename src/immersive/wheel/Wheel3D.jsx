import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { themes } from "../../themes/themes";

export default function Wheel3D() {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 0.15);
    }, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="wheel-scene">
      <div
        className="wheel-ring"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {themes.map((theme, index) => {
          const angle = (360 / themes.length) * index;

          return (
            <motion.div
              key={theme.name}
              className="wheel-node"
              style={{
                transform: `rotate(${angle}deg) translateY(-300px)`
              }}
              whileHover={{ scale: 1.1 }}
            >
              <div className="wheel-card">
                <img src={theme.logo} alt={theme.name} />
                <span>{theme.name}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="wheel-core">
        <h2>FORMA</h2>
      </div>
    </div>
  );
}