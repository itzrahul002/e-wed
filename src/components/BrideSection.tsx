import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PlayCircleIcon, HeartIcon } from 'lucide-react';
import { NavigationBar } from './NavigationBar';
import { FloralOverlay } from './FloralOverlay';
import { EventCard } from './EventCard';
interface BrideSectionProps {
  onBack: () => void;
}
function VideoPlaceholder({ label }: {label: string;}) {
  const [playing, setPlaying] = useState(false);
  return (
    <motion.div
      className="video-placeholder relative w-full aspect-video rounded-2xl overflow-hidden cursor-pointer"
      style={{
        border: '2px solid rgba(139, 26, 47, 0.6)',
        boxShadow: '0 8px 30px rgba(139, 26, 47, 0.3)'
      }}
      whileTap={{
        scale: 0.98
      }}
      onClick={() => setPlaying(!playing)}>

      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
          'linear-gradient(135deg, #2D1018 0%, #4A1828 40%, #3D1520 70%, #2D1018 100%)'
        }} />


      {/* Decorative SVG */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <svg width="200" height="120" viewBox="0 0 200 120" fill="none">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
            (angle, i) => {
              const rad = angle * Math.PI / 180;
              const x = 100 + 45 * Math.cos(rad);
              const y = 60 + 45 * Math.sin(rad);
              return <circle key={i} cx={x} cy={y} r="3" fill="#F4C2C2" />;
            }
          )}
          <circle
            cx="100"
            cy="60"
            r="30"
            fill="none"
            stroke="#F4C2C2"
            strokeWidth="1" />

          <circle
            cx="100"
            cy="60"
            r="20"
            fill="none"
            stroke="#D4A853"
            strokeWidth="0.5" />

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
              color: '#F4C2C2',
              filter: 'drop-shadow(0 0 12px rgba(244, 194, 194, 0.6))'
            }} />

        </motion.div>
        <p
          className="font-heading text-sm tracking-wider"
          style={{
            color: '#F4C2C2'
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
        <FloralOverlay variant="corner" color="rose" />
      </div>
      <div
        className="absolute top-2 right-2 opacity-50"
        style={{
          transform: 'scaleX(-1)'
        }}>

        <FloralOverlay variant="corner" color="rose" />
      </div>
    </motion.div>);

}
export function BrideSection({ onBack }: BrideSectionProps) {
  return (
    <motion.div
      className="min-h-screen w-full flex flex-col relative"
      style={{
        background:
        'linear-gradient(180deg, #1A0A0E 0%, #2D1018 30%, #1A0A0E 100%)'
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
      <NavigationBar
        onBack={onBack}
        title="The Bride"
        subtitle="Priya Sharma" />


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
              color="rose"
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
            className="font-script text-5xl text-rose-glow"
            style={{
              color: '#F4C2C2'
            }}>

            The Bride
          </h1>
          <FloralOverlay variant="divider" color="rose" className="mt-3" />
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

          <VideoPlaceholder label="Bride's Story" />
        </motion.div>

        {/* Bride name & family */}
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
            Priya Sharma
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <HeartIcon
              size={12}
              fill="#8B1A2F"
              style={{
                color: '#8B1A2F'
              }} />

            <p
              className="font-heading text-xs tracking-[0.25em] uppercase"
              style={{
                color: '#C4956A'
              }}>

              Daughter of
            </p>
            <HeartIcon
              size={12}
              fill="#8B1A2F"
              style={{
                color: '#8B1A2F'
              }} />

          </div>

          <div
            className="mx-auto max-w-xs rounded-2xl p-5"
            style={{
              background: 'rgba(61, 21, 32, 0.6)',
              border: '1px solid rgba(139, 26, 47, 0.4)',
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

              Shri Rajesh Sharma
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

              Smt. Kavita Sharma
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
            <FloralOverlay variant="divider" color="rose" className="mt-2" />
          </div>

          <div className="space-y-5">
            <EventCard
              type="mehandi"
              title="Mehandi Ceremony"
              date="Friday, March 15, 2025"
              time="4:00 PM onwards"
              place="Sharma Residence, 123 Garden Lane, Andheri West, Mumbai"
              mapUrl="https://maps.google.com/?q=Andheri+West+Mumbai"
              variant="rose"
              index={0} />

            <EventCard
              type="wedding"
              title="Wedding Ceremony"
              date="Sunday, March 17, 2025"
              time="11:00 AM onwards"
              place="Royal Palace Banquet Hall, Juhu, Mumbai"
              mapUrl="https://maps.google.com/?q=Juhu+Mumbai"
              variant="rose"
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

          <FloralOverlay variant="divider" color="rose" />
          <p
            className="font-elegant italic text-sm mt-3"
            style={{
              color: '#F4C2C2',
              opacity: 0.6
            }}>

            With love & blessings
          </p>
        </motion.div>
      </div>
    </motion.div>);

}