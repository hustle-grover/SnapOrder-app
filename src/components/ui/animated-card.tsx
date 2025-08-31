'use client';

import { motion } from 'framer-motion';
import { Card } from './card';
import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

interface AnimatedCardProps extends React.ComponentProps<typeof Card> {
  hoverScale?: number;
  hoverY?: number;
  delay?: number;
}

const AnimatedCard = forwardRef<HTMLDivElement, AnimatedCardProps>(
  ({ className, children, hoverScale = 1.02, hoverY = -4, delay = 0, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        whileHover={{ 
          scale: hoverScale, 
          y: hoverY,
          transition: { duration: 0.2 }
        }}
        whileTap={{ scale: 0.98 }}
      >
        <Card
          className={cn(
            "transition-all duration-300 hover:shadow-lg hover:shadow-primary/5",
            className
          )}
          {...props}
        >
          {children}
        </Card>
      </motion.div>
    );
  }
);

AnimatedCard.displayName = 'AnimatedCard';

export { AnimatedCard };