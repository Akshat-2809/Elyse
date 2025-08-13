"use client"

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, Easing } from 'framer-motion';
import { X } from 'lucide-react';
import AboutSection from './about';
import StatsSection from './statsSection';
import ProjectSection from './projects';
import InspiredLivingPage from './vision';

// Constants
const EASING: Easing = [0.4, 0.0, 0.2, 1];
const ANIMATION_DURATION = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.6,
} as const;

const SCROLL_THRESHOLD = 100;
const SCROLL_SENSITIVITY = 10;

const menuItems = [
  { name: 'HOME', href: '#' },
  { name: 'ABOUT US', href: '#' },
  { name: 'PROJECTS', href: '#' },
  { name: 'CONTACT US', href: '#' },
  { name: 'CAREERS', href: '#' }
] as const;

// Types
type ScrollDirection = 'up' | 'down' | 'idle';
type NavState = 'visible' | 'hidden' | 'initial';

// Animation Variants
const navigationVariants = {
  visible: { 
    y: 0, 
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: EASING
    }
  },
  hidden: { 
    y: -100, 
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: EASING
    }
  },
  initial: { 
    y: -100, 
    opacity: 0 
  }
};

const headerShiftVariants = {
  normal: { x: 0 },
  shifted: { x: -40 }
};

const heroVariants = {
  title: {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 }
  },
  content: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 }
  },
  heading: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 }
  },
  description: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 }
  }
};

const menuOverlayVariants = {
  closed: {
    opacity: 0,
    x: "100%",
    transition: { duration: 0.4, ease: EASING }
  },
  open: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: EASING }
  }
};

const menuItemVariants = {
  closed: {
    opacity: 0,
    x: 30,
    transition: { duration: 0.2 }
  },
  open: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: EASING }
  }
};

const staggerContainer = {
  open: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15
    }
  },
  closed: {
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1
    }
  }
};

// Custom Hooks
const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState<ScrollDirection>('idle');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);

      const scrollDiff = Math.abs(currentScrollY - lastScrollY);
      
      if (scrollDiff < SCROLL_SENSITIVITY) {
        // Not enough movement, keep current direction or set to idle
        ticking = false;
        return;
      }

      // Only update direction on significant scroll movement
      if (currentScrollY > lastScrollY) {
        setScrollDirection('down');
      } else if (currentScrollY < lastScrollY) {
        setScrollDirection('up');
      }

      lastScrollY = currentScrollY > 0 ? currentScrollY : 0;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollDirection);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { scrollDirection, scrollY };
};

// Components
const HamburgerButton: React.FC<{ 
  onClick: () => void; 
  isMenuOpen: boolean 
}> = React.memo(({ onClick, isMenuOpen }) => (
  <motion.button 
    onClick={onClick}
    className="flex flex-col justify-center items-center w-8 h-8 md:w-10 md:h-10 relative z-50"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
  >
    {[...Array(3)].map((_, index) => (
      <motion.span 
        key={index}
        className={`w-5 md:w-6 h-0.5 bg-white ${index < 2 ? 'mb-1' : ''}`}
        animate={{ opacity: isMenuOpen ? 0.6 : 1 }}
        transition={{ duration: 0.2 }}
      />
    ))}
  </motion.button>
));

HamburgerButton.displayName = 'HamburgerButton';

