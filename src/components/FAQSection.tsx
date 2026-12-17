import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS } from '../data/content';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';
import { DustParticles } from './DustParticles';
import { useWhatsAppSurvey } from '../context/WhatsAppContext';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openWhatsAppSurvey } = useWhatsAppSurvey();

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative py-28 bg-[#07080a] text-white overflow-hidden border-t border-amber-500/20">
      
      {/* Lighting */}
      <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:30px_30px] opacity-10 pointer-events-none" />
      <DustParticles theme="dark" density="low" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-team-display tracking-tight">
            Perguntas <span className="text-amber-400">Frequentes</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base mt-3 font-team-body">
            Tudo o que você precisa saber antes de iniciar seu treinamento na Opera Formação.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#0e1017] border border-amber-500/25 hover:border-amber-400 transition overflow-hidden shadow-lg"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-bold text-white font-team-display tracking-tight">
                    {item.question}
                  </span>
                  <div className={`p-2.5 rounded-xl transition-all duration-300 flex-shrink-0 ${isOpen ? 'rotate-180 bg-amber-400 text-black' : 'bg-amber-500/15 text-amber-400'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-6 pt-0 text-gray-300 text-sm sm:text-base leading-relaxed border-t border-white/10 mt-2 font-team-body">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-16 p-8 rounded-3xl bg-[#0e1017] text-white border border-amber-500/30 text-center space-y-4 shadow-2xl">
          <h4 className="text-xl sm:text-2xl font-bold text-white font-team-display tracking-tight">
            Ainda tem alguma dúvida específica?
          </h4>
          <p className="text-gray-300 text-xs sm:text-sm font-team-body max-w-xl mx-auto">
            Nossa equipe de atendimento no WhatsApp está disponível diariamente das 07h30 às 00h para te ajudar.
          </p>
          <button
            onClick={() => openWhatsAppSurvey('Olá! Estava visualizando o FAQ da Opera Formação e tenho uma dúvida.')}
            type="button"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-black font-extrabold text-sm uppercase tracking-wider rounded-xl shadow-[0_0_25px_rgba(212,175,55,0.4)] transition font-team-display transform hover:scale-105 cursor-pointer"
          >
            <WhatsAppIcon className="w-5 h-5 text-black" />
            <span>Falar com Atendente Agora</span>
          </button>
        </div>

      </div>
    </section>
  );
};

