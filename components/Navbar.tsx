"use client"
import React, { FC, useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

const Navbar: FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10
      setScrolled(isScrolled)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const menuItems = [
    { name: "Home", href: "/", emoji: "🏠" },
    { name: "Menu", href: "/menu", emoji: "📖" },
    { name: "About", href: "/about", emoji: "👨‍🍳" },
    { name: "Gallery", href: "/gallery", emoji: "📸" },
    { name: "Contact", href: "/contact", emoji: "📞" },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/95 backdrop-blur-md shadow-md py-2" 
          : "bg-transparent py-4"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/" className="flex items-center space-x-2">
              <motion.div
                className="relative w-10 h-10"
                animate={{ 
                  rotate: [0, 5, 0, -5, 0],
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <span className="text-3xl">🥐</span>
              </motion.div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl text-gray-900 leading-none">
                  Artisanal
                </span>
                <span className="text-rose-700 font-medium text-sm tracking-wider">
                  BAKERY
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <motion.div 
            className="hidden md:flex items-center space-x-1"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {menuItems.map((item, index) => (
              <motion.div
                key={item.name}
                variants={itemVariants}
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                <Link
                  href={item.href}
                  className="flex items-center px-4 py-2 text-gray-700 hover:text-rose-700 rounded-full transition-colors duration-300 group"
                >
                  <span className="mr-1.5 opacity-70 group-hover:opacity-100">{item.emoji}</span>
                  <span className="font-medium">{item.name}</span>
                  <motion.div 
                    className="h-0.5 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full mt-0.5 opacity-0 group-hover:opacity-100"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              </motion.div>
            ))}
            
            {/* CTA Button */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="/order"
                className="ml-2 px-4 py-2 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-full font-medium shadow-md hover:shadow-lg transition-all duration-300 flex items-center"
              >
                <span className="mr-1.5">🛒</span>
                Order Now
              </Link>
            </motion.div>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm"
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <motion.span
                className="h-0.5 w-6 bg-gray-700 rounded-full"
                animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="h-0.5 w-6 bg-gray-700 rounded-full"
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="h-0.5 w-6 bg-gray-700 rounded-full"
                animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden mt-4 bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-rose-100 overflow-hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="flex flex-col py-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {menuItems.map((item) => (
                  <motion.div
                    key={item.name}
                    variants={itemVariants}
                    whileHover={{ x: 5 }}
                    whileTap={{ x: 0 }}
                  >
                    <Link
                      href={item.href}
                      className="flex items-center px-6 py-3 text-gray-700 hover:text-rose-700 hover:bg-rose-50/50 transition-colors duration-300"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="mr-3 text-lg">{item.emoji}</span>
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  </motion.div>
                ))}
                
                <motion.div
                  variants={itemVariants}
                  className="px-6 py-4 mt-2"
                >
                  <Link
                    href="/order"
                    className="block w-full text-center px-4 py-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-full font-medium shadow-md hover:shadow-lg transition-all duration-300"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="mr-2">🛒</span>
                    Order Now
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative elements */}
      {!scrolled && (
        <>
          <motion.div
            className="absolute top-2 right-20 text-xl opacity-70"
            animate={{ 
              y: [0, -5, 0],
              rotate: [0, 5, 0, -5, 0]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ✨
          </motion.div>
          <motion.div
            className="absolute bottom-2 left-32 text-lg opacity-70"
            animate={{ 
              y: [0, -3, 0],
              rotate: [0, -5, 0, 5, 0]
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          >
            ⭐
          </motion.div>
        </>
      )}
    </motion.nav>
  )
}

export default Navbar