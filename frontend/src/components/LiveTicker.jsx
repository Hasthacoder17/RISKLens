import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const LiveTicker = () => {
  const [tickerData, setTickerData] = useState([]);
  const [isPaused, setIsPaused] = useState(false);
  const animationRef = useRef(null);
  const containerRef = useRef(null);

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const generateMockData = () => {
      const mockData = [
        { symbol: 'S&P 500', price: 4532.15, change: 1.2, ticker: '^GSPC' },
        { symbol: 'Nasdaq', price: 14256.78, change: -0.8, ticker: '^IXIC' },
        { symbol: 'FTSE 100', price: 7654.32, change: 0.5, ticker: '^FTSE' },
        { symbol: 'Dow Jones', price: 35678.90, change: 1.5, ticker: '^DJI' },
        { symbol: 'Nikkei 225', price: 33456.78, change: -1.2, ticker: '^N225' },
        { symbol: 'Hang Seng', price: 18765.43, change: 0.3, ticker: '^HSI' },
        { symbol: 'ASX 200', price: 7890.12, change: 0.9, ticker: '^AXJO' },
        { symbol: 'SMI', price: 11234.56, change: -0.4, ticker: '^SSMI' },
        { symbol: 'DAX', price: 16789.01, change: 1.1, ticker: '^GDAXI' },
        { symbol: 'Bovespa', price: 9876.54, change: -0.7, ticker: '^BVSP' },
        // Add user holdings
        { symbol: 'AAPL', price: 175.50, change: 2.3, ticker: 'AAPL', isHolding: true },
        { symbol: 'MSFT', price: 380.25, change: 1.8, ticker: 'MSFT', isHolding: true },
        { symbol: 'GOOGL', price: 142.80, change: -0.5, ticker: 'GOOGL', isHolding: true },
        { symbol: 'AMZN', price: 145.30, change: 3.1, ticker: 'AMZN', isHolding: true },
      ];
      
      setTickerData(mockData);
    };

    generateMockData();
    
    // Update every 30 seconds
    const interval = setInterval(() => {
      generateMockData();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  const renderTickerItem = (item, index) => {
    const isPositive = item.change >= 0;
    const changeColor = isPositive ? 'text-green' : 'text-red';
    const TrendIcon = isPositive ? TrendingUp : TrendingDown;
    
    return (
      <motion.div
        key={`${item.ticker}-${index}`}
        className="flex items-center gap-3 px-4 py-2 whitespace-nowrap"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Symbol */}
        <div className="flex items-center gap-2">
          <span className={`font-mono font-semibold text-text-1 ${
            item.isHolding ? 'text-gold' : ''
          }`}>
            {item.symbol}
          </span>
          {item.isHolding && (
            <div className="w-1 h-1 bg-gold rounded-full" />
          )}
        </div>
        
        {/* Price */}
        <span className="font-mono text-text-2">
          {item.price.toLocaleString()}
        </span>
        
        {/* Change */}
        <div className={`flex items-center gap-1 ${changeColor}`}>
          <TrendIcon className="w-3 h-3" />
          <span className="font-mono text-sm font-semibold">
            {isPositive ? '+' : ''}{item.change}%
          </span>
        </div>
      </motion.div>
    );
  };

  // Duplicate data for seamless scrolling
  const duplicatedData = [...tickerData, ...tickerData];

  return (
    <div 
      ref={containerRef}
      className="bg-bg-raised border-b border-border-1 overflow-hidden relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Gradient edges for fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-bg-raised to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-bg-raised to-transparent z-10" />
      
      {/* Ticker content */}
      <div className="relative h-10">
        <motion.div
          ref={animationRef}
          className="flex items-center h-full"
          animate={{
            x: isPaused ? 0 : -tickerData.length * 200 // Adjust width based on content
          }}
          transition={{
            x: {
              type: "tween",
              ease: "linear",
              duration: 30, // 30 seconds for full scroll
              repeat: Infinity,
              repeatDelay: 0
            }
          }}
          style={{ width: `${duplicatedData.length * 200}px` }} // Ensure enough width
        >
          <AnimatePresence>
            {duplicatedData.map((item, index) => (
              <div key={`${item.ticker}-${index}`} style={{ width: '200px' }}>
                {renderTickerItem(item, index)}
              </div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      
      {/* Pause indicator */}
      {isPaused && (
        <div className="absolute top-1 right-1 px-2 py-1 bg-navy/80 text-white text-xs rounded">
          PAUSED
        </div>
      )}
    </div>
  );
};

export default LiveTicker;
