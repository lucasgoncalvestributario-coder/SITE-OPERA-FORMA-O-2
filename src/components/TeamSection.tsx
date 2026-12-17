import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/content';
import { DustParticles } from './DustParticles';

export const TeamSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Keep positions 1 (Amanda), 2 (Lucas), and 3 (Raquel) fixed; randomize the remaining members
  const orderedMembers = useMemo(() => {
    const fixedFirstThree = TEAM_MEMBERS.slice(0, 3);
    const remaining = [...TEAM_MEMBERS.slice(3)];
    for (let i = remaining.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
    }
    return [...fixedFirstThree, ...remaining];
  }, []);

  // Ensure all team portraits with images are pre-decoded in high quality immediately on mount
  useEffect(() => {
    orderedMembers.forEach((member) => {
      if (!member.image) return;
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.decoding = 'async';
      img.src = member.image;
      if ('decode' in img) {
        img.decode().catch(() => {});
      }
    });
  }, [orderedMembers]);

  const updateScrollState = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    setCanScrollPrev(scrollLeft > 8);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 8);

    const firstCard = container.firstElementChild as HTMLElement | null;
    if (firstCard) {
      const style = window.getComputedStyle(container);
      const gap = parseFloat(style.columnGap || style.gap || '16') || 16;
      const step = firstCard.offsetWidth + gap;
      const index = Math.min(
        orderedMembers.length - 1,
        Math.max(0, Math.round(scrollLeft / step))
      );
      setActiveIndex(index);
    }
  }, [orderedMembers.length]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByStep = (direction: 'prev' | 'next') => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const firstCard = container.firstElementChild as HTMLElement | null;
    const style = window.getComputedStyle(container);
    const gap = parseFloat(style.columnGap || style.gap || '16') || 16;
    const cardStep = firstCard ? firstCard.offsetWidth + gap : 280;
    const multiplier = window.innerWidth >= 768 ? 2 : 1;

    container.scrollBy({
      left: direction === 'next' ? cardStep * multiplier : -cardStep * multiplier,
      behavior: 'smooth',
    });
  };

  const scrollToMember = (index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const targetCard = container.children[index] as HTMLElement | undefined;
    if (targetCard) {
      targetCard.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start',
      });
    }
  };

  return (
    <section
      id="equipe"
      className="relative py-20 sm:py-28 bg-[#07080a] text-white overflow-hidden border-t border-amber-500/20"
    >
      {/* Subtle Graphite & Industrial Amber Atmospheric Lighting */}
      <div className="absolute -top-28 left-1/3 w-[560px] h-[420px] bg-amber-500/6 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute -bottom-28 right-1/4 w-[460px] h-[360px] bg-amber-400/5 rounded-full blur-[160px] pointer-events-none" />
      <DustParticles theme="dark" density="low" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Discrete Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14 border-b border-white/10 pb-7">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-team-display tracking-tight leading-tight">
              Conheça Nossa{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500">
                Equipe
              </span>
            </h2>
            <p className="text-gray-300 text-sm sm:text-base font-team-body mt-2.5 leading-relaxed">
              Profissionais dedicados à organização, atendimento e acompanhamento completo da sua formação.
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-yellow-500 mt-4 rounded-full shadow-[0_0_12px_rgba(245,158,11,0.5)]" />
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <span className="text-xs font-team-body font-medium text-gray-400 tabular-nums">
              <strong className="text-amber-400 font-semibold">{activeIndex + 1}</strong> / {orderedMembers.length} integrantes
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByStep('prev')}
                disabled={!canScrollPrev}
                className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#12141c] border border-amber-500/25 hover:border-amber-400 text-amber-400 hover:bg-amber-500/10 transition-all duration-200 disabled:opacity-30 disabled:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                aria-label="Integrante anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => scrollByStep('next')}
                disabled={!canScrollNext}
                className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#12141c] border border-amber-500/25 hover:border-amber-400 text-amber-400 hover:bg-amber-500/10 transition-all duration-200 disabled:opacity-30 disabled:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                aria-label="Próximo integrante"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Team Showcase */}
        <div className="relative">
          <div
            ref={scrollContainerRef}
            onScroll={updateScrollState}
            className="flex gap-3.5 sm:gap-6 overflow-x-auto snap-x snap-mandatory py-3 px-0.5 scroll-smooth"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {orderedMembers.map((member) => {
              const showPhoto = Boolean(member.image) && !failedImages[member.id];

              return (
                <article
                  key={member.id}
                  className="group snap-start shrink-0 w-[44vw] min-w-[162px] max-w-[205px] sm:w-[232px] sm:max-w-none md:w-[248px] lg:w-[264px] flex flex-col"
                >
                  {/* Vertical Portrait Frame — Black/Graphite surface, 1px subtle golden edge glow, soft depth shadow */}
                  <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-gradient-to-b from-[#161922] to-[#0b0d12] border border-amber-500/25 group-hover:border-amber-400/65 shadow-[0_14px_34px_-8px_rgba(0,0,0,0.85),0_0_24px_-6px_rgba(245,158,11,0.16)] group-hover:shadow-[0_18px_40px_-8px_rgba(0,0,0,0.92),0_0_32px_-4px_rgba(245,158,11,0.28)] transition-all duration-300 ease-out">
                    {showPhoto ? (
                      <img
                        src={member.image}
                        alt={`${member.name} — ${member.role}`}
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [member.id]: true }))
                        }
                        className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03] select-none"
                      />
                    ) : (
                      /* Reserved executive slot when photo is pending */
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#161922] via-[#10131b] to-[#0a0c10] px-4 text-center">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1b1f2a] border border-amber-500/25 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(245,158,11,0.08)]">
                          <User className="w-8 h-8 sm:w-10 sm:h-10 text-amber-400/60" />
                        </div>
                        <span className="text-[11px] font-team-body text-gray-400 tracking-wide">
                          Foto em breve
                        </span>
                      </div>
                    )}

                    {/* Subtle warm golden edge rim */}
                    <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-amber-400/15 group-hover:ring-amber-400/40 transition-colors duration-300 pointer-events-none" />
                  </div>

                  {/* Member Identification Below Portrait — Strong White Name + Yellow Role */}
                  <div className="pt-3.5 px-1 transition-transform duration-300 ease-out group-hover:translate-x-0.5">
                    <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-amber-300 transition-colors duration-200 font-team-display uppercase tracking-wide leading-tight truncate">
                      {member.name}
                    </h3>
                    <p className="text-xs sm:text-[13px] font-medium text-amber-400 font-team-body mt-0.5 truncate">
                      {member.role}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Subtle Right Edge Fade Hint */}
          {canScrollNext && (
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-0 right-0 bottom-14 w-16 bg-gradient-to-l from-[#07080a] via-[#07080a]/65 to-transparent pointer-events-none z-10"
            />
          )}
        </div>

        {/* Pagination Dots & Swipe Hint */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center gap-3">
          <div className="flex items-center justify-center gap-2">
            {orderedMembers.map((member, idx) => (
              <button
                key={member.id}
                type="button"
                onClick={() => scrollToMember(idx)}
                aria-label={`Visualizar ${member.name}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  activeIndex === idx
                    ? 'w-7 bg-gradient-to-r from-amber-400 to-yellow-500 shadow-[0_0_10px_rgba(245,158,11,0.7)]'
                    : 'w-2 bg-gray-700 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          <p className="text-xs font-team-body text-gray-400">
            Deslize para o lado para conhecer toda a equipe
          </p>
        </div>
      </div>
    </section>
  );
};
