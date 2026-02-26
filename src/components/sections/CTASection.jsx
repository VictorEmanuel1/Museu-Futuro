import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export const CTASection = () => {
  const [ref, isVisible] = useScrollAnimation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-accent-500/10 to-purple-600/10" />
      
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isVisible ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 text-center relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
          O Futuro Continua Incerto
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          E talvez seja exatamente isso que o torna fascinante. 
          Explore mais previsões que nunca se tornaram realidade.
        </p>
        <Button onClick={scrollToTop}>
          Voltar ao Início
        </Button>
      </motion.div>
    </section>
  );
};