const Navigation: React.FC<{ 
  isLoaded: boolean; 
  isMenuOpen: boolean; 
  onMenuToggle: () => void;
  scrollDirection: ScrollDirection;
  scrollY: number;
}> = React.memo(({ isLoaded, isMenuOpen, onMenuToggle, scrollDirection, scrollY }) => {
  
  const navState = useMemo((): NavState => {
    if (!isLoaded) return 'initial';
    
    // Always show when at the very top or menu is open
    if (scrollY < 20 || isMenuOpen) return 'visible';
    
    // Hide when scrolling down past threshold
    if (scrollDirection === 'down' && scrollY > SCROLL_THRESHOLD) return 'hidden';
    
    // Show when scrolling up
    if (scrollDirection === 'up') return 'visible';
    
    // If we were scrolling down and stopped, stay hidden
    if (scrollDirection === 'idle' && scrollY > SCROLL_THRESHOLD) return 'hidden';
    
    return 'visible';
  }, [isLoaded, isMenuOpen, scrollDirection, scrollY]);

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-40 bg-transparent"
      variants={navigationVariants}
      animate={navState}
    >
      <div className="flex justify-between items-center p-4 md:p-6 lg:px-12 lg:py-6">
        {/* Logo */}
        <motion.div 
          className="text-white font-light text-lg md:text-xl tracking-widest z-50"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: ANIMATION_DURATION.fast }}
        >
          ELYSE
        </motion.div>
        
        {/* Right Side */}
        <motion.div 
          className="flex items-center space-x-2 md:space-x-6"
          variants={headerShiftVariants}
          animate={isMenuOpen ? "shifted" : "normal"}
          transition={{ duration: 0.4, ease: EASING }}
        >
          {/* Language Switcher */}
          <div className="hidden sm:flex items-center space-x-2 md:space-x-3">
            <span className="text-white text-xs md:text-sm font-light">EN</span>
            <div className="w-4 md:w-6 h-px bg-white"></div>
            <span className="text-white text-xs md:text-sm font-light">DE</span>
          </div>
          
          {/* Book a Visit Button */}
          <motion.button 
            className="bg-white text-black px-3 py-1.5 md:px-6 md:py-2 rounded-full text-xs md:text-sm font-medium tracking-wide transition-all duration-300"
            whileHover={{ scale: 1.05, backgroundColor: "#f3f4f6" }}
            whileTap={{ scale: 0.95 }}
          >
            BOOK A VISIT
          </motion.button>

          {/* Hamburger Menu */}
          <HamburgerButton onClick={onMenuToggle} isMenuOpen={isMenuOpen} />
        </motion.div>
      </div>
    </motion.nav>
  );
});

Navigation.displayName = 'Navigation';

