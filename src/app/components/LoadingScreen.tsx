import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onLoadingComplete(), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="relative">
        {/* Water Filling SVG Logo */}
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          className="relative z-10"
        >
          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="waterGradient" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
            <linearGradient id="strokeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
            
            {/* Clip path for R letter */}
            <clipPath id="clipR">
              <path
                d="M 40 60 L 40 140 M 40 60 L 70 60 Q 90 60 90 80 Q 90 100 70 100 L 40 100 M 70 100 L 90 140"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </clipPath>
            
            {/* Clip path for N letter */}
            <clipPath id="clipN">
              <path
                d="M 110 140 L 110 60 L 160 140 L 160 60"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </clipPath>
          </defs>

          {/* R Letter Outline */}
          <motion.path
            d="M 40 60 L 40 140 M 40 60 L 70 60 Q 90 60 90 80 Q 90 100 70 100 L 40 100 M 70 100 L 90 140"
            stroke="url(#strokeGradient)"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* R Letter Water Fill */}
          <g clipPath="url(#clipR)">
            <motion.rect
              x="30"
              y="50"
              width="70"
              height="100"
              fill="url(#waterGradient)"
              initial={{ y: 150 }}
              animate={{ y: 50 }}
              transition={{
                duration: 2,
                ease: "easeOut",
                delay: 0.3,
              }}
            />
            {/* Water Wave Effect for R */}
            <motion.path
              d="M 30 100 Q 40 95 50 100 T 70 100 T 90 100 T 110 100"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              opacity="0.3"
              initial={{ y: 100 }}
              animate={{ 
                y: [100, 50],
                x: [-5, 5, -5]
              }}
              transition={{
                y: { duration: 2, ease: "easeOut", delay: 0.3 },
                x: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
            />
          </g>

          {/* N Letter Outline */}
          <motion.path
            d="M 110 140 L 110 60 L 160 140 L 160 60"
            stroke="url(#strokeGradient)"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
          />

          {/* N Letter Water Fill */}
          <g clipPath="url(#clipN)">
            <motion.rect
              x="100"
              y="50"
              width="70"
              height="100"
              fill="url(#waterGradient)"
              initial={{ y: 150 }}
              animate={{ y: 50 }}
              transition={{
                duration: 2,
                ease: "easeOut",
                delay: 0.5,
              }}
            />
            {/* Water Wave Effect for N */}
            <motion.path
              d="M 100 100 Q 110 95 120 100 T 140 100 T 160 100 T 180 100"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              opacity="0.3"
              initial={{ y: 100 }}
              animate={{ 
                y: [100, 50],
                x: [-5, 5, -5]
              }}
              transition={{
                y: { duration: 2, ease: "easeOut", delay: 0.5 },
                x: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
            />
          </g>

          {/* Bubbles Animation */}
          {[...Array(6)].map((_, i) => (
            <motion.circle
              key={i}
              cx={50 + i * 20}
              cy={140}
              r="2"
              fill="#ffffff"
              opacity="0.6"
              initial={{ cy: 140, opacity: 0 }}
              animate={{ 
                cy: [140, 60],
                opacity: [0, 0.6, 0]
              }}
              transition={{
                duration: 2,
                delay: 0.5 + i * 0.2,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
          ))}
        </svg>

        {/* Animated Glow Effect */}
        <motion.div
          className="absolute inset-0 blur-3xl opacity-40"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: [0.3, 0.6, 0.3],
            scale: [0.9, 1.1, 0.9]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-full h-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full" />
        </motion.div>

        {/* Progress Text */}
        <motion.div
          className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="text-blue-400 text-2xl font-bold mb-2">{progress}%</div>
          <div className="text-gray-500 text-sm tracking-widest">LOADING</div>
        </motion.div>

        {/* Loading Bar */}
        <motion.div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-1 bg-gray-800 rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}