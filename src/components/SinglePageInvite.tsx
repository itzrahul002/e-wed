import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRightIcon,
  ArrowLeftIcon,
  QrCodeIcon,
  PlayCircleIcon
} from
  'lucide-react';
import { FloralOverlay } from './FloralOverlay';
import { EventCard } from './EventCard';
import { QRCodeModal } from './QRCodeModal';
function VideoPlaceholder({ label }: { label: string; }) {
  const [playing, setPlaying] = useState(false);
  return (
    <motion.div
      className="relative w-full aspect-video rounded-2xl overflow-hidden cursor-pointer mb-8"
      style={{
        background: 'linear-gradient(135deg, #FDFBF7 0%, #0b0101 100%)',
        border: '2px solid rgba(232, 160, 191, 0.6)',
        boxShadow: '0 8px 30px rgba(139, 26, 47, 0.1)'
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
                fill="#8B1A2F"
                transform={`rotate(${angle} ${x} ${y})`} />);


          })}
          <circle
            cx="100"
            cy="60"
            r="30"
            fill="none"
            stroke="#8B1A2F"
            strokeWidth="1" />

          <circle cx="100" cy="60" r="15" fill="#8B1A2F" fillOpacity="0.3" />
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
              color: '#8B1A2F',
              filter: 'drop-shadow(0 0 12px rgba(139, 26, 47, 0.3))'
            }} />

        </motion.div>
        <p className="font-heading text-sm tracking-wider text-maroon">
          {label}
        </p>
        <p className="font-body text-xs text-gray-500">Tap to play</p>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-2 left-2 opacity-50">
        <FloralOverlay variant="corner" color="pink" />
      </div>
      <div
        className="absolute top-2 right-2 opacity-50"
        style={{
          transform: 'scaleX(-1)'
        }}>

        <FloralOverlay variant="corner" color="pink" />
      </div>
    </motion.div>);

}
export function SinglePageInvite() {
  const [view, setView] = useState<'welcome' | 'bride' | 'groom'>('welcome');
  const [showQR, setShowQR] = useState(false);
  return (
    <>
      <AnimatePresence mode="wait">
        {view === 'welcome' ?
          <motion.div
            key="welcome"
            className="w-full h-screen bg-white flex flex-col justify-between items-center relative overflow-hidden"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0,
              y: -50
            }}
            transition={{
              duration: 0.8
            }}>

            {/* Top Mandala */}
            <div className="w-full flex justify-center -mt-24 opacity-60">
              <FloralOverlay
                variant="mandala"
                color="pink"
                animate={false}
                className="w-64 h-64" />

            </div>

            {/* Center Image & Buttons */}
            {/*    <div className="relative w-full aspect-square max-h-[50vh] overflow-hidden shadow-xl">
              <img
                src="./couple.png"
                alt="Couple"
                className="w-full h-full object-cover object-top" />

              <div className="absolute inset-0 bg-black/20" />

              <div className="absolute inset-0 flex flex-col items-center justify-center p-3">
                

                <div className="flex flex-col gap-3 w-48">
                  <button
                    onClick={() => setView('bride')}
                    className="bg-[#B22222] text-white font-script text-2xl py-2 px-6 rounded shadow-lg flex items-center justify-between hover:bg-maroon transition-colors border border-white/20">

                    Bride
                    <div className="bg-white rounded-full p-0.5">
                      <ChevronRightIcon size={16} className="text-[#B22222]" />
                    </div>
                  </button>

                  <button
                    onClick={() => setView('groom')}
                    className="bg-[#B22222] text-white font-script text-2xl py-2 px-6 rounded shadow-lg flex items-center justify-between hover:bg-maroon transition-colors border border-white/20">

                    Groom
                    <div className="bg-white rounded-full p-0.5">
                      <ChevronRightIcon size={16} className="text-[#B22222]" />
                    </div>
                  </button>
                </div>
              </div>
            </div> */}

            {/* Center Image */}
            <div className="flex flex-col items-center justify-center mt-6">

              {/* Round Couple Image */}
              <div className="w-64 h-64 rounded-full overflow-hidden shadow-2xl border-4 border-pink/30">
                <img
                  src="./couple.png"
                  alt="Couple"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Buttons Below Image */}
              <div className="flex flex-col gap-4 w-56 mt-8">

                <button
                  onClick={() => setView('bride')}
                  className="bg-[#B22222] text-white font-script text-2xl py-3 px-6 rounded-full shadow-lg flex items-center justify-between hover:bg-maroon transition-all duration-300"
                >
                  Bride
                  <div className="bg-white rounded-full p-1">
                    <ChevronRightIcon size={16} className="text-[#B22222]" />
                  </div>
                </button>

                <button
                  onClick={() => setView('groom')}
                  className="bg-[#B22222] text-white font-script text-2xl py-3 px-6 rounded-full shadow-lg flex items-center justify-between hover:bg-maroon transition-all duration-300"
                >
                  Groom
                  <div className="bg-white rounded-full p-1">
                    <ChevronRightIcon size={16} className="text-[#B22222]" />
                  </div>
                </button>

              </div>
            </div>

            {/* Bottom Mandala */}
            <div className="w-full flex justify-center -mb-24 opacity-60">
              <FloralOverlay
                variant="mandala"
                color="pink"
                animate={false}
                className="w-64 h-64" />

            </div>
          </motion.div> :

          <motion.div
            key={`details-${view}`}
            className="w-full bg-white min-h-screen pb-20 relative"
            initial={{
              opacity: 0,
              y: 50
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8
            }}>

            <FloralOverlay variant="petals" />

            {/* Fixed Navigation Bar */}
            <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 py-4 pointer-events-none">
              <div className="w-full max-w-md mx-auto flex justify-between items-center pointer-events-auto">
                <button
                  onClick={() => setView('welcome')}
                  className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full shadow-md flex items-center justify-center text-maroon hover:bg-pink hover:text-white transition-colors border border-pink/30"
                  aria-label="Go back">

                  <ArrowLeftIcon size={20} />
                </button>
                <button
                  onClick={() => setShowQR(true)}
                  className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full shadow-md flex items-center justify-center text-maroon hover:bg-pink hover:text-white transition-colors border border-pink/30"
                  aria-label="Show QR Code">

                  <QrCodeIcon size={20} />
                </button>
              </div>
            </div>

            {/* 1. Hero Section */}
            <section className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
              <video
                src={view === 'bride' ? './video/bride.mp4' : './video/groom.mp4'}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover object-top" />

              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-white" />
            </section>

            {/* 2. Intro Section */}
            <section className="text-center px-6 -mt-16 relative z-10">
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.8
                }}>

                <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg mb-6">
                  <FloralOverlay
                    variant="mandala"
                    color="pink"
                    animate={false}
                    className="w-20 h-20 opacity-60" />

                </div>

                <h2 className="font-heading text-5xl md:text-6xl text-maroon mb-2">
                  {view === 'bride' ? 'Priya' : 'Arjun'}
                </h2>


                {view === 'bride' ?
                  <>
                    <div className="flex items-center justify-between mb-10">
                      <div className="text-center flex-1 pr-4">

                        <p className="font-script text-xl text-gray">
                          Daughter of
                        </p>
                        <p className="font-heading text-xl text-maroon font-semibold">
                          Mr. Rajesh & Mrs. Kavita
                        </p>
                      </div>

                    </div>
                  </> :

                  <>

                    <div className="flex items-center justify-between mb-10">
                      <div className="text-center flex-1 pr-4">

                        <p className="font-script text-xl text-gray">
                          Son of
                        </p>
                        <p className="font-heading text-xl text-maroon font-semibold">
                          Mr. Vikram & Mrs. Meena
                        </p>
                      </div>

                    </div>

                  </>
                }

                <section className="mt-16 px-4">
                  <motion.div
                    className="grid grid-cols-2 gap-6 justify-items-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                  >
                    <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-pink/30">
                      <img
                        src="./bride.png"
                        alt="Gallery 1"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg border-4 border-pink/30">
                      <img
                        src="./groom.png"
                        alt="Gallery 2"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </motion.div>
                </section>


                <p className="font-elegant italic text-gray-500 mb-1">
                  save the date
                </p>
                <p className="font-heading text-xl text-maroon font-semibold mb-6">
                  26th March 2026
                </p>

                <h1 className="font-heading text-5xl md:text-6xl text-maroon mb-2">
                  Priya & Arjun
                </h1>

                <p className="font-script text-3xl text-gray-600 mb-6">
                  We are getting married!
                </p>



                <button className="bg-pink text-white font-body px-8 py-2 rounded-full shadow-md hover:bg-maroon transition-colors duration-300">
                  save
                </button>
              </motion.div>
            </section>

            {/* 3. Gallery Section */}


            {/* 4. Person Specific Section */}
            <section className="px-6 text-center">
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.8
                }}>

                {/* <h2 className="font-heading text-3xl text-maroon mb-2">
                  {view === 'bride' ? 'The Bride' : 'The Groom'}
                </h2>
                <FloralOverlay
                  variant="divider"
                  color="pink"
                  className="mb-10" /> */}


                {/*  {view === 'bride' ?
              <>
                    <VideoPlaceholder label="Bride's Story" />
                    <div className="flex items-center justify-between mb-10">
                      <div className="text-left flex-1 pr-4">
                        <h3 className="font-script text-4xl text-maroon mb-1">
                          Ms. Priya
                        </h3>
                        <p className="font-body text-xs text-gray-500">
                          Daughter of
                          <br />
                          Mr. Rajesh & Mrs. Kavita
                        </p>
                      </div>
                      <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-pink/30 shadow-lg">
                        <img
                      src="https://images.unsplash.com/photo-1596455607563-ad6193f76b17?auto=format&fit=crop&w=400&q=80"
                      alt="Bride"
                      className="w-full h-full object-cover" />

                      </div>
                    </div>
                  </> :

              <>
                    <VideoPlaceholder label="Groom's Story" />
                    <div className="flex items-center justify-between mb-10">
                      <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-pink/30 shadow-lg">
                        <img
                      src="https://images.unsplash.com/photo-1613274554329-70f997f5789f?auto=format&fit=crop&w=400&q=80"
                      alt="Groom"
                      className="w-full h-full object-cover" />

                      </div>
                      <div className="text-right flex-1 pl-4">
                        <h3 className="font-script text-4xl text-maroon mb-1">
                          Mr. Arjun
                        </h3>
                        <p className="font-body text-xs text-gray-500">
                          Son of
                          <br />
                          Mr. Vikram & Mrs. Meena
                        </p>
                      </div>
                    </div>
                  </>
              } */}
              </motion.div>
            </section>

            {/* 5. Functions Section */}
            <section className="mt-50">
              <motion.div
                className="text-center mb-10"
                initial={{
                  opacity: 0,
                  y: 20
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.8
                }}>

                {/* Decorative branch/leaf SVG */}
                <svg
                  width="60"
                  height="40"
                  viewBox="0 0 60 40"
                  fill="none"
                  className="mx-auto mb-2 opacity-60">

                  <path
                    d="M10 30 Q 30 10, 50 30"
                    stroke="#8B1A2F"
                    strokeWidth="1.5"
                    fill="none" />

                  <circle cx="30" cy="15" r="3" fill="#E8A0BF" />
                  <circle cx="20" cy="22" r="2" fill="#E8A0BF" />
                  <circle cx="40" cy="22" r="2" fill="#E8A0BF" />
                </svg>
                <h2 className="font-heading text-2xl tracking-[0.2em] text-maroon uppercase">
                  Functions
                </h2>
                <div className="flex justify-center gap-2 mt-2">
                  <div className="w-1.5 h-1.5 bg-pink rounded-full rotate-45"></div>
                  <div className="w-1.5 h-1.5 bg-maroon rounded-full rotate-45"></div>
                  <div className="w-1.5 h-1.5 bg-pink rounded-full rotate-45"></div>
                </div>
              </motion.div>

              <div className="px-4">
                <EventCard
                  title="Devkarya & Mehandi"
                  date="March 25, 2026 Wednesday"
                  time="10:00 am"
                  venue="At sweet home, Chennai"
                  image="./15.jpg"
                  index={0} />

                <EventCard
                  title="Haldi"
                  date="March 25, 2026 Wednesday"
                  time="11:00 am"
                  venue="At sweet home, Chennai"
                  image="./12.jpg"
                  index={1} />

                <EventCard
                  title="Wedding"
                  date="March 26, 2025 Thursday"
                  time="Muhurtham : 11:35 am"
                  venue="Murugan Temple, Madurai"
                  image="./13.jpg"
                  index={2} />

                <EventCard
                  title="Reception"
                  date="March 27, 2025 Friday"
                  time="6:00 pm"
                  venue="CR Mahal, Madurai"
                  image="./14.jpg"
                  index={3} />

              </div>
            </section>

            {/* 6. Footer */}
            <section className="mt-12 relative h-[40vh] overflow-hidden flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80"
                alt="Footer background"
                className="absolute inset-0 w-full h-full object-cover opacity-30" />

              <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px]" />

              <motion.div
                className="relative z-10 text-center px-6"
                initial={{
                  opacity: 0,
                  scale: 0.9
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  duration: 0.8
                }}>

                <h2 className="font-heading text-3xl text-maroon leading-relaxed">
                  You are invited
                  <br />
                  to
                  <br />
                  celebrate with us!
                </h2>
                <FloralOverlay
                  variant="divider"
                  color="pink"
                  className="mt-6" />

              </motion.div>
            </section>
          </motion.div>
        }
      </AnimatePresence>

      <QRCodeModal isOpen={showQR} onClose={() => setShowQR(false)} />
    </>);

}