'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarItem {
  icon: React.ElementType;
  label: string;
  href: string;
  count?: number;
}

interface SidebarProps {
  items: SidebarItem[];
  className?: string;
}

export function Sidebar({ items, className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <motion.div
      className={cn(
        "w-64 bg-white border-r border-gray-200 h-screen sticky top-0 flex flex-col",
        className
      )}
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="p-6">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 gradient-indigo-violet rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <span className="font-sora font-bold text-xl text-gray-900">SnapOrder</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 pb-4 space-y-1">
        {items.map((item, index) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          
          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Link
                href={item.href}
                className={cn(
                  "flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                )}
              >
                <div className="flex items-center space-x-3">
                  <item.icon 
                    className={cn(
                      "w-5 h-5",
                      isActive ? "text-indigo-600" : "text-gray-400"
                    )} 
                  />
                  <span>{item.label}</span>
                </div>
                {item.count !== undefined && (
                  <motion.span
                    className={cn(
                      "px-2 py-0.5 text-xs font-semibold rounded-full",
                      isActive
                        ? "bg-indigo-100 text-indigo-700"
                        : "bg-gray-100 text-gray-600"
                    )}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    {item.count}
                  </motion.span>
                )}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      <motion.div
        className="p-4 border-t border-gray-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg p-4 text-white text-sm">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="font-medium">All Systems Operational</span>
          </div>
          <p className="text-indigo-100 text-xs">Your store is online and ready for orders</p>
        </div>
      </motion.div>
    </motion.div>
  );
}