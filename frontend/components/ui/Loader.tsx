import React from 'react';
import { motion } from 'framer-motion';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}
const Loader: React.FC<LoaderProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  };
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <motion.div
        className={`${sizeClasses[size]} relative`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-green-500 border-r-green-400"></div>
        <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-green-400 border-r-green-300"></div>
        <div className="absolute inset-4 rounded-full border-4 border-transparent border-t-green-300 border-r-green-200"></div>
      </motion.div>
    </div>
  );
};

export default Loader;
