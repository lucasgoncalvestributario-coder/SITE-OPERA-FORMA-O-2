import React from 'react';
import { motion } from 'motion/react';
import { Building2, Users, MapPin, Briefcase } from 'lucide-react';
import { DIRECTOR_INFO } from '../data/content';
import { DustParticles } from './DustParticles';

export const DirectorSection: React.FC = () => {
  return (
    <section id="diretor" className="relative py-20 sm:py-24 bg-[#07080a] text-white overflow-hidden border-t border-amber-500/20">
      
      {/* Background Subtle Ambience & Dark Dust Particles */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:28px_28px] opacity-10 pointer-events-none" />
      <DustParticles theme="dark" density="low" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-team-display tracking-tight">
            Valiandro <span className="text-amber-400">Bock</span>
          </h2>
          
          <p className="text-gray-300 text-sm sm:text-base font-team-body font-medium mt-1.5">
            Diretor & CEO da Opera Formação
          </p>

          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.6)]"></div>
        </div>

        {/* Executive Profile Card */}
        <div className="relative p-6 sm:p-10 rounded-3xl bg-[#0e1017] border border-amber-500/30 shadow-[0_0_40px_rgba(0,0,0,0.7)]">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Executive Photo Column - Bigger, Bright & Colorful */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:col-span-6 relative text-center flex justify-center"
            >
              <div className="relative w-full max-w-sm sm:max-w-md h-[420px] sm:h-[480px] rounded-3xl overflow-hidden border-2 border-amber-400/70 shadow-[0_0_30px_rgba(245,158,11,0.2)] group">
                <img
                  src={DIRECTOR_INFO.photo}
                  alt={DIRECTOR_INFO.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover filter brightness-105 saturate-110 contrast-105 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Vivid Corner Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>

                <div className="absolute bottom-4 left-4 right-4 bg-[#07080a]/90 backdrop-blur-md p-3.5 rounded-2xl border border-amber-400/40 shadow-lg text-center">
                  <span className="text-white font-bold text-base tracking-wide font-team-display block">
                    {DIRECTOR_INFO.name}
                  </span>
                  <span className="text-amber-400 text-xs font-team-body font-medium block mt-0.5">
                    {DIRECTOR_INFO.role}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Stats Column - ONLY the 3 items requested */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="md:col-span-6 space-y-4"
            >
              <div className="space-y-3">
                {/* Stat 1: Experiência */}
                <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#12151f] border border-amber-500/25 hover:border-amber-400 transition shadow-md group">
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 text-black shadow-md flex-shrink-0">
                    <Briefcase className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="text-xl sm:text-2xl font-extrabold text-white font-team-display tracking-tight block">
                      Mais de 3 Anos
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-gray-300 font-team-body">
                      De experiência no ramo
                    </span>
                  </div>
                </div>

                {/* Stat 2: Alunos */}
                <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#12151f] border border-amber-500/25 hover:border-amber-400 transition shadow-md group">
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 text-black shadow-md flex-shrink-0">
                    <Users className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="text-xl sm:text-2xl font-extrabold text-white font-team-display tracking-tight block">
                      Mais de 1.650
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-gray-300 font-team-body">
                      Alunos formados no Brasil
                    </span>
                  </div>
                </div>

                {/* Stat 3: Cidades */}
                <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#12151f] border border-amber-500/25 hover:border-amber-400 transition shadow-md group">
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 text-black shadow-md flex-shrink-0">
                    <MapPin className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="text-xl sm:text-2xl font-extrabold text-white font-team-display tracking-tight block">
                      26 Cidades
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-gray-300 font-team-body">
                      Cidades atendidas em 8 Estados
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};



