import { motion } from 'framer-motion';

export const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
  const baseStyles = 'px-8 py-3 rounded-lg font-medium transition-all duration-300';
  const variants = {
    primary: 'bg-accent-500 hover:bg-accent-600 text-white shadow-lg shadow-accent-500/30',
    secondary: 'bg-dark-700 hover:bg-dark-600 text-white border border-gray-700'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};
