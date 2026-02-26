import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Header = () => {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 backdrop-blur-md border-b border-gray-800"
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-display font-bold text-gradient">
          Museu de Futuros
        </Link>
        <div className="flex gap-6">
          <Link 
            to="/" 
            className="text-gray-300 hover:text-white transition-colors"
            aria-label="Página inicial"
          >
            Início
          </Link>
          <Link 
            to="/#exposicoes" 
            className="text-gray-300 hover:text-white transition-colors"
            aria-label="Ver exposições"
          >
            Exposições
          </Link>
        </div>
      </nav>
    </motion.header>
  );
};
