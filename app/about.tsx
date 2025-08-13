'use client';

import React from 'react';
import { motion, useInView, easeOut } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const ElyseResidenceAbout = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.25
      }
    }
  };

  const slideInLeft = {
    hidden: {
      opacity: 0,
      x: -120,
      filter: 'blur(10px)'
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: easeOut
      }
    }
  };

  const slideInRight = {
    hidden: {
      opacity: 0,
      x: 120,
      filter: 'blur(10px)'
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: easeOut
      }
    }
  };

  const fadeInUp = {
    hidden: {
      opacity: 0,
      y: 80,
      filter: 'blur(8px)'
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.7,
        ease: easeOut
      }
    }
  };

  const scaleIn = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      filter: 'blur(10px)'
    },
    visible: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.9,
        ease: easeOut
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#121819] text-white overflow-hidden flex items-center justify-center">
      <motion.div
        ref={ref}
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">

          {/* Left Section */}
          <div className="lg:col-span-1 space-y-6 lg:space-y-8 lg:pr-4">
            <motion.div variants={fadeInUp} className="relative">
              <span className="text-gray-400 text-xs sm:text-sm font-light tracking-[0.3em] uppercase">
                (ABOUT)
              </span>
            </motion.div>

            <motion.div variants={slideInLeft} className="space-y-2 sm:space-y-3 lg:space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light leading-[0.9] tracking-tight">
                <span className="block text-white italic mb-1">TIMELESS</span>
                <span className="block text-white italic mb-3 sm:mb-4">DESIGN.</span>
                <span className="block text-gray-300 italic mb-1">WELLNESS-</span>
                <span className="block text-gray-300 italic mb-1">FOCUSED</span>
                <span className="block text-white italic">LIVING.</span>
              </h1>
            </motion.div>
          </div>

          {/* Center Image - Increased Size */}
          <div className="lg:col-span-1 flex justify-center">
            <motion.div variants={scaleIn} className="relative group">
              <div className="relative w-full max-w-2xl h-[500px] sm:h-[600px] lg:h-[700px] xl:h-[750px] overflow-hidden rounded-lg">
                <Image
                  src="/aboutPage.webp"
                  alt="Luxury interior design showcasing timeless elegance"
                  width={800}
                  height={750}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 800px, 800px"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 rounded-lg"
                  priority
                />
              </div>
            </motion.div>
          </div>

          {/* Right Section */}
          <div className="lg:col-span-1 space-y-6 lg:space-y-8 lg:pl-4">
            <motion.div variants={slideInRight} className="space-y-4 lg:space-y-6">
              <p className="text-gray-300 text-sm sm:text-base lg:text-base leading-relaxed font-light">
                Every element of Elyse Residence reflects a commitment to excellence. From the timeless elegance of its interiors to its thoughtfully curated amenities, the property embodies a holistic approach to luxury living.
              </p>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
                Whether you're seeking a serene retreat, cultural hub, or a space that fosters personal growth, Elyse Residence offers it all.
              </p>

              <motion.div
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="pt-2"
              >
                <button className="group relative bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-xs sm:text-sm tracking-wider transition-all duration-300 hover:bg-gray-100 flex items-center space-x-2">
                  <span>LEARN MORE</span>
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="h-20"></div>
      </motion.div>
    </div>
  );
};

export default ElyseResidenceAbout;