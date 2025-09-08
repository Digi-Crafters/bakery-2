"use client"
import React, { FC, useState, useEffect } from "react"
import Link from "next/link"
import { motion, Variants } from "framer-motion"

const Hero: FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  
  const testimonials = [
    { text: "Best croissants in town! Flaky, buttery perfection in every bite.", author: "Sarah M." },
    { text: "Absolutely divine pastries! Their almond croissant is life-changing.", author: "James K." },
    { text: "My morning isn't complete without their coffee cake! Perfection.", author: "Emma L." }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const floatingVariants: Variants = {
    animate: {
      y: [0, -15, 0],
      rotate: [0, 5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  const sparkleVariants: Variants = {
    animate: {
      scale: [0.8, 1.2, 0.8],
      rotate: [0, 180, 360],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  const pulseVariants: Variants = {
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  // SVG pattern for background
  const svgPattern = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4919E' fill-opacity='0.03'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`

  // Placeholder Image Component
  const PlaceholderImage = () => {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-pink-200 flex items-center justify-center rounded-2xl">
        <svg 
          width="240" 
          height="240" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-50"
        >
          <path 
            d="M8 14L12 10L16 14M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      </div>
    )
  }

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-[#fdf2f8] via-[#fce7f3] to-[#fbcfe8] overflow-hidden flex items-center">
      {/* Enhanced background with multiple layers */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: svgPattern }} />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-pink-100/20 via-transparent to-rose-100/20"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      {/* Subtle floating bakery elements */}
      <motion.div
        className="absolute top-20 left-[10%] text-5xl opacity-80"
        variants={floatingVariants}
        animate="animate"
      >
        🥐
      </motion.div>
      
      <motion.div
        className="absolute top-[30%] right-[15%] text-4xl opacity-80"
        variants={floatingVariants}
        animate="animate"
        transition={{ delay: 1 }}
      >
        🧁
      </motion.div>

      <motion.div
        className="absolute bottom-[25%] left-[8%] text-3xl opacity-80"
        variants={floatingVariants}
        animate="animate"
        transition={{ delay: 2 }}
      >
        🍰
      </motion.div>

      <motion.div
        className="absolute top-[60%] right-[8%] text-2xl opacity-80"
        variants={floatingVariants}
        animate="animate"
        transition={{ delay: 1.5 }}
      >
        🥖
      </motion.div>

      {/* Subtle sparkle elements */}
      <motion.div
        className="absolute top-[15%] left-[25%] text-xl opacity-70"
        variants={sparkleVariants}
        animate="animate"
      >
        ✨
      </motion.div>
      
      <motion.div
        className="absolute top-[45%] right-[30%] text-lg opacity-70"
        variants={sparkleVariants}
        animate="animate"
        transition={{ delay: 1 }}
      >
        ⭐
      </motion.div>

      <motion.div
        className="absolute bottom-[40%] left-[30%] text-lg opacity-70"
        variants={sparkleVariants}
        animate="animate"
        transition={{ delay: 2 }}
      >
        💫
      </motion.div>

      <motion.div
        className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between h-full relative z-10 py-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Enhanced text content */}
        <motion.div
          className="w-full md:w-1/2 text-center md:text-left mb-10 md:mb-0"
          variants={itemVariants}
        >
          {/* Elegant badge */}
          <motion.div
            className="inline-flex items-center px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full border border-rose-100 mb-6 shadow-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <span className="text-xl mr-2">👑</span>
            <span className="text-rose-700 font-medium text-sm">Award Winning Bakery</span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6 leading-tight"
            variants={itemVariants}
          >
            Artisanal{" "}
            <motion.span
              className="relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 bg-clip-text text-transparent">
                Bakery
              </span>
              {/* Elegant underline */}
              <motion.div
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-rose-400 to-pink-500 opacity-70 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              />
            </motion.span>{" "}
            Delights
          </motion.h1>

          <motion.p
            className="text-gray-700 text-lg md:text-xl mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed font-light"
            variants={itemVariants}
          >
            Indulge in our handcrafted pastries and breads made from the finest
            ingredients, baked with love every morning just for you.
          </motion.p>

          {/* Elegant buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6 mb-12"
            variants={itemVariants}
          >
            <motion.div 
              whileHover={{ 
                scale: 1.05, 
                y: -3,
                boxShadow: "0 10px 30px -5px rgba(0,0,0,0.1)"
              }} 
              whileTap={{ scale: 0.98 }}
              className="relative group"
            >
              <motion.div 
                className="absolute -inset-1 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-300"
                animate={{ 
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity
                }}
              />
              <Link
                href="/menu"
                className="px-8 py-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-full font-medium hover:from-gray-800 hover:to-gray-700 transition-all duration-300 block relative z-10 shadow-md flex items-center"
              >
                <span className="mr-2">🍽️</span>
                View Our Menu
              </Link>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.05, y: -3 }} 
              whileTap={{ scale: 0.98 }}
              className="relative"
            >
              <Link
                href="/about"
                className="px-8 py-3 border border-gray-300 text-gray-900 rounded-full font-medium hover:bg-gray-50 transition-all duration-300 block relative z-10 shadow-sm flex items-center backdrop-blur-sm bg-white/70"
              >
                <span className="mr-2">📖</span>
                Our Story
              </Link>
            </motion.div>
          </motion.div>

          {/* Elegant trust indicators */}
          <motion.div 
            className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-gray-600 mb-8"
            variants={itemVariants}
          >
            <motion.div 
              className="flex items-center bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm"
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <span className="text-lg mr-2">🏆</span>
              <span className="text-sm">Since 1998</span>
            </motion.div>
            <motion.div 
              className="flex items-center bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm"
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <span className="text-lg mr-2">🌱</span>
              <span className="text-sm">Organic Ingredients</span>
            </motion.div>
            <motion.div 
              className="flex items-center bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm"
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <span className="text-lg mr-2">👨‍👩‍👧‍👦</span>
              <span className="text-sm">Family Owned</span>
            </motion.div>
          </motion.div>

          {/* Elegant rotating testimonial */}
          <motion.div
            className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-rose-100 max-w-md mx-auto md:mx-0"
            variants={itemVariants}
            animate={{ opacity: 1 }}
          >
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p className="text-gray-700 italic mb-2">"{testimonials[currentTestimonial].text}"</p>
              <p className="text-rose-700 font-medium text-sm">- {testimonials[currentTestimonial].author}</p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Enhanced image section */}
        <motion.div
          className="w-full md:w-1/2 relative"
          variants={itemVariants}
        >
          <motion.div
            className="relative h-[400px] md:h-[550px] w-full rounded-2xl overflow-hidden shadow-lg"
            whileHover={{ 
              scale: 1.02,
            }}
            transition={{ duration: 0.4 }}
            style={{
              background: "linear-gradient(145deg, #ffffff, #f3f4f6)",
              boxShadow: "10px 10px 30px #d1d5db, -10px -10px 30px #ffffff"
            }}
          >
            {/* Use the placeholder component instead of the broken image URL */}
            <PlaceholderImage />
            
            {/* Elegant image overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/5 via-transparent to-pink-500/5" />
            
            {/* Elegant "Fresh Daily" badge */}
            <motion.div
              className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm p-2 rounded-xl shadow-md"
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotate: 5 }}
            >
              <div className="flex items-center">
                <span className="text-xl mr-1">🔥</span>
                <div>
                  <p className="text-gray-900 font-bold text-xs">Fresh Daily</p>
                  <p className="text-rose-700 text-xs">Baked This Morning</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Elegant floating elements around the image */}
          <motion.div
            className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-md"
            initial={{ opacity: 0, x: -20, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            variants={pulseVariants}
            animate="animate"
          >
            <div className="text-center">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full mb-2 shadow-sm">
                <span className="text-white text-lg">⏰</span>
              </div>
              <p className="text-gray-900 font-bold text-sm">Open Daily</p>
              <p className="text-rose-700 font-semibold text-xs">7am - 7pm</p>
            </div>
          </motion.div>

          {/* Elegant review badge */}
          <motion.div
            className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-sm p-3 rounded-xl shadow-md"
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            whileHover={{ y: -3, rotate: -5 }}
          >
            <div className="text-center">
              <div className="flex items-center justify-center text-yellow-400 mb-1">
                {[...Array(5)].map((_, i) => (
                  <motion.svg 
                    key={i} 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-4 w-4 fill-current" 
                    viewBox="0 0 20 20"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.7 + i * 0.1 }}
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </div>
              <p className="text-gray-900 font-bold text-sm">4.9/5</p>
              <p className="text-xs text-gray-600">500+ Reviews</p>
            </div>
          </motion.div>

          {/* Special offer badge */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 -right-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white p-3 rounded-full shadow-md"
            initial={{ opacity: 0, scale: 0, rotate: -45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 2, duration: 0.8, type: "spring" }}
            whileHover={{ scale: 1.05, rotate: 10 }}
          >
            <div className="text-center">
              <p className="text-xs font-bold">TODAY</p>
              <p className="text-sm font-bold">20%</p>
              <p className="text-xs">OFF</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Enhanced decorative floating elements */}
      <motion.div
        className="absolute bottom-20 left-20 w-20 h-20 rounded-full bg-gradient-to-br from-rose-200 to-pink-200 opacity-40 blur-md"
        variants={floatingVariants}
        animate="animate"
      />
      <motion.div
        className="absolute top-32 right-32 w-12 h-12 rounded-full bg-gradient-to-br from-pink-200 to-rose-200 opacity-40 blur-md"
        variants={floatingVariants}
        animate="animate"
        transition={{ delay: 0.5 }}
      />

      {/* Elegant scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <motion.div
          className="bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm mb-2"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-gray-600 text-xs font-medium">Discover More</span>
        </motion.div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-rose-600"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Ambient light effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-rose-300 rounded-full opacity-10 blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-pink-300 rounded-full opacity-10 blur-2xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </div>
  )
}

export default Hero