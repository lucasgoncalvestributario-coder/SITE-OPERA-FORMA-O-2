import React from 'react';
import { motion } from 'motion/react';
import { MACHINES_LIST } from '../data/content';
import { CheckCircle2, HardHat } from 'lucide-react';
import { DustParticles } from './DustParticles';

export const MachinesSection: React.FC = () => {
  return (
    <section id="maquinas" className="relative py-24 sm:py-28 bg-[#090b10] text-white overflow-hidden border-t border-amber-500/20">
      
      {/* Background Lighting & Ultra-Subtle Ambient Dust */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:28px_28px] opacity-10 pointer-events-none" />
      <DustParticles theme="dark" density="low" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-team-display tracking-tight leading-tight">
            Máquinas de <span className="text-amber-400">Formação</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base mt-3 max-w-2xl mx-auto font-team-body">
            Capacitação prática completa nas 3 principais máquinas da construção civil e mineração — todas inclusas na mesma formação.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
        </div>

        {/* 3 Machines - Side-by-side horizontal scroll on mobile, 3-column grid on desktop */}
        <div className="flex lg:grid lg:grid-cols-3 gap-6 overflow-x-auto snap-x snap-mandatory pb-6 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-thin">
          {MACHINES_LIST.map((machine, index) => (
            <motion.div
              key={machine.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="w-[85vw] sm:w-[360px] lg:w-auto snap-center shrink-0 lg:shrink relative rounded-3xl bg-[#0e1017] border border-amber-500/25 overflow-hidden shadow-xl hover:shadow-[0_0_30px_rgba(245,158,11,0.18)] hover:border-amber-400 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* 100% Fill Photo Container */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#07080a] border-b border-amber-500/20">
                  <img
                    src={machine.image}
                    alt={machine.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080a]/75 via-transparent to-transparent pointer-events-none" />

                  {/* Category Tag */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 rounded-full bg-[#07080a]/90 text-amber-400 font-team-body text-[11px] font-semibold uppercase tracking-wider backdrop-blur-sm border border-amber-500/40 shadow-sm">
                      {machine.tag}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-7 space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-team-display tracking-tight">
                      {machine.name}
                    </h3>
                    <div className="w-12 h-1 bg-amber-500 rounded-full mt-1.5" />
                  </div>

                  <p className="text-gray-300 text-sm font-team-body leading-relaxed">
                    {machine.description}
                  </p>

                  <div className="pt-3 border-t border-white/10 space-y-2.5">
                    <span className="text-xs font-team-body font-bold uppercase tracking-wider text-amber-400 block">
                      Conteúdo Prático & Operacional:
                    </span>
                    {machine.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-gray-200 font-team-body">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Informative Quality Note */}
        <div className="mt-12 p-6 rounded-2xl bg-[#11131b] text-white border border-amber-500/25 max-w-4xl mx-auto text-center shadow-lg">
          <p className="text-xs sm:text-sm text-gray-300 font-team-body leading-relaxed">
            <strong className="text-amber-400 font-semibold font-team-display">Formação Tripla Integrada:</strong> O aluno aprende e opera na prática a Escavadeira Hidráulica, Retroescavadeira e Mini Pá Carregadeira (Bobcat) durante o mesmo curso.
          </p>
        </div>

      </div>
    </section>
  );
};
