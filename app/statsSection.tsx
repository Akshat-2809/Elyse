'use client'

import React, { useEffect, useState, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion'

interface StatItemProps {
  value: number
  suffix: string
  title: string
  description: string
  delay?: number
  isSpecial?: boolean
  className?: string
}

const StatItem: React.FC<StatItemProps> = ({ 
  value, 
  suffix, 
  title, 
  description, 
  delay = 0,
  isSpecial = false,
  className = ""
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { duration: 2000, bounce: 0.1 })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (isInView && !isSpecial) {
      const timer = setTimeout(() => {
        animate(motionValue, value, { duration: 2, ease: "easeOut" })
      }, delay)
      return () => clearTimeout(timer)
    }
  }, [isInView, value, delay, isSpecial, motionValue])

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(Math.round(latest))
    })
    return unsubscribe
  }, [springValue])

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: delay / 1000, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.div 
        className="mb-3"
        initial={{ scale: 0.8 }}
        animate={isInView ? { scale: 1 } : { scale: 0.8 }}
        transition={{ duration: 1, delay: (delay / 1000) + 0.2, ease: "backOut" }}
      >
        <div className="flex items-baseline gap-2">
          <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light text-white tracking-tight leading-none">
            {isSpecial ? '24/7' : displayValue}
          </span>
          {!isSpecial && suffix && (
            <motion.span 
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-light text-white/90 self-end mb-2"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: (delay / 1000) + 0.8 }}
            >
              {suffix}
            </motion.span>
          )}
        </div>
      </motion.div>

      {title && (
        <motion.h3 
          className="text-base sm:text-lg md:text-xl lg:text-2xl font-normal text-white mb-2 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: (delay / 1000) + 0.4 }}
        >
          {title}
        </motion.h3>
      )}

      <motion.p 
        className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-400 leading-relaxed max-w-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: (delay / 1000) + 0.6 }}
      >
        {description}
      </motion.p>
    </motion.div>
  )
}

// ✅ FIXED: Hydration-safe floating particles
const FloatingParticle: React.FC<{ index: number }> = ({ index }) => {
  const [position, setPosition] = useState<{ left: string; top: string } | null>(null)

  useEffect(() => {
    const left = `${Math.random() * 100}%`
    const top = `${Math.random() * 100}%`
    setPosition({ left, top })
  }, [])

  if (!position) return null

  return (
    <motion.div
      className="absolute w-1 h-1 bg-white/10 rounded-full"
      style={{
        left: position.left,
        top: position.top,
      }}
      animate={{
        y: [-20, 20, -20],
        x: [-10, 10, -10],
        opacity: [0.1, 0.3, 0.1],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: Math.random() * 6 + 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.5,
      }}
    />
  )
}

const StatsSection: React.FC = () => {
  return (
    <motion.div 
      className="min-h-screen bg-[#121819] relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:50px_50px]" />
      </div>
      
      <div className="relative z-10 w-full h-full flex items-center">
        <div className="container mx-auto px-8 lg:px-16 py-16 max-w-7xl">
          
          {/* Mobile Layout */}
          <div className="block lg:hidden space-y-16">
            <StatItem
              value={150}
              suffix="k sq. ft."
              title=""
              description="of meticulously designed living space."
              delay={0}
              className="text-left"
            />
            <StatItem
              value={60}
              suffix="%"
              title="green spaces"
              description="for tranquility & wellness."
              delay={200}
              className="text-center"
            />
            <StatItem
              value={30}
              suffix=""
              title="exclusive residences,"
              description="each tailored for comfort & elegance."
              delay={400}
              className="text-center"
            />
            <StatItem
              value={0}
              suffix=""
              title="concierge services, meeting"
              description="every need effortlessly."
              delay={600}
              isSpecial={true}
              className="text-center"
            />
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:flex lg:items-center lg:justify-between lg:h-[70vh] lg:max-h-[600px]">
            <motion.div 
              className="flex-1 max-w-md"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <StatItem
                value={150}
                suffix="k sq. ft."
                title=""
                description="of meticulously designed living space."
                delay={0}
                className="text-left"
              />
            </motion.div>

            <motion.div 
              className="flex-1 max-w-2xl ml-16"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <div className="grid grid-cols-2 gap-x-16 gap-y-12 h-full">
                <div className="flex items-center justify-center">
                  <StatItem
                    value={60}
                    suffix="%"
                    title="green spaces"
                    description="for tranquility & wellness."
                    delay={200}
                    className="text-center"
                  />
                </div>
                <div className="flex items-center justify-center">
                  <StatItem
                    value={30}
                    suffix=""
                    title="exclusive residences,"
                    description="each tailored for comfort & elegance."
                    delay={400}
                    className="text-center"
                  />
                </div>
                <div className="col-span-2 flex items-center justify-center">
                  <StatItem
                    value={0}
                    suffix=""
                    title="concierge services, meeting"
                    description="every need effortlessly."
                    delay={600}
                    isSpecial={true}
                    className="text-center"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating particles (hydration-safe) */}
      {[...Array(8)].map((_, i) => (
        <FloatingParticle key={i} index={i} />
      ))}
    </motion.div>
  )
}

export default StatsSection
