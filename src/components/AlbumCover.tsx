import React from 'react';
import { motion } from 'framer-motion';
import { FloralOverlay } from './FloralOverlay';
interface AlbumCoverProps {
  brideName?: string;
  groomName?: string;
  date?: string;
  className?: string;
}
export function AlbumCover({
  brideName = 'Priya',
  groomName = 'Arjun',
  date = 'March 17, 2025',
  className = ''
}: AlbumCoverProps) {
  return (
    <motion.div
      className={`relative rounded-2xl overflow-hidden ${className}`}
      style={{
        background:
        'linear-gradient(160deg, #2D1018 0%, #4A1828 40%, #3D1520 100%)',
        border: '1px solid rgba(212, 168, 83, 0.3)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        minHeight: '200px'
      }}>

      <FloralOverlay variant="full" className="opacity-15" />

      <div className="relative z-10 p-8 text-center">
        <p
          className="font-heading text-xs tracking-[0.3em] uppercase mb-3"
          style={{
            color: '#C4956A'
          }}>

          Wedding Invitation
        </p>
        <h2 className="font-script text-5xl text-shimmer mb-2">
          {brideName} & {groomName}
        </h2>
        <FloralOverlay variant="divider" color="gold" />
        <p
          className="font-elegant italic text-sm mt-2"
          style={{
            color: '#F4C2C2'
          }}>

          {date}
        </p>
      </div>
    </motion.div>);

}