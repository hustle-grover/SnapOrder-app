'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LoadingSkeletonProps {
  className?: string;
  variant?: 'default' | 'card' | 'text' | 'avatar' | 'button';
}

export function LoadingSkeleton({ className, variant = 'default' }: LoadingSkeletonProps) {
  const variants = {
    default: "h-4 w-full rounded",
    card: "h-32 w-full rounded-lg",
    text: "h-4 w-3/4 rounded",
    avatar: "h-10 w-10 rounded-full",
    button: "h-10 w-24 rounded-md"
  };

  return (
    <motion.div
      className={cn(
        "bg-gradient-to-r from-muted via-muted/50 to-muted",
        "bg-[length:200%_100%] animate-pulse-soft",
        variants[variant],
        className
      )}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    />
  );
}

// Component for multiple skeleton lines
export function TextSkeleton({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }, (_, i) => (
        <LoadingSkeleton 
          key={i} 
          variant="text" 
          className={i === lines - 1 ? "w-1/2" : ""} 
        />
      ))}
    </div>
  );
}

// Product card skeleton
export function ProductCardSkeleton() {
  return (
    <div className="space-y-3">
      <LoadingSkeleton variant="card" />
      <div className="space-y-2">
        <LoadingSkeleton className="h-4 w-3/4" />
        <LoadingSkeleton className="h-4 w-1/2" />
        <LoadingSkeleton variant="button" />
      </div>
    </div>
  );
}