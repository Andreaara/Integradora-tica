import React, { useMemo } from 'react';
import { Sprout } from 'lucide-react';

/**
 * Planta pixelada en maceta que avanza de semilla/brote a tallo, hojas, capullo y flor.
 */
export default function PixelPlantPot({ growth = 0, wiggle = false, happy = false }) {
  const stage = useMemo(() => {
    if (growth >= 90) return { num: 5, name: 'Flor florecida' };
    if (growth >= 65) return { num: 4, name: 'Capullo listo' };
    if (growth >= 40) return { num: 3, name: 'Tallo con hojas' };
    if (growth >= 15) return { num: 2, name: 'Brote tierno' };
    return { num: 1, name: 'Semilla' };
  }, [growth]);

  return (
    <div
      className={`michi-pixelated flex flex-col items-center select-none transition-transform duration-300 ${
        happy ? 'scale-105' : 'scale-100'
      } ${wiggle ? 'animate-pulse' : ''}`}
    >
      <div className="mb-2 px-3 py-1 rounded-full bg-[#FFF9FB] border border-[#F8BBD0] text-xs font-semibold text-[#880E4F]">
        {stage.name} ({growth}%)
      </div>

      {/* Crecimiento de la planta */}
      <div className="h-28 flex flex-col items-center justify-end">
        {stage.num === 5 && (
          <div className="flex flex-col items-center -mb-0.5">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-[#F8BBD0] border border-[#880E4F]" />
              <div className="w-3.5 h-3.5 bg-[#FFF59D] border border-[#880E4F] -mt-1" />
              <div className="w-3 h-3 bg-[#F8BBD0] border border-[#880E4F]" />
            </div>
            <div className="w-3 h-2.5 bg-[#F48FB1] border border-[#880E4F] -mt-0.5" />
          </div>
        )}

        {stage.num === 4 && (
          <div className="flex flex-col items-center -mb-0.5">
            <div className="w-3.5 h-4 bg-[#F8BBD0] border border-[#880E4F] rounded-t" />
            <div className="flex items-center gap-0.5 -mt-0.5">
              <div className="w-3.5 h-2 bg-[#81C784] border border-[#4E342E]" />
              <div className="w-3.5 h-2 bg-[#66BB6A] border border-[#4E342E]" />
            </div>
          </div>
        )}

        {stage.num >= 3 && (
          <div className="flex flex-col items-center">
            <div className="flex items-center">
              <div className="w-3.5 h-2 bg-[#81C784] border border-[#4E342E]" />
              <div className="w-2 h-7 bg-[#66BB6A] border border-[#4E342E]" />
              <div className="w-3.5 h-2 bg-[#81C784] border border-[#4E342E]" />
            </div>
            <div className="w-2 h-5 bg-[#66BB6A] border border-[#4E342E]" />
          </div>
        )}

        {stage.num === 2 && (
          <div className="flex items-center">
            <div className="w-3 h-2 bg-[#81C784] border border-[#4E342E]" />
            <div className="w-1.5 h-4 bg-[#66BB6A] border border-[#4E342E]" />
            <div className="w-3 h-2 bg-[#81C784] border border-[#4E342E]" />
          </div>
        )}

        {stage.num === 1 && (
          <div className="w-3 h-2 bg-[#BCAAA4] border border-[#4E342E] mb-0.5" />
        )}
      </div>

      {/* Tierra y maceta pastel */}
      <div className="w-14 h-2.5 bg-[#8D6E63] border border-[#4E342E]" />
      <div className="w-18 h-2.5 bg-[#FFD6E7] border border-[#880E4F] px-2" />
      <div className="w-14 h-7 bg-[#F8BBD0] border border-t-0 border-[#880E4F] flex items-center justify-center">
        <Sprout className="w-4 h-4 text-[#880E4F]" />
      </div>
    </div>
  );
}