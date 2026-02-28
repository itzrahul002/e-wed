import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SinglePageInvite } from './components/SinglePageInvite';
import { QrCodeIcon } from 'lucide-react';

export function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); // 3 seconds loading

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex justify-center items-center bg-white">

      <AnimatePresence mode="wait">

        {loading ? (
          <motion.div
            key="loader"
            className="flex bg-white flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >

            {/* QR Animated Icon */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="mb-6"
            >
              <QrCodeIcon size={100} className="text-maroon" />
            </motion.div>


          </motion.div>
        ) : (
          <motion.div
            key="invite"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <SinglePageInvite />
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}