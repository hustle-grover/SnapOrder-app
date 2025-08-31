'use client';

import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
  rotation: number;
  scale: number;
}

interface SuccessAnimationProps {
  title?: string;
  subtitle?: string;
  orderNumber?: string;
  onAnimationComplete?: () => void;
}

export function SuccessAnimation({ 
  title = "Order Confirmed!", 
  subtitle = "Thank you for your purchase",
  orderNumber,
  onAnimationComplete
}: SuccessAnimationProps) {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  const colors = [
    '#4F46E5', // Indigo
    '#7C3AED', // Violet  
    '#EC4899', // Pink
    '#10B981', // Emerald
    '#F59E0B', // Amber
    '#EF4444', // Red
  ];

  useEffect(() => {
    // Generate confetti
    const pieces: ConfettiPiece[] = [];
    for (let i = 0; i < 50; i++) {
      pieces.push({
        id: i,
        x: Math.random() * 100,
        y: -10,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 0.5,
      });
    }
    setConfetti(pieces);

    // Call onAnimationComplete after animation
    if (onAnimationComplete) {
      setTimeout(onAnimationComplete, 3000);
    }
  }, [onAnimationComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      {/* Confetti */}
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute w-2 h-2 rounded"
          style={{ 
            backgroundColor: piece.color,
            left: `${piece.x}%`,
            transform: `scale(${piece.scale})`,
          }}
          initial={{ 
            y: -100,
            rotation: piece.rotation,
            opacity: 1 
          }}
          animate={{ 
            y: window.innerHeight + 100,
            rotation: piece.rotation + 360,
            opacity: 0 
          }}
          transition={{ 
            duration: 2 + Math.random() * 2,
            delay: Math.random() * 2,
            ease: "easeIn" 
          }}
        />
      ))}

      {/* Main Success Card */}
      <motion.div
        className="bg-white rounded-2xl p-8 shadow-2xl max-w-md mx-4 text-center relative overflow-hidden"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          type: "spring", 
          stiffness: 200, 
          damping: 20,
          delay: 0.2 
        }}
      >
        {/* Animated background glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-indigo-400/20 rounded-2xl"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Success Icon */}
        <motion.div
          className="relative z-10 mb-6"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 200, 
            damping: 15,
            delay: 0.5 
          }}
        >
          <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto relative">
            <motion.div
              className="absolute inset-0 bg-emerald-400 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [1, 0, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <Check className="w-10 h-10 text-white relative z-10" strokeWidth={3} />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-2xl font-bold text-gray-900 mb-2 relative z-10"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-gray-600 mb-4 relative z-10"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          {subtitle}
        </motion.p>

        {/* Order Number */}
        {orderNumber && (
          <motion.div
            className="bg-gray-50 rounded-lg p-4 mb-6 relative z-10"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            <p className="text-sm text-gray-500 mb-1">Order Number</p>
            <p className="font-bold text-lg text-indigo-600">{orderNumber}</p>
          </motion.div>
        )}

        {/* Sparkle Decorations */}
        <motion.div
          className="absolute top-4 right-4 text-yellow-400"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Sparkles className="w-6 h-6" />
        </motion.div>
        
        <motion.div
          className="absolute bottom-4 left-4 text-pink-400"
          animate={{
            rotate: [360, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        >
          <Sparkles className="w-5 h-5" />
        </motion.div>

        {/* Success Message */}
        <motion.p
          className="text-sm text-gray-500 relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          We'll contact you soon with delivery details
        </motion.p>
      </motion.div>
    </div>
  );
}