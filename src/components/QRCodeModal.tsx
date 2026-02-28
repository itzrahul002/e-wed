import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon, ShareIcon } from 'lucide-react';
import { FloralOverlay } from './FloralOverlay';
interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}
function QRPattern() {
  // Beautiful SVG QR code placeholder pattern
  const cells: {
    x: number;
    y: number;
    size: number;
  }[] = [];
  const pattern = [
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  [1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1],
  [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0],
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1]];

  pattern.forEach((row, r) => {
    row.forEach((cell, c) => {
      if (cell) {
        cells.push({
          x: c * 10,
          y: r * 10,
          size: 9
        });
      }
    });
  });
  return (
    <svg width="170" height="170" viewBox="0 0 170 170" fill="none">
      <rect width="170" height="170" fill="#FDFBF7" rx="8" />
      {cells.map((cell, i) =>
      <rect
        key={i}
        x={cell.x}
        y={cell.y}
        width={cell.size}
        height={cell.size}
        fill="#8B1A2F"
        rx="1" />

      )}
    </svg>);

}
export function QRCodeModal({ isOpen, onClose }: QRCodeModalProps) {
  return (
    <AnimatePresence>
      {isOpen &&
      <>
          {/* Backdrop */}
          <motion.div
          className="fixed inset-0 z-50"
          style={{
            background: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(8px)'
          }}
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          onClick={onClose} />


          {/* Modal */}
          <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}>

            <motion.div
            className="relative w-full max-w-sm rounded-2xl overflow-hidden bg-white"
            style={{
              border: '1px solid #E8A0BF',
              boxShadow: '0 20px 60px rgba(139, 26, 47, 0.15)'
            }}
            initial={{
              scale: 0.8,
              y: 40
            }}
            animate={{
              scale: 1,
              y: 0
            }}
            exit={{
              scale: 0.8,
              y: 40
            }}
            transition={{
              type: 'spring',
              damping: 20,
              stiffness: 300
            }}
            onClick={(e) => e.stopPropagation()}>

              {/* Top border line */}
              <div className="h-1 w-full bg-pink" />

              {/* Close button */}
              <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all bg-pink/10 text-maroon hover:bg-pink/20"
              aria-label="Close QR modal">

                <XIcon size={16} />
              </button>

              <div className="p-8 flex flex-col items-center text-center">
                {/* Header */}
                <div className="mb-2">
                  <FloralOverlay
                  variant="divider"
                  color="pink"
                  className="w-32" />

                </div>
                <h2 className="font-script text-4xl mb-1 text-maroon">
                  Share the Joy
                </h2>
                <p className="font-heading text-xs tracking-widest uppercase mb-6 text-gray-500">
                  Priya & Arjun's Wedding
                </p>

                {/* QR Code */}
                <motion.div
                className="p-3 rounded-xl mb-6 bg-white"
                style={{
                  boxShadow:
                  '0 8px 30px rgba(139, 26, 47, 0.1), 0 0 0 4px rgba(232, 160, 191, 0.3)'
                }}
                initial={{
                  scale: 0
                }}
                animate={{
                  scale: 1
                }}
                transition={{
                  delay: 0.2,
                  type: 'spring',
                  stiffness: 200
                }}>

                  <QRPattern />
                </motion.div>

                {/* Scan text */}
                <p className="font-elegant italic text-base mb-2 text-maroon">
                  Scan to RSVP & view invitation
                </p>
                <p className="font-body text-xs text-gray-500">
                  or share with loved ones
                </p>

                {/* Share button */}
                <motion.button
                className="mt-6 px-8 py-3 flex items-center gap-2 text-sm bg-pink text-white rounded-full shadow-md hover:bg-maroon transition-colors"
                whileTap={{
                  scale: 0.97
                }}
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: "Priya & Arjun's Wedding",
                      url: window.location.href
                    });
                  }
                }}>

                  <ShareIcon size={16} />
                  Share Invitation
                </motion.button>

                <div className="mt-6 w-full">
                  <FloralOverlay variant="divider" color="pink" />
                </div>
              </div>

              {/* Bottom border line */}
              <div className="h-1 w-full bg-pink" />
            </motion.div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}