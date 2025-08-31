'use client';

import { motion } from 'framer-motion';
import { Home, ShoppingCart, User, Search, Heart } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { cn } from '@/lib/utils';

interface MobileBottomNavProps {
  onCartClick: () => void;
  className?: string;
}

export function MobileBottomNav({ onCartClick, className }: MobileBottomNavProps) {
  const { getTotalItems } = useCartStore();

  const navItems = [
    { icon: Home, label: 'Home', href: '#', active: true },
    { icon: Search, label: 'Search', href: '#' },
    { 
      icon: ShoppingCart, 
      label: 'Cart', 
      onClick: onCartClick,
      badge: getTotalItems() || undefined
    },
    { icon: Heart, label: 'Wishlist', href: '#' },
    { icon: User, label: 'Profile', href: '#' },
  ];

  return (
    <motion.div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 md:hidden",
        "bg-white/95 backdrop-blur-sm border-t border-gray-200/50",
        "safe-area-pb", // Handle safe area for phones
        className
      )}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
    >
      <div className="px-4 py-2">
        <div className="flex items-center justify-around">
          {navItems.map((item, index) => (
            <motion.button
              key={index}
              onClick={item.onClick}
              className={cn(
                "flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors relative",
                "hover:bg-gray-100 active:bg-gray-200",
                item.active ? "text-indigo-600" : "text-gray-600"
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 * index }}
            >
              <div className="relative">
                <item.icon className="w-5 h-5" />
                {item.badge && (
                  <motion.span
                    className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    key={item.badge}
                  >
                    {item.badge}
                  </motion.span>
                )}
              </div>
              <span className="text-xs font-medium">{item.label}</span>
              {item.active && (
                <motion.div
                  className="absolute -bottom-1 left-1/2 w-1 h-1 bg-indigo-600 rounded-full"
                  layoutId="activeTab"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}