import React from 'react';
import { BookOpen, CheckCircle2, XCircle, ChevronRight, Droplets, Sun } from 'lucide-react';
import PixelPlantPot from '../Componente/PixelPlantPot';

export default function PlayingScreen({
  questions,
  currentIndex,
  currentQuestion,
  selectedOption,
  isAnswered,
  correctCount,
  growth,
  wigglePlant,
  happyPlant,
  onBackHome,
  onGentleCare,
  onSelectOption,
  onNext
}) {
  if (!currentQuestion) return null;

  return (
    <main className="relative z-10 max-w-4xl w-full mx-auto px-4 py-6 flex-1 flex flex-col justify-center">
      <div className="michi-card rounded-3xl p-5 sm:p-7 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#FFEBF3]">
          <button
            type="button"
            onClick={onBackHome}
            className="px-3 py-1.5 rounded-xl bg-[#FFEBF3] hover:bg-[#FFD6E7] border border-[#F8BBD0] text-xs font-semibold text-[#880E4F] cursor-pointer"
          >
            ← Inicio
          </button>

          <div className="text-xs sm:text-sm font-semibold text-[#4A2538]">
            Pregunta {currentIndex + 1} de {questions.length} • Aciertos:{' '}
            <strong className="text-[#880E4F]">{correctCount}</strong> • Crecimiento:{' '}
            <strong className="text-[#2E7D32]">{growth}%</strong>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-4 rounded-2xl bg-[#FFEBF3]/80 border border-[#F8BBD0] p-4 flex flex-col items-center">
            <PixelPlantPot growth={growth} wiggle={wigglePlant} happy={happyPlant} />

            <div className="mt-4 flex items-center gap-2 w-full">
              <button
                type="button"
                disabled={isAnswered}
                onClick={() => onGentleCare(3)}
                className="flex-1 py-2 px-2 rounded-xl bg-[#E8F5E9] hover:bg-[#C8E6C9] border border-[#A5D6A7] text-[#2E7D32] text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer disabled:opacity-45"
              >
                <Droplets className="w-3.5 h-3.5" /> Regar
              </button>
              <button
                type="button"
                disabled={isAnswered}
                onClick={() => onGentleCare(3)}
                className="flex-1 py-2 px-2 rounded-xl bg-[#FFFDE7] hover:bg-[#FFF9C4] border border-[#FFF59D] text-[#8D6E63] text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer disabled:opacity-45"
              >
                <Sun className="w-3.5 h-3.5" /> Sol
              </button>
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E8D5F5] text-[#4A2538] text-xs font-semibold">
                <BookOpen className="w-3.5 h-3.5 text-[#880E4F]" />
                {currentQuestion.unitTitle}
              </span>
              <span className="text-xs text-[#6D4C41]">{currentQuestion.topic}</span>
            </div>

            <h2 className="michi-serif text-lg sm:text-xl font-bold text-[#4A2538] mb-4 leading-snug">
              {currentQuestion.question}
            </h2>

            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const letter = ['A', 'B', 'C', 'D'][idx];
                const isSelected = selectedOption === idx;
                const isCorrectOpt = idx === currentQuestion.correctIndex;

                let cardStyle =
                  'bg-[#FFF9FB] hover:bg-[#FFEBF3] border-[#F8BBD0] text-[#4A2538]';
                if (isAnswered) {
                  if (isCorrectOpt) {
                    cardStyle = 'bg-[#E8F5E9] border-[#66BB6A] text-[#1B5E20]';
                  } else if (isSelected) {
                    cardStyle = 'bg-[#FFEBEE] border-[#EF9A9A] text-[#B71C1C]';
                  } else {
                    cardStyle = 'bg-[#FFF9FB]/70 border-[#F8BBD0]/50 text-[#4A2538]/65';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => onSelectOption(idx)}
                    className={`w-full p-3.5 rounded-2xl border-2 text-left flex items-start gap-3 transition-colors cursor-pointer ${cardStyle}`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-[#FFD6E7] border border-[#F8BBD0] text-[#880E4F] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {letter}
                    </span>
                    <span className="text-xs sm:text-sm leading-relaxed flex-1">{opt}</span>
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="mt-4 p-4 rounded-2xl bg-[#FFEBF3] border border-[#F8BBD0]">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#880E4F]">
                    {selectedOption === currentQuestion.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                        <span>¡Muy bien! Tu planta crece un poco más.</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-[#C62828]" />
                        <span>
                          Respuesta correcta: {['A', 'B', 'C', 'D'][currentQuestion.correctIndex]}
                        </span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onNext}
                    className="px-4 py-2 rounded-xl bg-[#F8BBD0] hover:bg-[#F48FB1] border border-[#880E4F] text-[#880E4F] text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <span>
                      {currentIndex + 1 >= questions.length ? 'Ver Resumen' : 'Siguiente'}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-[#4A2538] leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}