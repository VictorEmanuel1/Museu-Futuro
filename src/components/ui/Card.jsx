import { motion } from 'framer-motion';

export const Card = ({ children, className = '', hover = true }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -8, scale: 1.02 } : {}}
      className={`bg-dark-800 border border-gray-700 rounded-xl p-6 transition-shadow duration-300 ${
        hover ? 'hover:shadow-xl hover:shadow-accent-500/10' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
};
