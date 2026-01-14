import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Shield, Scale } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#009E49] via-[#00803d] to-[#006633] relative overflow-hidden safe-area-inset">
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-[#FCD116] rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border-4 border-[#FCD116] rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-[#FCD116] rounded-lg rotate-45"></div>
      </div>

      {/* Logo */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative"
      >
        <div className="relative w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl">
          <Scale className="w-12 h-12 text-[#009E49]" />
          <Shield className="w-8 h-8 text-[#FCD116] absolute bottom-1 right-1" />
        </div>
      </motion.div>

      {/* App Name */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-center mt-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">
          E-Casier Judiciaire
        </h1>
        <p className="text-white/90 text-sm px-8">
          Demande de casier judiciaire en ligne
        </p>
      </motion.div>

      {/* Loading indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="mt-16"
      >
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 bg-white rounded-full"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Government footer */}
      <div className="absolute bottom-8 text-center">
        <p className="text-white/70 text-xs">République du Burkina Faso</p>
        <p className="text-white/70 text-xs mt-1">Unité - Progrès - Justice</p>
      </div>
    </div>
  );
}
