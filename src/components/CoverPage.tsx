import React from 'react';
import { motion } from 'framer-motion';
import { HeartIcon, QrCodeIcon } from 'lucide-react';
import { FloralOverlay } from './FloralOverlay';
interface CoverPageProps {
  onBrideClick: () => void;
  onGroomClick: () => void;
  onQRClick: () => void;
}
function CouplePhoto() {
  return (
    <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl">
      {/* Gradient background simulating couple photo */}
      <div
        className="absolute inset-0"
        style={{
          background:
          'linear-gradient(160deg, #2D1018 0%, #4A1828 30%, #3D1520 60%, #1A0A0E 100%)'
        }} />

      {/* Decorative radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
          'radial-gradient(ellipse 60% 70% at 50% 40%, rgba(196, 149, 106, 0.15) 0%, transparent 70%)'
        }} />


      {/* SVG couple silhouette */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg width="220" height="280" viewBox="0 0 220 280" fill="none">
          {/* Groom silhouette */}
          <ellipse
            cx="80"
            cy="200"
            rx="32"
            ry="55"
            fill="#8B1A2F"
            fillOpacity="0.5" />

          <circle cx="80" cy="135" r="22" fill="#8B1A2F" fillOpacity="0.5" />
          {/* Sherwani detail */}
          <path
            d="M60 170 Q80 160, 100 170 L105 220 Q80 230, 55 220Z"
            fill="#6B1224"
            fillOpacity="0.6" />

          <line
            x1="80"
            y1="170"
            x2="80"
            y2="220"
            stroke="#D4A853"
            strokeWidth="1.5"
            strokeOpacity="0.5" />


          {/* Bride silhouette */}
          <ellipse
            cx="140"
            cy="205"
            rx="36"
            ry="58"
            fill="#C4956A"
            fillOpacity="0.4" />

          <circle cx="140" cy="135" r="22" fill="#C4956A" fillOpacity="0.4" />
          {/* Lehenga detail */}
          <path
            d="M108 175 Q140 162, 172 175 L180 240 Q140 255, 100 240Z"
            fill="#A87850"
            fillOpacity="0.4" />


          {/* Joined hands */}
          <path
            d="M100 185 Q110 180, 120 185"
            stroke="#D4A853"
            strokeWidth="3"
            strokeLinecap="round"
            strokeOpacity="0.7" />


          {/* Heart */}
          <path
            d="M110 100 C110 100, 103 92, 97 94 C91 96, 91 104, 110 114 C129 104, 129 96, 123 94 C117 92, 110 100, 110 100Z"
            fill="#F4C2C2"
            fillOpacity="0.8" />


          {/* Floral top decoration */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => {
            const rad = angle * Math.PI / 180;
            const x = 110 + 90 * Math.cos(rad);
            const y = 50 + 30 * Math.sin(rad);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                fill="#D4A853"
                fillOpacity="0.4" />);


          })}
        </svg>
      </div>

      {/* Bottom gradient overlay */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: 'linear-gradient(to top, #1A0A0E, transparent)'
        }} />


      {/* Top floral overlay */}
      <div className="absolute top-0 left-0 right-0 h-24 flex justify-between px-2 pt-2 pointer-events-none">
        <FloralOverlay variant="corner" color="gold" />
        <div
          style={{
            transform: 'scaleX(-1)'
          }}>

          <FloralOverlay variant="corner" color="gold" />
        </div>
      </div>

      {/* Names overlay at bottom */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="font-script text-4xl text-shimmer">Arjun & Priya</p>
        <p
          className="font-elegant italic text-xs tracking-widest mt-1"
          style={{
            color: '#C4956A'
          }}>

          Together Forever
        </p>
      </div>
    </div>);

}
export function CoverPage({
  onBrideClick,
  onGroomClick,
  onQRClick
}: CoverPageProps) {
  return (
    <motion.div
      className="min-h-screen w-full flex flex-col relative overflow-hidden"
      style={{
        background:
        'linear-gradient(180deg, #1A0A0E 0%, #2D1018 50%, #1A0A0E 100%)'
      }}
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      exit={{
        opacity: 0,
        x: -40
      }}
      transition={{
        duration: 0.6
      }}>

      <FloralOverlay variant="petals" />
      <FloralOverlay variant="full" className="opacity-10" />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-5 pb-2">
        <div>
          <p
            className="font-heading text-xs tracking-[0.3em] uppercase"
            style={{
              color: '#C4956A'
            }}>

            Wedding Invitation
          </p>
        </div>
        <motion.button
          onClick={onQRClick}
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{
            background: 'rgba(139, 26, 47, 0.3)',
            border: '1px solid rgba(139, 26, 47, 0.6)',
            color: '#F4C2C2'
          }}
          whileTap={{
            scale: 0.9
          }}
          whileHover={{
            background: 'rgba(139, 26, 47, 0.5)'
          }}
          aria-label="Show QR code">

          <QrCodeIcon size={18} />
        </motion.button>
      </div>

      {/* Top floral border */}
      <motion.div
        className="px-5 mb-3 relative z-10"
        initial={{
          opacity: 0,
          scaleX: 0
        }}
        animate={{
          opacity: 1,
          scaleX: 1
        }}
        transition={{
          delay: 0.3,
          duration: 0.8
        }}>

        <FloralOverlay variant="divider" color="gold" />
      </motion.div>

      {/* Couple photo */}
      <motion.div
        className="px-5 relative z-10"
        initial={{
          opacity: 0,
          scale: 0.95,
          y: 20
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }}
        transition={{
          delay: 0.2,
          duration: 0.7,
          ease: 'easeOut'
        }}>

        <div
          className="rounded-2xl overflow-hidden"
          style={{
            boxShadow:
            '0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(212, 168, 83, 0.3), 0 0 40px rgba(139, 26, 47, 0.3)'
          }}>

          <CouplePhoto />
        </div>
      </motion.div>

      {/* Date & details */}
      <motion.div
        className="px-5 mt-5 text-center relative z-10"
        initial={{
          opacity: 0,
          y: 15
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 0.5,
          duration: 0.6
        }}>

        <p
          className="font-elegant italic text-sm"
          style={{
            color: '#C4956A'
          }}>

          Sunday, March 17, 2025
        </p>
        <p
          className="font-body text-xs mt-1"
          style={{
            color: '#F4C2C2',
            opacity: 0.7
          }}>

          Royal Palace Banquet Hall, Mumbai
        </p>
      </motion.div>

      {/* Divider */}
      <motion.div
        className="px-5 mt-4 relative z-10"
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 0.6,
          duration: 0.5
        }}>

        <FloralOverlay variant="divider" color="sandal" />
      </motion.div>

      {/* CTA text */}
      <motion.p
        className="text-center font-heading text-sm tracking-widest uppercase mt-2 mb-4 relative z-10"
        style={{
          color: '#F4C2C2',
          opacity: 0.8
        }}
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 0.8
        }}
        transition={{
          delay: 0.7,
          duration: 0.5
        }}>

        Explore the Invitation
      </motion.p>

      {/* Bride & Groom buttons */}
      <motion.div
        className="px-5 pb-8 flex gap-4 relative z-10"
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
          duration: 0.6,
          ease: 'easeOut'
        }}>

        {/* Bride button */}
        <motion.button
          onClick={onBrideClick}
          className="flex-1 py-4 rounded-2xl flex flex-col items-center gap-2 relative overflow-hidden"
          style={{
            background:
            'linear-gradient(135deg, #8B1A2F 0%, #A82840 50%, #8B1A2F 100%)',
            border: '1px solid rgba(244, 194, 194, 0.3)',
            boxShadow: '0 8px 30px rgba(139, 26, 47, 0.5)'
          }}
          whileTap={{
            scale: 0.97
          }}
          whileHover={{
            boxShadow:
            '0 12px 40px rgba(139, 26, 47, 0.7), 0 0 20px rgba(244, 194, 194, 0.2)'
          }}>

          <div className="absolute inset-0 opacity-10">
            <FloralOverlay variant="full" color="rose" />
          </div>
          <HeartIcon
            size={22}
            fill="#F4C2C2"
            style={{
              color: '#F4C2C2'
            }} />

          <span
            className="font-heading text-lg font-semibold relative z-10"
            style={{
              color: '#FFF8F0'
            }}>

            Bride
          </span>
          <span
            className="font-script text-2xl relative z-10"
            style={{
              color: '#F4C2C2'
            }}>

            Priya
          </span>
        </motion.button>

        {/* Groom button */}
        <motion.button
          onClick={onGroomClick}
          className="flex-1 py-4 rounded-2xl flex flex-col items-center gap-2 relative overflow-hidden"
          style={{
            background:
            'linear-gradient(135deg, #7A5030 0%, #C4956A 50%, #7A5030 100%)',
            border: '1px solid rgba(212, 168, 83, 0.3)',
            boxShadow: '0 8px 30px rgba(196, 149, 106, 0.4)'
          }}
          whileTap={{
            scale: 0.97
          }}
          whileHover={{
            boxShadow:
            '0 12px 40px rgba(212, 168, 83, 0.6), 0 0 20px rgba(240, 216, 144, 0.2)'
          }}>

          <div className="absolute inset-0 opacity-10">
            <FloralOverlay variant="full" color="sandal" />
          </div>
          <HeartIcon
            size={22}
            fill="#D4A853"
            style={{
              color: '#D4A853'
            }} />

          <span
            className="font-heading text-lg font-semibold relative z-10"
            style={{
              color: '#1A0A0E'
            }}>

            Groom
          </span>
          <span
            className="font-script text-2xl relative z-10"
            style={{
              color: '#1A0A0E'
            }}>

            Arjun
          </span>
        </motion.button>
      </motion.div>

      {/* Bottom floral border */}
      <motion.div
        className="px-5 pb-4 relative z-10"
        initial={{
          opacity: 0,
          scaleX: 0
        }}
        animate={{
          opacity: 1,
          scaleX: 1
        }}
        transition={{
          delay: 1,
          duration: 0.8
        }}>

        <FloralOverlay variant="divider" color="gold" />
      </motion.div>
    </motion.div>);

}