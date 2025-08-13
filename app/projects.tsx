"use client";

import { motion, type Variants, type Easing } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Projects() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as Easing },
    },
  };

  const allImages = ["image1.webp", "image2.webp", "image3.webp"];
  const mobileImages = ["image1.webp", "image2.webp"];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Auto-change active image
  useEffect(() => {
    const interval = setInterval(() => {
      const imageCount = isMobile ? mobileImages.length : allImages.length;
      setActiveIndex((prev) => (prev + 1) % imageCount);
    }, 4000);
    return () => clearInterval(interval);
  }, [isMobile, allImages.length, mobileImages.length]);

  const imageVariants: Variants = {
    active: {
      scale: 1.02,
      opacity: 1,
      filter: "brightness(1) saturate(1.1)",
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1] as Easing,
      },
    },
    inactive: {
      scale: 1,
      opacity: 0.8,
      filter: "brightness(0.9) saturate(0.9)",
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1] as Easing,
      },
    },
  };

  const titleVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1] as Easing,
        delay: 0.2,
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#121819] text-white flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, #1a1a1a 0%, transparent 50%)",
            "radial-gradient(circle at 80% 50%, #1a1a1a 0%, transparent 50%)",
            "radial-gradient(circle at 50% 20%, #1a1a1a 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, #1a1a1a 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Top Nav */}
      <div className="w-full flex justify-end gap-4 text-xs text-gray-300 mb-4 pr-4 z-10">
        {["(1)", "(2)", "(3)"].map((text, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 * (i + 1) }}
          >
            {text}
          </motion.span>
        ))}
      </div>

      {/* Our Projects Label */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="text-gray-300 italic text-xs tracking-wide z-10 mb-6"
      >
        (OUR PROJECTS)
      </motion.div>

      {/* Title */}
      <motion.div
        variants={titleVariants}
        initial="hidden"
        animate="show"
        className="text-center z-10 mb-8"
      >
        <motion.h1
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-white"
          style={{
            textShadow:
              "0 4px 20px rgba(0,0,0,0.8), 0 0 40px rgba(255,255,255,0.1)",
            letterSpacing: "0.02em",
          }}
          animate={{
            textShadow: [
              "0 4px 20px rgba(0,0,0,0.8), 0 0 40px rgba(255,255,255,0.1)",
              "0 4px 20px rgba(0,0,0,0.8), 0 0 60px rgba(255,255,255,0.15)",
              "0 4px 20px rgba(0,0,0,0.8), 0 0 40px rgba(255,255,255,0.1)",
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          LUMIÈRE DUPLEX
          <br />
          <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-100">
            RESIDENCES
          </span>
        </motion.h1>
      </motion.div>

      {/* Desktop Layout */}
      <div className="hidden lg:flex relative w-full max-w-6xl items-center justify-center z-10 mb-8">
        <div className="relative flex w-full gap-6 items-center justify-center">
          {allImages.map((src, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.div
                key={idx}
                variants={imageVariants}
                animate={isActive ? "active" : "inactive"}
                className="relative w-1/3 aspect-[3/4] overflow-hidden rounded-lg cursor-pointer"
                onClick={() => setActiveIndex(idx)}
                whileHover={{
                  scale: isActive ? 1.05 : 1.02,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="relative w-full h-full">
                  <img
                    src={`/${src}`}
                    alt={`Project Image ${idx + 1}`}
                    className="h-full w-full object-cover transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 rounded-lg shadow-2xl border border-white/20"
                      style={{
                        boxShadow:
                          "0 0 40px rgba(255,255,255,0.1), inset 0 0 40px rgba(255,255,255,0.05)",
                      }}
                    />
                  )}
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: isActive ? 1 : 0.6,
                    scale: isActive ? 1.2 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-xs font-bold text-white border border-white/20"
                >
                  {idx + 1}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden flex flex-col w-full max-w-sm sm:max-w-md items-center z-10 mb-8 gap-4">
        {mobileImages.map((src, idx) => {
          const isActive = idx === activeIndex;
          return (
            <motion.div
              key={idx}
              variants={imageVariants}
              animate={isActive ? "active" : "inactive"}
              className="relative w-full aspect-[4/3] overflow-hidden rounded-lg cursor-pointer"
              onClick={() => setActiveIndex(idx)}
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
            >
              <div className="relative w-full h-full">
                <img
                  src={`/${src}`}
                  alt={`Project Image ${idx + 1}`}
                  className="h-full w-full object-cover transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 rounded-lg shadow-2xl border border-white/20"
                    style={{
                      boxShadow:
                        "0 0 30px rgba(255,255,255,0.1), inset 0 0 30px rgba(255,255,255,0.05)",
                    }}
                  />
                )}
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: isActive ? 1 : 0.6,
                  scale: isActive ? 1.2 : 1,
                }}
                transition={{ duration: 0.3 }}
                className="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-xs font-bold text-white border border-white/20"
              >
                {idx + 1}
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Progress Indicators */}
      <div className="flex gap-3 z-10 mb-6">
        {(isMobile ? mobileImages : allImages).map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setActiveIndex(index)}
            className="relative w-10 sm:w-12 h-1 bg-gray-600 rounded-full overflow-hidden"
            whileHover={{ scale: 1.1 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-white to-gray-200 rounded-full"
              initial={false}
              animate={{
                scaleX: index === activeIndex ? 1 : 0,
                opacity: index === activeIndex ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              style={{ originX: 0 }}
            />
            {index === activeIndex && (
              <motion.div
                className="absolute inset-0 bg-white rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 4, ease: "linear" }}
                style={{ originX: 0 }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Description + Button */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.8 }}
        className="text-center max-w-lg z-10 px-4"
      >
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Two-story luxury apartments that feature sunlit living spaces, private
          terraces, and a selection of exclusive amenities.
        </p>
        <motion.button
          whileHover={{
            scale: 1.05,
            backgroundColor: "rgba(255,255,255,0.95)",
            color: "#000000",
          }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, duration: 0.2 }}
          className="group flex items-center gap-3 px-6 py-3 bg-white text-black rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg mx-auto"
        >
          LEARN MORE
          <motion.div className="group-hover:translate-x-1 transition-transform duration-200">
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Ambient Light Effect */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        animate={{
          background: [
            "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
            "radial-gradient(circle, rgba(200,200,255,0.1) 0%, transparent 70%)",
            "radial-gradient(circle, rgba(255,200,200,0.1) 0%, transparent 70%)",
            "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
          ],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
