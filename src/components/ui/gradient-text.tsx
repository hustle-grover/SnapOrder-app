'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  gradient?: 'indigo-violet' | 'emerald' | 'coral';
  animate?: boolean;
}

export function GradientText({ 
  children, 
  className, 
  gradient = 'indigo-violet',
  animate = false 
}: GradientTextProps) {
  const gradientClasses = {
    'indigo-violet': 'bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600',
    'emerald': 'bg-gradient-to-r from-emerald-500 to-teal-500',
    'coral': 'bg-gradient-to-r from-orange-500 to-pink-500'
  };

  const textElement = (
    <span 
      className={cn(
        "bg-clip-text text-transparent",
        gradientClasses[gradient],
        className
      )}
    >
      {children}
    </span>
  );

  if (!animate) return textElement;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="inline-block"
    >
      {textElement}
    </motion.div>
  );
}