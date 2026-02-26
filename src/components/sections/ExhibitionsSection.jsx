import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { exhibitions } from '../../data/exhibitions';

const ExhibitionCard = ({ exhibition, index }) => {
  const [ref, isVisible] = useScrollAnimation(0.2);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <Link to={`/exposicao/${exhibition.id}`}>
        <Card>
          <div className="flex items-start justify-between mb-4">
            <span className="text-sm text-accent-500 font-medium">{exhibition.year}</span>
            <span className="text-xs text-gray-500">{exhibition.source}</span>
          </div>
          
          <h3 className="text-2xl font-display font-bold mb-3 hover:text-accent-500 transition-colors">
            {exhibition.title}
          </h3>
          
          <blockquote className="border-l-4 border-accent-500 pl-4 italic text-gray-400 mb-4">
            "{exhibition.quote}"
          </blockquote>
          
          <div className="flex items-center text-accent-500 font-medium">
            Explorar exposição →
          </div>
        </Card>
      </Link>
    </motion.div>
  );
};

export const ExhibitionsSection = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="exposicoes" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Exposições em Destaque
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Análises profundas de previsões que moldaram nossa imaginação coletiva
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {exhibitions.map((exhibition, index) => (
            <ExhibitionCard key={exhibition.id} exhibition={exhibition} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
