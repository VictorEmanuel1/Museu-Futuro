import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { timelineData } from '../../data/timeline';

const TimelineItem = ({ item, index }) => {
  const [ref, isVisible] = useScrollAnimation(0.3);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isVisible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`flex items-center gap-8 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
    >
      <div className={`flex-1 ${isEven ? 'text-right' : 'text-left'}`}>
        <h3 className="text-3xl font-display font-bold text-accent-500 mb-2">
          {item.decade}
        </h3>
        <h4 className="text-xl font-semibold mb-3">{item.title}</h4>
        <ul className="text-gray-400 space-y-1">
          {item.predictions.map((pred, i) => (
            <li key={i}>• {pred}</li>
          ))}
        </ul>
      </div>

      <div className="relative">
        <div className="w-4 h-4 bg-accent-500 rounded-full border-4 border-dark-900" />
      </div>

      <div className="flex-1" />
    </motion.div>
  );
};

export const TimelineSection = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Linha do Tempo dos Futuros Perdidos
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Décadas de otimismo tecnológico e previsões ousadas
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Linha vertical */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-500 to-purple-600" />

          <div className="space-y-16">
            {timelineData.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
