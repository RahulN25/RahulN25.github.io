import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function Enhanced3DModels() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: (e.clientX - rect.left - rect.width / 2) / rect.width,
          y: (e.clientY - rect.top - rect.height / 2) / rect.height,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
    >
      {/* Main animated orb - larger and more interactive */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "400px",
          height: "400px",
          perspective: "1000px",
        }}
        animate={{
          x: mousePos.x * 100,
          y: mousePos.y * 100,
          rotateX: mousePos.y * 20,
          rotateY: mousePos.x * 20,
        }}
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
      >
        {/* Outer rotating ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-blue-400/30"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(60deg)",
          }}
        />

        {/* Middle rotating ring */}
        <motion.div
          className="absolute inset-8 rounded-full border-2 border-purple-400/30"
          animate={{
            rotate: [360, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            rotate: { duration: 15, repeat: Infinity, ease: "linear" },
            scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateY(60deg)",
          }}
        />

        {/* Inner glowing core */}
        <motion.div
          className="absolute inset-16 rounded-full"
          style={{
            background:
              "radial-gradient(circle, #60a5fa 0%, #a78bfa 50%, #ec4899 100%)",
            filter: "blur(40px)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Orbiting particles */}
        {[...Array(8)].map((_, i) => {
          const angle = (i * Math.PI * 2) / 8;
          return (
            <motion.div
              key={i}
              className="absolute w-4 h-4 rounded-full"
              style={{
                background: `linear-gradient(135deg, ${i % 2 === 0 ? "#60a5fa" : "#a78bfa"
                  }, ${i % 2 === 0 ? "#a78bfa" : "#ec4899"})`,
                boxShadow: `0 0 20px ${i % 2 === 0 ? "#60a5fa" : "#a78bfa"}`,
                left: "50%",
                top: "50%",
              }}
              animate={{
                x: [
                  Math.cos(angle) * 150,
                  Math.cos(angle + Math.PI / 4) * 180,
                  Math.cos(angle + Math.PI / 2) * 150,
                  Math.cos(angle + (3 * Math.PI) / 4) * 180,
                  Math.cos(angle + Math.PI) * 150,
                  Math.cos(angle + (5 * Math.PI) / 4) * 180,
                  Math.cos(angle + (3 * Math.PI) / 2) * 150,
                  Math.cos(angle + (7 * Math.PI) / 4) * 180,
                  Math.cos(angle) * 150,
                ],
                y: [
                  Math.sin(angle) * 150,
                  Math.sin(angle + Math.PI / 4) * 180,
                  Math.sin(angle + Math.PI / 2) * 150,
                  Math.sin(angle + (3 * Math.PI) / 4) * 180,
                  Math.sin(angle + Math.PI) * 150,
                  Math.sin(angle + (5 * Math.PI) / 4) * 180,
                  Math.sin(angle + (3 * Math.PI) / 2) * 150,
                  Math.sin(angle + (7 * Math.PI) / 4) * 180,
                  Math.sin(angle) * 150,
                ],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          );
        })}
      </motion.div>

      {/* Floating cubes */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`cube-${i}`}
          className="absolute"
          style={{
            left: `${20 + i * 30}%`,
            top: `${30 + i * 15}%`,
            width: "60px",
            height: "60px",
            perspective: "1000px",
          }}
          animate={{
            y: [0, -30, 0],
            rotateX: [0, 180, 360],
            rotateY: [0, 180, 360],
          }}
          transition={{
            duration: 5 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        >
          <div
            className="w-full h-full border-2 border-blue-400/20 rounded-lg"
            style={{
              background:
                "linear-gradient(135deg, rgba(96, 165, 250, 0.1), rgba(167, 139, 250, 0.1))",
              transformStyle: "preserve-3d",
              boxShadow: "0 0 30px rgba(96, 165, 250, 0.3)",
            }}
          />
        </motion.div>
      ))}

      {/* Floating toruses */}
      {[...Array(2)].map((_, i) => (
        <motion.div
          key={`torus-${i}`}
          className="absolute"
          style={{
            right: `${15 + i * 20}%`,
            top: `${40 + i * 20}%`,
            width: "80px",
            height: "80px",
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: "linear",
            delay: i * 0.3,
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <motion.ellipse
              cx="50"
              cy="50"
              rx="40"
              ry="20"
              fill="none"
              stroke={i === 0 ? "#a78bfa" : "#ec4899"}
              strokeWidth="3"
              opacity="0.6"
              animate={{
                strokeWidth: [3, 5, 3],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.ellipse
              cx="50"
              cy="50"
              rx="40"
              ry="20"
              fill="none"
              stroke={i === 0 ? "#60a5fa" : "#a78bfa"}
              strokeWidth="3"
              opacity="0.6"
              transform="rotate(90 50 50)"
              animate={{
                strokeWidth: [3, 5, 3],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            />
          </svg>
        </motion.div>
      ))}

      {/* Floating triangular pyramids */}
      {[...Array(2)].map((_, i) => (
        <motion.div
          key={`pyramid-${i}`}
          className="absolute"
          style={{
            left: `${60 + i * 15}%`,
            bottom: `${20 + i * 10}%`,
            width: "50px",
            height: "50px",
          }}
          animate={{
            rotateX: [0, 360],
            rotateZ: [0, 180],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 7 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.4,
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <motion.polygon
              points="50,10 10,90 90,90"
              fill="none"
              stroke="#60a5fa"
              strokeWidth="2"
              opacity="0.5"
              animate={{
                opacity: [0.3, 0.7, 0.3],
                fill: [
                  "rgba(96, 165, 250, 0)",
                  "rgba(96, 165, 250, 0.1)",
                  "rgba(96, 165, 250, 0)",
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
