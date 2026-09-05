import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface GlowingOrbProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  className?: string;
  variant?: 'blue' | 'indigo' | 'cyan';
  interactive?: boolean;
}

export const GlowingOrb: React.FC<GlowingOrbProps> = ({
  size = 'md',
  className = '',
  variant = 'blue',
  interactive = false,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const sizeClasses = {
    sm: 'w-48 h-48 sm:w-64 sm:h-64',
    md: 'w-72 h-72 sm:w-96 sm:h-96',
    lg: 'w-96 h-96 sm:w-[500px] sm:h-[500px]',
    hero: 'w-[320px] h-[320px] sm:w-[540px] sm:h-[540px] md:w-[700px] md:h-[700px]',
  }[size];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute select-none flex items-center justify-center ${className}`}
    >
      {/* Outer ambient deep bloom */}
      <motion.div
        animate={
          shouldReduceMotion
            ? { scale: 1, opacity: 0.7 }
            : interactive
            ? {
                scale: [1, 1.05, 0.98, 1],
                opacity: [0.65, 0.8, 0.65],
              }
            : {
                scale: [1, 1.03, 1],
                opacity: [0.6, 0.72, 0.6],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={`rounded-full ${sizeClasses} blur-[90px] sm:blur-[130px] opacity-75 will-change-transform ${
          variant === 'blue'
            ? 'bg-[radial-gradient(circle,rgba(59,130,246,0.5)_0%,rgba(37,99,235,0.3)_40%,rgba(29,78,216,0.15)_65%,transparent_80%)]'
            : variant === 'indigo'
            ? 'bg-[radial-gradient(circle,rgba(99,102,241,0.45)_0%,rgba(79,70,229,0.25)_40%,rgba(67,56,202,0.12)_65%,transparent_80%)]'
            : 'bg-[radial-gradient(circle,rgba(6,182,212,0.45)_0%,rgba(14,165,233,0.3)_40%,rgba(37,99,235,0.15)_65%,transparent_80%)]'
        }`}
      />

      {/* Mid-range vibrant sapphire sphere */}
      <motion.div
        animate={
          shouldReduceMotion
            ? { scale: 1, opacity: 0.8 }
            : {
                scale: [1, 0.97, 1.02, 1],
                opacity: [0.7, 0.85, 0.7],
              }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
        className="absolute w-1/2 h-1/2 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.7)_0%,rgba(59,130,246,0.4)_45%,transparent_75%)] blur-[45px] sm:blur-[65px] mix-blend-screen will-change-transform"
      />

      {/* Intense luminous celestial core */}
      <div className="absolute w-1/4 h-1/4 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(191,219,254,0.6)_35%,rgba(96,165,250,0.2)_70%,transparent_100%)] blur-[20px] sm:blur-[30px] mix-blend-screen" />
    </div>
  );
};
