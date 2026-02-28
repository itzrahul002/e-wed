import React from 'react';
import { motion } from 'framer-motion';
import { HeartIcon } from 'lucide-react';
import { FloralOverlay } from './FloralOverlay';
interface PersonSectionProps {
  name: string;
  role: 'bride' | 'groom';
  relation: string;
  fatherName: string;
  motherName: string;
  className?: string;
}
export function PersonSection({
  name,
  role,
  relation,
  fatherName,
  motherName,
  className = ''
}: PersonSectionProps) {
  const isBride = role === 'bride';
  const accentColor = isBride ? '#F4C2C2' : '#D4A853';
  const borderColor = isBride ? '#8B1A2F' : '#C4956A';
  return (
    <motion.div
      className={`text-center py-4 ${className}`}
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.6
      }}>

      <h2 className="font-script text-5xl mb-2 text-shimmer">{name}</h2>
      <div className="flex items-center justify-center gap-2 mb-4">
        <HeartIcon
          size={12}
          fill={borderColor}
          style={{
            color: borderColor
          }} />

        <p
          className="font-heading text-xs tracking-[0.25em] uppercase"
          style={{
            color: '#C4956A'
          }}>

          {relation}
        </p>
        <HeartIcon
          size={12}
          fill={borderColor}
          style={{
            color: borderColor
          }} />

      </div>

      <div
        className="mx-auto max-w-xs rounded-2xl p-5"
        style={{
          background: 'rgba(61, 21, 32, 0.6)',
          border: `1px solid ${borderColor}66`,
          backdropFilter: 'blur(8px)'
        }}>

        <FloralOverlay variant="divider" color={isBride ? 'rose' : 'sandal'} />
        <p
          className="font-heading text-base font-semibold mb-1"
          style={{
            color: '#FFF8F0'
          }}>

          {fatherName}
        </p>
        <p
          className="font-body text-xs mb-3"
          style={{
            color: accentColor
          }}>

          Father
        </p>
        <FloralOverlay variant="divider" color={isBride ? 'rose' : 'sandal'} />
        <p
          className="font-heading text-base font-semibold mb-1 mt-2"
          style={{
            color: '#FFF8F0'
          }}>

          {motherName}
        </p>
        <p
          className="font-body text-xs"
          style={{
            color: accentColor
          }}>

          Mother
        </p>
      </div>
    </motion.div>);

}