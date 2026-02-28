import React from 'react';
import { motion } from 'framer-motion';
interface EventCardProps {
  title: string;
  date: string;
  time: string;
  venue: string;
  image: string;
  mapUrl?: string;
  index?: number;
}
export function EventCard({
  title,
  date,
  time,
  venue,
  image,
  mapUrl,
  index = 0
}: EventCardProps) {
  const handleMapClick = () => {
    const url = mapUrl || 'https://www.google.com/maps/place/CR+MAHAL+-+Wedding+Hall+%7C+Rooms+%7C+Catering+Services/@9.9045412,78.1573045,17z/data=!3m1!4b1!4m6!3m5!1s0x3b00c4fcdd47933f:0xd237b65dd83a0051!8m2!3d9.9045359!4d78.1598794!16s%2Fg%2F11cs24r8b6?entry=ttu&g_ep=EgoyMDI2MDIyNS4wIKXMDSoASAFQAw%3D%3D';
    window.open(url, '_blank', 'noopener,noreferrer');
  };
  return (
    <motion.div
      className="flex flex-col mb-12 relative"
      initial={{
        opacity: 0,
        y: 40
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        margin: '-50px'
      }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: 'easeOut'
      }}>

      {/* Top Image */}
      <div className="w-full h-64 md:h-72 overflow-hidden shadow-md z-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />

      </div>

      {/* Bordered Content Box overlapping the image */}
      <div className="relative z-10 mx-4 -mt-12 bg-white p-6 shadow-xl">
        {/* Decorative Border */}
        <div className="absolute inset-2 border border-gray-200 pointer-events-none">
          {/* Top Left Corner */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="absolute -top-[1px] -left-[1px]">

            <path
              d="M0 24V0H24"
              stroke="#8B1A2F"
              strokeWidth="1"
              strokeOpacity="0.4" />

            <circle cx="4" cy="4" r="2" fill="#8B1A2F" fillOpacity="0.4" />
          </svg>
          {/* Top Right Corner */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="absolute -top-[1px] -right-[1px]"
            style={{
              transform: 'scaleX(-1)'
            }}>

            <path
              d="M0 24V0H24"
              stroke="#8B1A2F"
              strokeWidth="1"
              strokeOpacity="0.4" />

            <circle cx="4" cy="4" r="2" fill="#8B1A2F" fillOpacity="0.4" />
          </svg>
          {/* Bottom Left Corner */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="absolute -bottom-[1px] -left-[1px]"
            style={{
              transform: 'scaleY(-1)'
            }}>

            <path
              d="M0 24V0H24"
              stroke="#8B1A2F"
              strokeWidth="1"
              strokeOpacity="0.4" />

            <circle cx="4" cy="4" r="2" fill="#8B1A2F" fillOpacity="0.4" />
          </svg>
          {/* Bottom Right Corner */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="absolute -bottom-[1px] -right-[1px]"
            style={{
              transform: 'scale(-1)'
            }}>

            <path
              d="M0 24V0H24"
              stroke="#8B1A2F"
              strokeWidth="1"
              strokeOpacity="0.4" />

            <circle cx="4" cy="4" r="2" fill="#8B1A2F" fillOpacity="0.4" />
          </svg>
        </div>

        {/* Content */}
        <div className="text-center relative z-20 pt-2">
          <h3 className="font-heading text-2xl text-maroon mb-3">{title}</h3>

          <div className="space-y-1 mb-5">
            <p className="font-body text-sm text-gray-700">{date}</p>
            <p className="font-body text-sm text-gray-700">{time}</p>
            <p className="font-body text-sm text-gray-700 mt-2">
              Venue : {venue}
            </p>
          </div>

          <button
            onClick={handleMapClick}
            className="inline-block bg-pink text-white font-body text-sm px-6 py-2 rounded-full shadow-md hover:bg-maroon transition-colors duration-300">

            View Map
          </button>
        </div>
      </div>
    </motion.div>);

}