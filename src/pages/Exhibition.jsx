import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { exhibitions } from '../data/exhibitions';
import { Button } from '../components/ui/Button';

export const Exhibition = () => {
  const { id } = useParams();
  const exhibition = exhibitions.find(ex => ex.id === id);
  const [comparisonMode, setComparisonMode] = useState(false);

  if (!exhibition) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold mb-4">Exposição não encontrada</h1>
          <Link to="/" className="text-accent-500 hover:underline">
            Voltar para o início
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="pt-24 pb-20">
      <article className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link to="/" className="text-accent-500 hover:underline mb-4 inline-block">
            ← Voltar às exposições
          </Link>
          
          <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
            <span>{exhibition.year}</span>
            <span>•</span>
            <span>{exhibition.source}</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            {exhibition.title}
          </h1>

          <blockquote className="border-l-4 border-accent-500 pl-6 py-2 text-xl italic text-gray-300 bg-dark-800 rounded-r-lg">
            "{exhibition.quote}"
          </blockquote>
        </motion.div>

        {/* Modo de comparação */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12 text-center"
        >
          <Button 
            onClick={() => setComparisonMode(!comparisonMode)}
            variant="secondary"
          >
            {comparisonMode ? 'Modo Leitura' : 'Modo Comparação'}
          </Button>
        </motion.div>

        {comparisonMode ? (
          /* Modo Comparação - Lado a Lado */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid md:grid-cols-2 gap-8 mb-12"
          >
            <div className="bg-dark-800 border border-accent-500 rounded-xl p-8">
              <h2 className="text-2xl font-display font-bold mb-4 text-accent-500">
                A Previsão
              </h2>
              <p className="text-gray-300 leading-relaxed">{exhibition.prediction}</p>
            </div>

            <div className="bg-dark-800 border border-green-500 rounded-xl p-8">
              <h2 className="text-2xl font-display font-bold mb-4 text-green-500">
                O Que Aconteceu
              </h2>
              <p className="text-gray-300 leading-relaxed">{exhibition.reality}</p>
            </div>
          </motion.div>
        ) : (
          /* Modo Leitura - Sequencial */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
          >
            <section>
              <h2 className="text-3xl font-display font-bold mb-4 text-accent-500">
                A Previsão
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {exhibition.prediction}
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-display font-bold mb-4 text-accent-500">
                Contexto Histórico
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {exhibition.context}
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-display font-bold mb-4 text-accent-500">
                Por Que Parecia Plausível
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {exhibition.plausibility}
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-display font-bold mb-4 text-green-500">
                O Que Realmente Aconteceu
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {exhibition.reality}
              </p>
            </section>

            <section className="bg-dark-800 border border-purple-500 rounded-xl p-8">
              <h2 className="text-3xl font-display font-bold mb-4 text-purple-400">
                Análise Crítica
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {exhibition.analysis}
              </p>
            </section>
          </motion.div>
        )}

        {/* Navegação */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-16 pt-8 border-t border-gray-800 text-center"
        >
          <Link to="/">
            <Button>Ver Mais Exposições</Button>
          </Link>
        </motion.div>
      </article>
    </main>
  );
};
