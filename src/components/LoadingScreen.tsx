import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FloralOverlay } from './FloralOverlay';
interface LoadingScreenProps {
  onComplete: () => void;
}
export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);
  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden bg-white z-50"
      exit={{
        opacity: 0,
        scale: 1.05
      }}
      transition={{
        duration: 0.8
      }}>

      {/* Falling petals */}
      <FloralOverlay variant="petals" />

      {/* Background full floral */}
      <FloralOverlay variant="full" color="pink" className="opacity-30" />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center px-8 text-center">
        {/* Animated mandala */}
        <motion.div
          initial={{
            scale: 0,
            opacity: 0,
            rotate: -180
          }}
          animate={{
            scale: 1,
            opacity: 1,
            rotate: 0
          }}
          transition={{
            duration: 1.2,
            ease: 'easeOut'
          }}
          className="mb-8">

          <FloralOverlay variant="mandala" color="pink" animate={true} />
        </motion.div>

        {/* Invitation text */}
        <motion.p
          className="font-heading text-sm tracking-[0.2em] uppercase mb-4 text-maroon"
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.8,
            duration: 0.8
          }}>

          You are cordially invited
        </motion.p>

        {/* Couple names */}
        <motion.h1
          className="font-script text-6xl text-maroon mb-3"
          initial={{
            opacity: 0,
            scale: 0.8
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            delay: 1.2,
            duration: 0.8,
            ease: 'easeOut'
          }}>

          Priya & Arjun
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="font-elegant italic text-lg text-gray-500"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 1.8,
            duration: 0.8
          }}>

          to celebrate their union
        </motion.p>

        {/* Loading dots */}
        <motion.div
          className="flex gap-2 mt-10"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 2.2,
            duration: 0.5
          }}>

          {[0, 1, 2].map((i) =>
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full bg-pink"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.3
            }} />

          )}
        </motion.div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-4 left-4 opacity-60">
        <FloralOverlay variant="corner" color="pink" />
      </div>
      <div
        className="absolute top-4 right-4 opacity-60"
        style={{
          transform: 'scaleX(-1)'
        }}>

        <FloralOverlay variant="corner" color="pink" />
      </div>
      <div
        className="absolute bottom-4 left-4 opacity-60"
        style={{
          transform: 'scaleY(-1)'
        }}>

        <FloralOverlay variant="corner" color="pink" />
      </div>
      <div
        className="absolute bottom-4 right-4 opacity-60"
        style={{
          transform: 'scale(-1)'
        }}>

        <FloralOverlay variant="corner" color="pink" />
      </div>
    </motion.div>);

}