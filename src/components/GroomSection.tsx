import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PlayCircleIcon, HeartIcon } from 'lucide-react';
import { NavigationBar } from './NavigationBar';
import { FloralOverlay } from './FloralOverlay';
import { EventCard } from './EventCard';
interface GroomSectionProps {
  onBack: () => void;
}
function VideoPlaceholder({ label }: {label: string;}) {
  const [playing, setPlaying] = useState(false);
  return (
    <motion.div
      className="relative w-full aspect-video rounded-2xl overflow-hidden cursor-pointer"
      style={{
        background:
        'linear-gradient(135deg, #1A0A0E 0%, #3A2010 40%, #2D1A08 70%, #1A0A0E 100%)',
        border: '2px solid rgba(196, 149, 106, 0.6)',
        boxShadow: '0 8px 30px rgba(196, 149, 106, 0.3)'
      }}
      whileTap={{
        scale: 0.98
      }}
      onClick={() => setPlaying(!playing)}>

      {/* Decorative SVG */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <svg width="200" height="120" viewBox="0 0 200 120" fill="none">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = angle * Math.PI / 180;
            const x = 100 + 45 * Math.cos(rad);
            const y = 60 + 45 * Math.sin(rad);
            return (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx="4"
                ry="6"
                fill="#D4A853"
                transform={`rotate(${angle} ${x} ${y})`} />);


          })}
          <circle
            cx="100"
            cy="60"
            r="30"
            fill="none"
            stroke="#D4A853"
            strokeWidth="1" />

          <circle cx="100" cy="60" r="15" fill="#D4A853" fillOpacity="0.3" />
        </svg>
      </div>

      {/* Play button */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <motion.div
          animate={
          playing ?
          {
            scale: [1, 1.2, 1]
          } :
          {
            scale: [1, 1.05, 1]
          }
          }
          transition={{
            duration: 1.5,
            repeat: Infinity
          }}>

          <PlayCircleIcon
            size={56}
            style={{
              color: '#D4A853',
              filter: 'drop-shadow(0 0 12px rgba(212, 168, 83, 0.6))'
            }} />

        </motion.div>
        <p
          className="font-heading text-sm tracking-wider"
          style={{
            color: '#D4A853'
          }}>

          {label}
        </p>
        <p
          className="font-body text-xs"
          style={{
            color: '#C4956A'
          }}>

          Tap to play
        </p>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-2 left-2 opacity-50">
        <FloralOverlay variant="corner" color="sandal" />
      </div>
      <div
        className="absolute top-2 right-2 opacity-50"
        style={{
          transform: 'scaleX(-1)'
        }}>

        <FloralOverlay variant="corner" color="sandal" />
      </div>
    </motion.div>);

}
export function GroomSection({ onBack }: GroomSectionProps) {
  return (
    <motion.div
      className="min-h-screen w-full flex flex-col relative"
      style={{
        background:
        'linear-gradient(180deg, #1A0A0E 0%, #1E1208 30%, #1A0A0E 100%)'
      }}
      initial={{
        opacity: 0,
        x: 60
      }}
      animate={{
        opacity: 1,
        x: 0
      }}
      exit={{
        opacity: 0,
        x: 60
      }}
      transition={{
        duration: 0.5,
        ease: 'easeOut'
      }}>

      <FloralOverlay variant="petals" />

      {/* Navigation */}
      <NavigationBar onBack={onBack} title="The Groom" subtitle="Arjun Patel" />

      <div className="flex-1 px-5 pb-10 space-y-6 relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center pt-6"
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.2,
            duration: 0.6
          }}>

          <div className="flex justify-center mb-3">
            <FloralOverlay
              variant="mandala"
              color="sandal"
              animate={false}
              className="w-20 h-20 opacity-70" />

          </div>
          <p
            className="font-heading text-xs tracking-[0.3em] uppercase mb-2"
            style={{
              color: '#C4956A'
            }}>

            Introducing
          </p>
          <h1
            className="font-script text-5xl"
            style={{
              color: '#D4A853',
              textShadow: '0 0 20px rgba(212, 168, 83, 0.5)'
            }}>

            The Groom
          </h1>
          <FloralOverlay variant="divider" color="sandal" className="mt-3" />
        </motion.div>

        {/* Video section */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.3,
            duration: 0.6
          }}>

          <VideoPlaceholder label="Groom's Story" />
        </motion.div>

        {/* Groom name & family */}
        <motion.div
          className="text-center py-4"
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.4,
            duration: 0.6
          }}>

          <h2 className="font-script text-5xl mb-2 text-shimmer">
            Arjun Patel
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <HeartIcon
              size={12}
              fill="#C4956A"
              style={{
                color: '#C4956A'
              }} />

            <p
              className="font-heading text-xs tracking-[0.25em] uppercase"
              style={{
                color: '#C4956A'
              }}>

              Son of
            </p>
            <HeartIcon
              size={12}
              fill="#C4956A"
              style={{
                color: '#C4956A'
              }} />

          </div>

          <div
            className="mx-auto max-w-xs rounded-2xl p-5"
            style={{
              background: 'rgba(30, 18, 8, 0.8)',
              border: '1px solid rgba(196, 149, 106, 0.4)',
              backdropFilter: 'blur(8px)'
            }}>

            <div className="flex items-center justify-center gap-3 mb-3">
              <div
                className="flex-1 h-px"
                style={{
                  background: 'linear-gradient(90deg, transparent, #D4A853)'
                }} />

              <span
                style={{
                  color: '#D4A853',
                  fontSize: '18px'
                }}>

                ♦
              </span>
              <div
                className="flex-1 h-px"
                style={{
                  background: 'linear-gradient(90deg, #D4A853, transparent)'
                }} />

            </div>
            <p
              className="font-heading text-base font-semibold mb-1"
              style={{
                color: '#FFF8F0'
              }}>

              Shri Vikram Patel
            </p>
            <p
              className="font-body text-xs mb-3"
              style={{
                color: '#C4956A'
              }}>

              Father
            </p>
            <div className="flex items-center justify-center gap-3 mb-3">
              <div
                className="flex-1 h-px"
                style={{
                  background:
                  'linear-gradient(90deg, transparent, rgba(212,168,83,0.4))'
                }} />

              <span
                style={{
                  color: '#C4956A',
                  fontSize: '12px'
                }}>

                ✦
              </span>
              <div
                className="flex-1 h-px"
                style={{
                  background:
                  'linear-gradient(90deg, rgba(212,168,83,0.4), transparent)'
                }} />

            </div>
            <p
              className="font-heading text-base font-semibold mb-1"
              style={{
                color: '#FFF8F0'
              }}>

              Smt. Meena Patel
            </p>
            <p
              className="font-body text-xs"
              style={{
                color: '#C4956A'
              }}>

              Mother
            </p>
          </div>
        </motion.div>

        {/* Events section */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.5,
            duration: 0.6
          }}>

          <div className="text-center mb-5">
            <p
              className="font-heading text-xs tracking-[0.3em] uppercase"
              style={{
                color: '#C4956A'
              }}>

              Celebrations
            </p>
            <FloralOverlay variant="divider" color="sandal" className="mt-2" />
          </div>

          <div className="space-y-5">
            <EventCard
              type="mehandi"
              title="Mehandi Ceremony"
              date="Friday, March 15, 2025"
              time="4:00 PM onwards"
              place="Sharma Residence, 123 Garden Lane, Andheri West, Mumbai"
              mapUrl="https://maps.google.com/?q=Andheri+West+Mumbai"
              variant="sandal"
              index={0} />

            <EventCard
              type="wedding"
              title="Wedding Ceremony"
              date="Sunday, March 17, 2025"
              time="11:00 AM onwards"
              place="Royal Palace Banquet Hall, Juhu, Mumbai"
              mapUrl="https://maps.google.com/?q=Juhu+Mumbai"
              variant="sandal"
              index={1} />

          </div>
        </motion.div>

        {/* Bottom decoration */}
        <motion.div
          className="text-center pb-4"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.8,
            duration: 0.5
          }}>

          <FloralOverlay variant="divider" color="sandal" />
          <p
            className="font-elegant italic text-sm mt-3"
            style={{
              color: '#D4AA85',
              opacity: 0.6
            }}>

            With love & blessings
          </p>
        </motion.div>
      </div>
    </motion.div>);

}