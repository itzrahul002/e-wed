import React from 'react';
import { motion } from 'framer-motion';
interface FloralOverlayProps {
  variant?: 'corner' | 'divider' | 'full' | 'mandala' | 'petals';
  className?: string;
  animate?: boolean;
  color?: 'maroon' | 'pink' | 'sand';
}
const colorMap = {
  maroon: '#8B1A2F',
  pink: '#E8A0BF',
  sand: '#FDFBF7'
};
export function FloralOverlay({
  variant = 'corner',
  className = '',
  animate = true,
  color = 'pink'
}: FloralOverlayProps) {
  const c = colorMap[color];
  if (variant === 'mandala') {
    return (
      <motion.div
        className={`floral-glow ${className}`}
        animate={
        animate ?
        {
          rotate: 360
        } :
        {}
        }
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'linear'
        }}>

        <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
          {/* Outer petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) =>
          <motion.ellipse
            key={i}
            cx="100"
            cy="60"
            rx="8"
            ry="25"
            fill={c}
            fillOpacity="0.4"
            transform={`rotate(${angle} 100 100)`}
            initial={{
              scale: 0
            }}
            animate={{
              scale: 1
            }}
            transition={{
              delay: i * 0.1,
              duration: 0.5
            }} />

          )}
          {/* Inner petals */}
          {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map(
            (angle, i) =>
            <ellipse
              key={`inner-${i}`}
              cx="100"
              cy="72"
              rx="5"
              ry="16"
              fill={colorMap.maroon}
              fillOpacity="0.3"
              transform={`rotate(${angle} 100 100)`} />


          )}
          {/* Center circles */}
          <circle cx="100" cy="100" r="18" fill={c} fillOpacity="0.2" />
          <circle cx="100" cy="100" r="12" fill={c} fillOpacity="0.4" />
          <circle
            cx="100"
            cy="100"
            r="6"
            fill={colorMap.maroon}
            fillOpacity="0.6" />

        </svg>
      </motion.div>);

  }
  if (variant === 'divider') {
    return (
      <div
        className={`flex items-center justify-center gap-3 my-4 ${className}`}>

        <svg width="120" height="30" viewBox="0 0 120 30" fill="none">
          <path
            d="M10 15 Q 40 5, 60 15 T 110 15"
            stroke={c}
            strokeWidth="1"
            fill="none"
            strokeOpacity="0.6" />

          <circle
            cx="60"
            cy="15"
            r="4"
            fill={colorMap.maroon}
            fillOpacity="0.6" />

          <path
            d="M55 15 Q 60 5, 65 15 Q 60 25, 55 15"
            fill={c}
            fillOpacity="0.8" />

        </svg>
      </div>);

  }
  if (variant === 'corner') {
    return (
      <svg
        width="80"
        height="80"
        viewBox="0 0 80 80"
        fill="none"
        className={className}>

        <path
          d="M5 5 Q5 40, 40 40 Q5 40, 5 75"
          stroke={c}
          strokeWidth="1"
          strokeOpacity="0.4"
          fill="none" />

        <path
          d="M5 5 Q40 5, 40 40 Q40 5, 75 5"
          stroke={c}
          strokeWidth="1"
          strokeOpacity="0.4"
          fill="none" />

        <circle cx="5" cy="5" r="3" fill={colorMap.maroon} fillOpacity="0.5" />
      </svg>);

  }
  if (variant === 'petals') {
    const petals = [
    {
      left: '10%',
      delay: '0s',
      duration: '9s',
      size: 12
    },
    {
      left: '25%',
      delay: '2s',
      duration: '11s',
      size: 8
    },
    {
      left: '45%',
      delay: '4s',
      duration: '8s',
      size: 14
    },
    {
      left: '60%',
      delay: '1s',
      duration: '10s',
      size: 10
    },
    {
      left: '80%',
      delay: '3s',
      duration: '12s',
      size: 9
    },
    {
      left: '90%',
      delay: '5s',
      duration: '9s',
      size: 11
    }];

    return (
      <div
        className={`fixed inset-0 pointer-events-none overflow-hidden ${className}`}
        style={{
          zIndex: 50
        }}>

        {petals.map((p, i) =>
        <div
          key={i}
          className="petal"
          style={{
            left: p.left,
            top: '-20px',
            animationDuration: p.duration,
            animationDelay: p.delay
          }}>

            <svg
            width={p.size}
            height={p.size * 1.5}
            viewBox="0 0 12 18"
            fill="none">

              <ellipse
              cx="6"
              cy="9"
              rx="5"
              ry="8"
              fill={colorMap.pink}
              fillOpacity="0.7"
              transform="rotate(-15 6 9)" />

            </svg>
          </div>
        )}
      </div>);

  }
  // full variant - decorative background pattern
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>

      <svg
        width="100%"
        height="100%"
        viewBox="0 0 480 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        opacity="0.05">

        <circle cx="240" cy="400" r="300" stroke={c} strokeWidth="1" />
        <circle cx="240" cy="400" r="250" stroke={c} strokeWidth="0.5" />
        <circle cx="240" cy="400" r="200" stroke={c} strokeWidth="1" />
      </svg>
    </div>);

}