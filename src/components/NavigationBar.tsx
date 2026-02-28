import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, HeartIcon } from 'lucide-react';
interface NavigationBarProps {
  onBack: () => void;
  title: string;
  subtitle?: string;
}
export function NavigationBar({ onBack, title, subtitle }: NavigationBarProps) {
  return (
    <motion.div
      className="sticky top-0 z-30 flex items-center gap-3 px-4 py-3"
      style={{
        background:
        'linear-gradient(180deg, rgba(26, 10, 14, 0.98) 0%, rgba(26, 10, 14, 0.90) 100%)',
        borderBottom: '1px solid rgba(92, 32, 48, 0.5)',
        backdropFilter: 'blur(12px)'
      }}
      initial={{
        y: -60,
        opacity: 0
      }}
      animate={{
        y: 0,
        opacity: 1
      }}
      transition={{
        duration: 0.4,
        ease: 'easeOut'
      }}>

      <motion.button
        onClick={onBack}
        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
        style={{
          background: 'rgba(139, 26, 47, 0.3)',
          border: '1px solid rgba(139, 26, 47, 0.5)',
          color: '#F4C2C2'
        }}
        whileTap={{
          scale: 0.9
        }}
        whileHover={{
          background: 'rgba(139, 26, 47, 0.5)'
        }}
        aria-label="Go back">

        <ArrowLeftIcon size={18} />
      </motion.button>

      <div className="flex-1 min-w-0">
        <h2
          className="font-heading text-base font-semibold truncate"
          style={{
            color: '#FFF8F0'
          }}>

          {title}
        </h2>
        {subtitle &&
        <p
          className="font-body text-xs truncate"
          style={{
            color: '#C4956A'
          }}>

            {subtitle}
          </p>
        }
      </div>

      <HeartIcon
        size={18}
        style={{
          color: '#8B1A2F',
          flexShrink: 0
        }}
        fill="#8B1A2F" />

    </motion.div>);

}