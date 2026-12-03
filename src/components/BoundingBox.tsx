import React from 'react';
import { motion } from 'motion/react';

interface BoundingBoxProps {
  children: React.ReactNode;
  className?: string;
  borderClassName?: string;
  showCursor?: boolean;
  dashed?: boolean;
  handleColor?: 'lime' | 'white';
  animateHandles?: boolean;
}

export function BoundingBox({
  children,
  className = '',
  borderClassName = 'border-white/35',
  showCursor = false,
  dashed = true,
  handleColor = 'lime',
  animateHandles = false,
}: BoundingBoxProps) {
  const handleBg = handleColor === 'lime' ? 'bg-[#B8FF2C]' : 'bg-white';

  const handlePositions = [
    '-top-1.5 -left-1.5',
    '-top-1.5 -right-1.5',
    '-bottom-1.5 -left-1.5',
    '-bottom-1.5 -right-1.5',
    '-top-1.5 left-1/2 -translate-x-1/2',
    '-bottom-1.5 left-1/2 -translate-x-1/2',
    'top-1/2 -left-1.5 -translate-y-1/2',
    'top-1/2 -right-1.5 -translate-y-1/2',
  ];

  return (
    <div
      className={`relative border ${dashed ? 'border-dashed' : 'border-solid'} ${borderClassName} ${className}`}
    >
      {/* 8 corner & edge anchor handles */}
      {handlePositions.map((pos, idx) =>
        animateHandles ? (
          <motion.span
            key={pos}
            aria-hidden="true"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 0.28,
              delay: 0.08 + idx * 0.03,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`pointer-events-none absolute h-2.5 w-2.5 ${pos} ${handleBg}`}
          />
        ) : (
          <span
            key={pos}
            aria-hidden="true"
            className={`pointer-events-none absolute h-2.5 w-2.5 ${pos} ${handleBg}`}
          />
        )
      )}

      {/* Optional acid-lime studio selection cursor with lifelike glide */}
      {showCursor && (
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          initial={{ opacity: 0, x: 18, y: 18 }}
          animate={{
            opacity: 1,
            x: [0, -3, 0],
            y: [0, -3, 0],
          }}
          transition={{
            opacity: { duration: 0.35, delay: 0.35 },
            x: { duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
            y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
          }}
          className="pointer-events-none absolute -bottom-4 -right-3 sm:-bottom-6 sm:-right-6 h-6 w-6 sm:h-7 sm:w-7 drop-shadow-[0_2px_10px_rgba(184,255,44,0.45)]"
          fill="none"
        >
          <path
            d="M4 3L12.2 24.5L15.4 16.3L23.6 13.1L4 3Z"
            fill="#B8FF2C"
            stroke="#0A0A0B"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </motion.svg>
      )}

      {children}
    </div>
  );
}
