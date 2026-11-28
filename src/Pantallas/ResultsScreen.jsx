import React from 'react';
import { Sparkles, RotateCcw, Play } from 'lucide-react';
import PixelPlantPot from '../Componente/PixelPlantPot';

export default function ResultsScreen({
  questions,
  correctCount,
  growth,
  failedQuestions,
  selectedScope,
  onStartSession,
  onGoHome
}) {
  const accuracy =
    questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  return (
    <main className="relative z-10 max-w-3xl w-full mx-auto px-4 py-8 flex-1 flex flex-col justify-center">
      <div className="michi-card rounded-3xl p-6 sm:p-8 shadow-sm text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFEBF3] border border-[#F8BBD0] text-xs font-semibold text-[#880E4F] mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Resumen de tu Jardín</span>
        </div>

        <h2 className="michi-serif text-2xl sm:text-3xl font-bold text-[#4A2538] mb-4">
          ¡Sesión completada!
        </h2>

        <div className="flex justify-center mb-5">
          <PixelPlantPot growth={growth} happy />
        </div>

        <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto mb-6">
          <div className="p-3 rounded-2xl bg-[#FFEBF3] border border-[#F8BBD0]">
            <div className="text-xs text-[#6D4C41]">Aciertos</div>
            <div className="text-lg sm:text-xl font-bold text-[#880E4F]">
              {correctCount}/{questions.length}
            </div>
          </div>
          <div className="p-3 rounded-2xl bg-[#FFEBF3] border border-[#F8BBD0]">
            <div className="text-xs text-[#6D4C41]">Precisión</div>
            <div className="text-lg sm:text-xl font-bold text-[#4A2538]">{accuracy}%</div>
          </div>
          <div className="p-3 rounded-2xl bg-[#FFEBF3] border border-[#F8BBD0]">
            <div className="text-xs text-[#6D4C41]">Crecimiento</div>
            <div className="text-lg sm:text-xl font-bold text-[#2E7D32]">{growth}%</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {failedQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => onStartSession(selectedScope, failedQuestions)}
              className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-[#E8D5F5] hover:bg-[#D8B4E2] border-2 border-[#880E4F] text-[#4A2538] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reintentar Fallos ({failedQuestions.length})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onStartSession(selectedScope)}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-[#F8BBD0] hover:bg-[#F48FB1] border-2 border-[#880E4F] text-[#880E4F] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Jugar de Nuevo</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-[#FFF9FB] hover:bg-[#FFEBF3] border-2 border-[#F8BBD0] text-[#4A2538] font-semibold text-xs sm:text-sm cursor-pointer"
          >
            Elegir Unidad
          </button>
        </div>
      </div>
    </main>
  );
}