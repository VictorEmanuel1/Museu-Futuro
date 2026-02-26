import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const biases = [
  {
    title: 'Extrapolação Linear',
    description: 'Assumir que tendências atuais continuarão indefinidamente no mesmo ritmo',
    icon: '📈'
  },
  {
    title: 'Viés de Confirmação',
    description: 'Buscar apenas evidências que confirmam nossas crenças sobre o futuro',
    icon: '🔍'
  },
  {
    title: 'Otimismo Tecnológico',
    description: 'Superestimar benefícios e subestimar desafios de novas tecnologias',
    icon: '🚀'
  },
  {
    title: 'Efeito Manada',
    description: 'Seguir previsões populares sem análise crítica independente',
    icon: '🐑'
  }
];

export const BiasesSection = () => {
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
            Por Que Erramos?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Os vieses cognitivos que nos impedem de prever o futuro com precisão
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {biases.map((bias, index) => {
            const [cardRef, cardVisible] = useScrollAnimation(0.2);
            
            return (
              <motion.div
                key={index}
                ref={cardRef}
                initial={{ opacity: 0, y: 50 }}
                animate={cardVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <div className="text-5xl mb-4">{bias.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{bias.title}</h3>
                  <p className="text-gray-400 text-sm">{bias.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
