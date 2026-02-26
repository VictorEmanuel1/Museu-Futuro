import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useState } from 'react';

const predictionCards = [
  {
    title: 'Carros Voadores',
    prediction: 'Todos terão carros voadores até o ano 2000',
    reality: 'Ainda dirigimos no chão',
    year: '1950s'
  },
  {
    title: 'Colonização de Marte',
    prediction: 'Bases permanentes em Marte até 1980',
    reality: 'Apenas robôs visitaram',
    year: '1960s'
  },
  {
    title: 'Fim do Trabalho',
    prediction: 'Robôs farão todo o trabalho até 2000',
    reality: 'Ainda trabalhamos 40h/semana',
    year: '1970s'
  }
];

const PredictionCard = ({ card, index }) => {
  const [ref, isVisible] = useScrollAnimation(0.2);
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="perspective-1000"
    >
      <Card 
        hover={false}
        className="cursor-pointer h-64 relative"
        onClick={() => setFlipped(!flipped)}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.6 }}
          className="w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Frente */}
          <div 
            className="absolute inset-0 flex flex-col justify-center items-center backface-hidden"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <span className="text-sm text-accent-500 mb-2">{card.year}</span>
            <h3 className="text-2xl font-display font-bold mb-4">{card.title}</h3>
            <p className="text-gray-400 italic">"{card.prediction}"</p>
            <p className="text-sm text-gray-500 mt-4">Clique para revelar</p>
          </div>

          {/* Verso */}
          <div 
            className="absolute inset-0 flex flex-col justify-center items-center backface-hidden bg-dark-700"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <h4 className="text-xl font-bold mb-4 text-accent-500">Realidade</h4>
            <p className="text-gray-300 text-center">{card.reality}</p>
          </div>
        </motion.div>
      </Card>
    </motion.div>
  );
};

export const PredictionsSection = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="py-20 bg-dark-800">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            O Futuro Que Prometeram
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Previsões confiantes que pareciam inevitáveis, mas nunca aconteceram
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {predictionCards.map((card, index) => (
            <PredictionCard key={index} card={card} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
