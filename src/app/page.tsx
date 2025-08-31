'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Store, Users, ArrowRight, Zap, Shield, TrendingUp } from "lucide-react";
import { AnimatedButton } from "@/components/ui/animated-button";
import { AnimatedCard } from "@/components/ui/animated-card";
import { GradientText } from "@/components/ui/gradient-text";

const features = [
  {
    icon: Store,
    title: "Easy Setup",
    description: "Upload products and create your storefront in minutes",
    gradient: "emerald" as const,
    delay: 0.1
  },
  {
    icon: ShoppingBag,
    title: "Seamless Orders",
    description: "Customers browse and order through your shareable link",
    gradient: "indigo-violet" as const,
    delay: 0.2
  },
  {
    icon: Users,
    title: "Grow Your Business",
    description: "Track orders, manage inventory, and scale professionally",
    gradient: "coral" as const,
    delay: 0.3
  }
];

const stats = [
  { value: "10K+", label: "Active Businesses", delay: 0.4 },
  { value: "100K+", label: "Orders Processed", delay: 0.5 },
  { value: "98%", label: "Customer Satisfaction", delay: 0.6 }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            opacity: [0.6, 0.3, 0.6]
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="flex flex-col justify-center min-h-screen py-12">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-5xl sm:text-7xl font-bold mb-6 leading-tight">
                <GradientText gradient="indigo-violet" animate>
                  Snap
                </GradientText>
                <span className="text-gray-900">Order</span>
              </h1>
            </motion.div>

            <motion.p
              className="text-xl sm:text-3xl text-gray-700 mb-8 max-w-4xl mx-auto font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Transform your WhatsApp product sharing into a{" "}
              <GradientText gradient="indigo-violet">professional mini-storefront</GradientText>
            </motion.p>

            <motion.p
              className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Create shareable links, manage orders seamlessly, and grow your small business 
              with our elegant e-commerce solution designed for modern entrepreneurs.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <AnimatedButton asChild size="lg" className="gradient-indigo-violet text-lg px-8 py-4">
                <Link href="/dashboard">
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </AnimatedButton>
              <AnimatedButton 
                asChild 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-4 border-2 hover:bg-indigo-50"
              >
                <Link href="/demo">
                  View Live Demo
                </Link>
              </AnimatedButton>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-8 max-w-md mx-auto mb-20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: stat.delay }}
                >
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Features Grid */}
          <motion.div
            className="grid md:grid-cols-3 gap-8 mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            {features.map((feature, index) => (
              <AnimatedCard 
                key={index}
                className="text-center p-8 bg-white/70 backdrop-blur-sm border-0 shadow-lg"
                delay={feature.delay}
                hoverY={-8}
              >
                <motion.div
                  className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-indigo-500/10 to-purple-500/10 flex items-center justify-center"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon className="w-8 h-8 text-indigo-600" />
                </motion.div>
                <h3 className="text-xl font-semibold mb-4">
                  <GradientText gradient={feature.gradient}>
                    {feature.title}
                  </GradientText>
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </AnimatedCard>
            ))}
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="flex flex-wrap justify-center items-center gap-8 text-gray-500 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Secure & Reliable</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>Lightning Fast</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span>Growing Daily</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