const MenuOverlay: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
}> = React.memo(({ isOpen, onClose }) => {
  
  const handleMenuItemClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    onClose();
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Mobile Backdrop */}
          <motion.div 
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-45 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Menu Panel */}
          <motion.div 
            className="fixed top-0 right-0 w-full sm:w-3/4 md:w-1/3 lg:w-1/4 min-w-80 h-full bg-black/20 backdrop-blur-md z-50 border-l border-white/10"
            variants={menuOverlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-l from-black/30 via-black/10 to-transparent" />
            
            <div className="flex flex-col justify-center items-center h-full relative p-6 md:p-8">
              {/* Close Button */}
              <motion.button
                onClick={onClose}
                className="absolute top-4 right-4 md:top-6 md:right-6 text-white hover:text-gray-300 transition-colors z-60 p-2"
                whileHover={{ scale: 1.15, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0.3, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.3, rotate: 90 }}
                transition={{ delay: 0.2, duration: 0.3, ease: EASING }}
              >
                <X size={24} strokeWidth={2} className="drop-shadow-lg" />
              </motion.button>

              {/* Menu Items */}
              <motion.div 
                className="text-center space-y-6 md:space-y-8 relative z-10 w-full"
                variants={staggerContainer}
                initial="closed"
                animate="open"
                exit="closed"
              >
                {menuItems.map((item) => (
                  <motion.div key={item.name} variants={menuItemVariants}>
                    <motion.a 
                      href={item.href}
                      className="block text-white text-xl md:text-2xl font-black tracking-wider relative group cursor-pointer py-2"
                      onClick={handleMenuItemClick}
                      whileHover={{ 
                        scale: 1.05, 
                        color: "#ffffff",
                        textShadow: "0 0 20px rgba(255,255,255,0.5)"
                      }}
                      transition={{ duration: ANIMATION_DURATION.fast, ease: EASING }}
                      style={{ 
                        fontWeight: 900,
                        textShadow: "0 2px 10px rgba(0,0,0,0.8)"
                      }}
                    >
                      {item.name}
                      <motion.div
                        className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-white"
                        whileHover={{ width: "80%", x: "-50%" }}
                        transition={{ duration: ANIMATION_DURATION.normal, ease: EASING }}
                      />
                    </motion.a>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
});

MenuOverlay.displayName = 'MenuOverlay';

const HeroSection: React.FC<{ 
  isLoaded: boolean; 
  isMenuOpen: boolean 
}> = React.memo(({ isLoaded, isMenuOpen }) => (
  <section className="relative h-screen flex flex-col justify-end overflow-hidden">
    {/* Background Image */}
    <div 
      className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url('/LandingPage.webp')` }}
    >
      <div className="absolute inset-0 bg-black/20"></div>
    </div>

    {/* Main Title */}
    <motion.div 
      className="absolute left-1/2 transform -translate-x-1/2 top-1/3 -translate-y-1/2 z-10"
      variants={heroVariants.title}
      initial="initial"
      animate={isLoaded ? "animate" : "initial"}
      transition={{ duration: ANIMATION_DURATION.slow, delay: 0.2, ease: EASING }}
    >
      <motion.h1 
        className="text-6xl xs:text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[12rem] 2xl:text-[14rem] font-light tracking-wider text-white leading-none text-center"
        animate={{ opacity: isMenuOpen ? 0.7 : 1 }}
        transition={{ duration: 0.4 }}
        style={{ 
          fontFamily: 'serif',
          letterSpacing: '0.1em',
          textShadow: '0 0 40px rgba(0,0,0,0.8), 0 0 80px rgba(0,0,0,0.4)'
        }}
      >
        ELYSE
      </motion.h1>
    </motion.div>

    {/* Content Box */}
    <motion.div 
      className="relative bg-transparent p-4 md:p-6 lg:p-8 z-20 mb-8 mx-4 md:mx-8 lg:ml-16 lg:mr-16 md:max-w-md md:ml-auto"
      variants={heroVariants.content}
      initial="initial"
      animate={isLoaded ? "animate" : "initial"}
      transition={{ duration: ANIMATION_DURATION.slow, delay: 0.4, ease: EASING }}
    >
      <motion.h2 
        className="text-base sm:text-lg md:text-2xl lg:text-3xl font-medium mb-3 md:mb-5 tracking-wide leading-tight text-white text-center md:text-left"
        variants={heroVariants.heading}
        initial="initial"
        animate={isLoaded ? "animate" : "initial"}
        transition={{ duration: ANIMATION_DURATION.slow, delay: 0.5, ease: EASING }}
        style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}
      >
        HOLISTIC LUXURY<br />
        IN PERFECT HARMONY
      </motion.h2>
      <motion.p 
        className="text-sm sm:text-base md:text-lg lg:text-xl text-white leading-relaxed font-normal opacity-95 text-center md:text-left"
        variants={heroVariants.description}
        initial="initial"
        animate={isLoaded ? "animate" : "initial"}
        transition={{ duration: ANIMATION_DURATION.slow, delay: 0.6, ease: EASING }}
        style={{ textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}
      >
        Welcome to Elyse Residences, where timeless design meets unparalleled craftsmanship to create an unmatched residential sanctuary of elegance and serenity.
      </motion.p>
    </motion.div>
  </section>
));

HeroSection.displayName = 'HeroSection';

// Main Component
const ElyseHomePage: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollDirection, scrollY } = useScrollDirection();

  // Initialize page load state
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Menu handlers
  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <div className="text-white relative">
      <Navigation 
        isLoaded={isLoaded} 
        isMenuOpen={isMenuOpen} 
        onMenuToggle={toggleMenu}
        scrollDirection={scrollDirection}
        scrollY={scrollY}
      />

      <MenuOverlay isOpen={isMenuOpen} onClose={closeMenu} />

      <HeroSection isLoaded={isLoaded} isMenuOpen={isMenuOpen} />

      <AboutSection />
      <StatsSection />
      <ProjectSection />
      <InspiredLivingPage />
    </div>
  );
};

export default ElyseHomePage;