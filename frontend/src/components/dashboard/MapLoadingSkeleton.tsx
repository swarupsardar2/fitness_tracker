/**
 * Map Loading Skeleton Component
 * Shows while map and gyms are loading
 */

import React from 'react';
import { motion } from 'framer-motion';

const MapLoadingSkeleton: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-[600px] bg-muted rounded-lg overflow-hidden"
    >
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted-foreground/10">
        {/* Animated loading dots */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  repeat: Infinity,
                }}
                className="h-2 w-2 bg-primary rounded-full"
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">Loading map...</p>
        </div>
      </div>

      {/* Background skeleton cards */}
      <div className="absolute bottom-4 right-4 space-y-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{
              duration: 1.5,
              delay: i * 0.2,
              repeat: Infinity,
            }}
            className="h-8 w-8 bg-white rounded-lg shadow-lg"
          />
        ))}
      </div>
    </motion.div>
  );
};

export default MapLoadingSkeleton;
