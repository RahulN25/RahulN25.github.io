import { motion } from "motion/react";
import { useEffect, useRef } from "react";

export function Hero3D() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (orbRef.current) {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        
        const x = (clientX / innerWidth - 0.5) * 20;
        const y = (clientY / innerHeight - 0.5) * 20;
        
        orbRef.current.style.transform = `translate(${x}px, ${y}px) rotateX(${y}deg) rotateY(${x}deg)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="absolute top-0 right-0 w-full md:w-1/2 h-full flex items-center justify-center opacity-60 md:opacity-100 pointer-events-none">
      <div
        ref={orbRef}
        className="relative w-64 h-64 md:w-96 md:h-96 transition-transform duration-200 ease-out"
        style={{ perspective: "1000px" }}
      >
        {/* Main Orb */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #ec4899 100%)",
            filter: "blur(40px)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Inner Orb */}
        <motion.div
          className="absolute inset-8 rounded-full"
          style={{
            background: "linear-gradient(225deg, #a78bfa 0%, #60a5fa 50%, #ec4899 100%)",
            filter: "blur(30px)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            rotate: [360, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Core */}
        <motion.div
          className="absolute inset-16 rounded-full bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400"
          style={{
            filter: "blur(20px)",
          }}
          animate={{
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Wireframe Rings */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-blue-400/30"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="absolute inset-8 rounded-full border-2 border-purple-400/30"
          animate={{
            rotate: [360, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="absolute inset-16 rounded-full border border-pink-400/30"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Floating Particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full"
            style={{
              left: `${50 + Math.cos((i * Math.PI * 2) / 8) * 40}%`,
              top: `${50 + Math.sin((i * Math.PI * 2) / 8) * 40}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 1, 0.3],
              x: [0, Math.cos((i * Math.PI * 2) / 8) * 20, 0],
              y: [0, Math.sin((i * Math.PI * 2) / 8) * 20, 0],
            }}
            transition={{
              duration: 3 + i * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}
