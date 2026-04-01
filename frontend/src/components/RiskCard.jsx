import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';

const RiskCard = ({ 
  title, 
  subtitle, 
  value, 
  description, 
  isGold = false, 
  glowColor = 'glow-navy',
  backContent,
  children,
  className = '',
  onFlip
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current || isFlipped) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10; // Max 10 degrees
    const rotateY = ((x - centerX) / centerX) * 10;  // Max 10 degrees
    
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleClick = (e) => {
    // Prevent flip if clicking on interactive elements (sliders, buttons)
    if (e.target.closest('button, input, [data-no-flip]')) {
      return;
    }
    
    setIsFlipped(!isFlipped);
    if (onFlip) {
      onFlip(!isFlipped);
    }
  };

  const metricColor = isGold ? 'text-gold' : 'text-text-1';

  return (
    <div className={`relative ${className}`}>
      <motion.div
        ref={cardRef}
        className="relative w-full h-full cursor-pointer"
        style={{
          transformStyle: 'preserve-3d',
          perspective: '1000px'
        }}
        animate={{
          rotateX: isFlipped ? 0 : tilt.x,
          rotateY: isFlipped ? (isFlipped ? 180 : 0) + tilt.y : tilt.y,
          transition: {
            type: 'spring',
            stiffness: 300,
            damping: 20
          }
        }}
        whileHover={{
          z: 20,
          transition: { duration: 0.2 }
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {/* Front Face */}
        <motion.div
          className="absolute inset-0 bg-surface border border-border-1 rounded-lg p-6"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(0deg)'
          }}
          animate={{
            boxShadow: isFlipped 
              ? 'none' 
              : `0 4px 20px rgba(0,0,0,0.1), var(--${glowColor})`
          }}
        >
          {/* Top-edge highlight */}
          <div 
            className="absolute inset-x-0 top-0 h-px rounded-t-lg opacity-30"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)'
            }}
          />
          
          {/* Card Content */}
          <div className="relative z-10">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-text-3">
                    {title}
                  </h3>
                  {description && (
                    <div className="group relative">
                      <HelpCircle className="w-3 h-3 text-text-4 cursor-help" />
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-navy text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        {description}
                      </div>
                    </div>
                  )}
                </div>
                <p className="text-sm text-text-2 font-normal">
                  {subtitle}
                </p>
              </div>
            </div>

            {/* Main Value */}
            <div className="mb-4">
              <div className={`text-2xl font-semibold ${metricColor} font-mono`}>
                {value}
              </div>
            </div>

            {/* Children (additional content) */}
            {children}

            {/* Flip Hint */}
            <div className="absolute bottom-4 right-4 text-xs text-text-4 opacity-50">
              Click to flip
            </div>
          </div>
        </motion.div>

        {/* Back Face */}
        <motion.div
          className="absolute inset-0 bg-surface border border-border-1 rounded-lg p-6"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
          animate={{
            boxShadow: `0 4px 20px rgba(0,0,0,0.1), var(--${glowColor})`
          }}
        >
          {/* Top-edge highlight */}
          <div 
            className="absolute inset-x-0 top-0 h-px rounded-t-lg opacity-30"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)'
            }}
          />
          
          {/* Back Content */}
          <div className="relative z-10 h-full overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-text-3">
                {title} Details
              </h3>
              <div className="text-xs text-text-4 opacity-50">
                Click to flip back
              </div>
            </div>
            
            <div className="space-y-3">
              {backContent || (
                <div className="text-sm text-text-2">
                  <p className="mb-2">Detailed breakdown information will appear here.</p>
                  <p>This includes methodology, sub-metrics, and contextual data.</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default RiskCard;
