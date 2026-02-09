import { motion } from "framer-motion";

interface ParticleStreamProps {
  active: boolean;
  color: string;
  delay?: number;
}

export const ParticleStream = ({ active, color, delay = 0 }: ParticleStreamProps) => {
  if (!active) return null;

  const particles = Array.from({ length: 12 });

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full opacity-0"
          style={{ backgroundColor: color, left: "50%", top: "50%" }}
          animate={{
            x: [0, (Math.random() - 0.5) * 400],
            y: [0, (Math.random() - 0.5) * 400 - 200], // Tend upwards
            opacity: [0, 1, 0],
            scale: [0.5, 1.5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.2 + delay,
            ease: "easeOut",
          }}
        />
      ))}
      {/* Connection Line effect */}
      <svg className="absolute inset-0 w-full h-full">
         <motion.path
            d="M 50% 50% L 50% 10%" 
            stroke={color}
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.5 }}
            transition={{ duration: 1 }}
         />
      </svg>
    </div>
  );
};
