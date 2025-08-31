'use client';

import { motion } from 'framer-motion';
import { Plus, Minus, Heart, Star } from 'lucide-react';
import { AnimatedCard } from './animated-card';
import { GradientText } from './gradient-text';
import { AnimatedButton } from './animated-button';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: {
    id: string;
    title: string;
    price: number;
    imageUrl?: string;
    category?: string;
    stock: number;
  };
  quantity?: number;
  onAddToCart: (product: any) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  delay?: number;
  className?: string;
}

export function ProductCard({
  product,
  quantity = 0,
  onAddToCart,
  onUpdateQuantity,
  delay = 0,
  className
}: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product);
  };

  const handleQuantityChange = (newQuantity: number) => {
    onUpdateQuantity(product.id, Math.max(0, newQuantity));
  };

  return (
    <AnimatedCard 
      className={cn(
        "group overflow-hidden bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl relative",
        className
      )}
      delay={delay}
      hoverScale={1.03}
      hoverY={-8}
    >
      {/* Product Image */}
      <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
        {/* Gradient Animation Background */}
        <motion.div
          className="absolute inset-0"
          animate={{ 
            background: [
              'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1))',
              'linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.1))',
              'linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(99, 102, 241, 0.1))'
            ]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Placeholder for actual image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-white/50 rounded-full flex items-center justify-center backdrop-blur-sm">
            <div className="w-8 h-8 gradient-indigo-violet rounded" />
          </div>
        </div>

        {/* Favorite Button */}
        <motion.button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Heart 
            className={cn(
              "w-4 h-4 transition-colors",
              isLiked ? "text-red-500 fill-red-500" : "text-gray-600"
            )} 
          />
        </motion.button>

        {/* Stock Badge */}
        <div className="absolute top-3 left-3">
          <motion.span
            className={cn(
              "px-2 py-1 text-xs font-medium rounded-full backdrop-blur-sm",
              product.stock > 0 
                ? "bg-emerald-100/80 text-emerald-700" 
                : "bg-red-100/80 text-red-700"
            )}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: delay + 0.2 }}
          >
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </motion.span>
        </div>

        {/* Category Tag */}
        {product.category && (
          <div className="absolute bottom-3 left-3">
            <span className="px-2 py-1 text-xs font-medium bg-white/80 text-gray-700 rounded-full backdrop-blur-sm">
              {product.category.charAt(0).toUpperCase() + product.category.slice(1).replace('-', ' ')}
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 line-clamp-2 flex-1 mr-2">
            {product.title}
          </h3>
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={cn(
                  "w-3 h-3",
                  i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-200"
                )} 
              />
            ))}
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          Premium quality product with excellent craftsmanship and attention to detail
        </p>

        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="text-lg font-bold">
              <GradientText gradient="indigo-violet">₹{product.price}</GradientText>
            </span>
            <span className="text-sm text-gray-500 line-through ml-2">
              ₹{Math.round(product.price * 1.2)}
            </span>
          </div>
          <span className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-1 rounded-full">
            20% OFF
          </span>
        </div>

        {/* Add to Cart / Quantity Controls */}
        {quantity > 0 ? (
          <motion.div 
            className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.button
              onClick={() => handleQuantityChange(quantity - 1)}
              className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-indigo-300 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Minus className="w-4 h-4 text-gray-600" />
            </motion.button>
            <span className="font-medium text-gray-900 px-3">{quantity}</span>
            <motion.button
              onClick={() => handleQuantityChange(quantity + 1)}
              className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-indigo-300 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-4 h-4 text-gray-600" />
            </motion.button>
          </motion.div>
        ) : (
          <AnimatedButton
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full gradient-indigo-violet text-white disabled:opacity-50 disabled:cursor-not-allowed"
            size="sm"
          >
            <Plus className="w-4 h-4 mr-1" />
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </AnimatedButton>
        )}
      </div>
    </AnimatedCard>
  );
}