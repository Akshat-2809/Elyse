'use client'
import React from 'react';
import { motion, useInView, easeOut } from 'framer-motion';
import { ArrowRight, Home, Sparkles } from 'lucide-react';

const InspiredLivingPage = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.3
      }
    }
  };

  const imageVariants = {
    hidden: {
      opacity: 0,
      scale: 1.2,
      filter: 'blur(20px)'
    },
    visible: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 1.2,
        ease: easeOut
      }
    }
  };

  const slideInUp = {
    hidden: {
      opacity: 0,
      y: 100,
      filter: 'blur(10px)'
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: easeOut
      }
    }
  };

  const slideInLeft = {
    hidden: {
      opacity: 0,
      x: -80,
      filter: 'blur(8px)'
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.9,
        ease: easeOut
      }
    }
  };

  const slideInRight = {
    hidden: {
      opacity: 0,
      x: 80,
      filter: 'blur(8px)'
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.9,
        ease: easeOut
      }
    }
  };

  const fadeIn = {
    hidden: {
      opacity: 0,
      filter: 'blur(5px)'
    },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.7,
        ease: easeOut
      }
    }
  };

  const sparkleVariants = {
    hidden: {
      opacity: 0,
      rotate: -45,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      rotate: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: easeOut
      }
    }
  };

  const buttonVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: easeOut
      }
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: easeOut
      }
    },
    tap: {
      scale: 0.98
    }
  };

  return (
    <div className="min-h-screen bg-[#121819] overflow-hidden relative">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Mobile Layout */}
        <div className="lg:hidden">
          {/* Mobile Image Section */}
          <motion.div 
            className="relative h-[45vh] overflow-hidden rounded-2xl"
            variants={imageVariants}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              alt="Modern minimalist living room with neutral tones"
              className="w-full h-full object-cover rounded-2xl"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6, ease: easeOut }}
            />
            <motion.div 
              className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 rounded-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </motion.div>
          
          {/* Mobile Content Section */}
          <motion.div 
            className="px-6 py-8 relative z-10"
            variants={containerVariants}
          >
            {/* Top label */}
            <motion.div 
              className="flex items-center justify-center gap-2 text-gray-400 text-xs font-light mb-6 tracking-wider"
              variants={fadeIn}
            >
              <motion.div variants={sparkleVariants}>
                <Sparkles className="w-3 h-3" />
              </motion.div>
              <motion.span variants={fadeIn}>(OUR BELIEFS)</motion.span>
            </motion.div>

            {/* Main heading */}
            <motion.h1 
              className="text-white text-3xl sm:text-4xl font-light leading-tight mb-6 tracking-tight text-center"
              variants={slideInUp}
            >
              <motion.span 
                className="block"
                variants={slideInUp}
              >
                A VISION OF
              </motion.span>
              <motion.span 
                className="block italic"
                variants={slideInUp}
              >
                INSPIRED LIVING
              </motion.span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              className="text-gray-300 text-base leading-relaxed mb-8 font-light text-center px-4"
              variants={fadeIn}
            >
              To inspire and nurture an enriched lifestyle that harmonizes beauty, wellness, and cultural connection, creating a sanctuary that feels like home.
            </motion.p>

            {/* CTA Button */}
            <motion.div 
              className="flex justify-center"
              variants={buttonVariants}
            >
              <motion.button 
                className="bg-white text-[#121819] px-6 py-3 rounded-full font-medium text-sm tracking-wider hover:bg-gray-100 transition-colors duration-300"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <span className="flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  BOOK A VISIT
                  <ArrowRight className="w-4 h-4" />
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex min-h-screen">
          {/* Left Section - Living Room Image */}
          <motion.div 
            className="flex-1 relative overflow-hidden rounded-3xl"
            variants={imageVariants}
          >
            <div className="h-[90vh] relative rounded-3xl overflow-hidden">
              <motion.img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Modern minimalist living room with neutral tones"
                className="w-full h-full object-cover rounded-3xl"
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.8, ease: easeOut }
                }}
              />
              
              {/* Subtle overlay for better text contrast */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/20 rounded-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </motion.div>

          {/* Right Section - Content */}
          <motion.div 
            className="w-1/2 flex flex-col justify-center items-start p-8 xl:p-16 relative z-10"
            variants={containerVariants}
          >
            {/* Top label */}
            <motion.div 
              className="flex items-center gap-2 text-gray-400 text-sm font-light mb-8 tracking-wider"
              variants={slideInRight}
            >
              <motion.div
                variants={sparkleVariants}
                whileHover={{ 
                  rotate: 180,
                  scale: 1.2,
                  transition: { duration: 0.3 }
                }}
              >
                <Sparkles className="w-4 h-4" />
              </motion.div>
              <motion.span variants={fadeIn}>(OUR BELIEFS)</motion.span>
            </motion.div>

            {/* Main heading */}
            <motion.h1 
              className="text-white text-5xl xl:text-7xl font-light leading-tight mb-8 xl:mb-12 tracking-tight"
              variants={slideInLeft}
            >
              <motion.span 
                className="block"
                variants={slideInLeft}
                whileHover={{ 
                  x: 10,
                  transition: { duration: 0.3 }
                }}
              >
                A VISION OF
              </motion.span>
              <motion.span 
                className="block italic text-gray-300"
                variants={slideInLeft}
                whileHover={{ 
                  x: 15,
                  color: '#ffffff',
                  transition: { duration: 0.3 }
                }}
              >
                INSPIRED LIVING
              </motion.span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              className="text-gray-300 text-lg leading-relaxed max-w-md mb-8 xl:mb-12 font-light"
              variants={fadeIn}
            >
              To inspire and nurture an enriched lifestyle that harmonizes beauty, wellness, and cultural connection, creating a sanctuary that feels like home.
            </motion.p>

            {/* CTA Button */}
            <motion.button 
              className="bg-white text-[#121819] px-8 py-4 rounded-full font-medium text-sm tracking-wider hover:bg-gray-100 transition-colors duration-300 group"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <span className="flex items-center gap-2">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <Home className="w-4 h-4" />
                </motion.div>
                BOOK A VISIT
                <motion.div
                  className="group-hover:translate-x-1 transition-transform duration-300"
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </span>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default InspiredLivingPage;