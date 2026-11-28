import React from 'react';

/**
 * Fondo pixel art pastel relajante con nubes, sol, pasto y michis tranquilos.
 */
export default function CozyPixelScene({ blinking = false }) {
  return (
    <div
      aria-hidden="true"
      className="michi-pixel-scene pointer-events-none select-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Sol pastel */}
      <div className="absolute top-6 right-8 sm:right-16 w-12 h-12 bg-[#FFF59D] border-2 border-[#F8BBD0]" />

      {/* Nubes pastel */}
      <div className="absolute top-8 left-6 sm:left-14 flex items-end opacity-90">
        <div className="w-6 h-4 bg-[#FFF9FB] border-t-2 border-l-2 border-b-2 border-[#F8BBD0]" />
        <div className="w-11 h-7 bg-[#FFF9FB] border-t-2 border-b-2 border-[#F8BBD0] -ml-0.5" />
        <div className="w-7 h-5 bg-[#FFF9FB] border-t-2 border-r-2 border-b-2 border-[#F8BBD0] -ml-0.5" />
      </div>

      <div className="absolute top-16 right-1/3 hidden sm:flex items-end opacity-80">
        <div className="w-7 h-4 bg-[#FFF9FB] border-t-2 border-l-2 border-b-2 border-[#F8BBD0]" />
        <div className="w-12 h-7 bg-[#FFF9FB] border-t-2 border-b-2 border-[#F8BBD0] -ml-0.5" />
        <div className="w-7 h-5 bg-[#FFF9FB] border-t-2 border-r-2 border-b-2 border-[#F8BBD0] -ml-0.5" />
      </div>

      {/* Franja inferior de pasto y tierra pastel */}
      <div className="absolute bottom-0 inset-x-0 h-16 sm:h-20">
        <div className="w-full h-1/2 michi-ground-grass" />
        <div className="w-full h-1/2 michi-ground-dirt" />
      </div>

      {/* Michi tranquilo a la izquierda */}
      <div className="absolute bottom-16 sm:bottom-20 left-6 sm:left-14 flex items-end">
        <div className="w-8 h-5 bg-[#FFF9FB] border-2 border-[#6D4C41] relative flex items-center justify-around px-1">
          <span className="w-1.5 h-2 bg-[#F8BBD0] border-t-2 border-l-2 border-[#6D4C41] -top-2 left-0.5 absolute" />
          <span className="w-1.5 h-2 bg-[#F8BBD0] border-t-2 border-r-2 border-[#6D4C41] -top-2 right-0.5 absolute" />
          {blinking ? (
            <>
              <span className="w-1.5 h-0.5 bg-[#6D4C41]" />
              <span className="w-1 h-1 bg-[#F48FB1]" />
              <span className="w-1.5 h-0.5 bg-[#6D4C41]" />
            </>
          ) : (
            <>
              <span className="w-1 h-1 bg-[#6D4C41]" />
              <span className="w-1 h-1 bg-[#F48FB1]" />
              <span className="w-1 h-1 bg-[#6D4C41]" />
            </>
          )}
        </div>
        <div className="w-6 h-3.5 bg-[#FFEBF3] border-2 border-l-0 border-[#6D4C41]" />
      </div>

      {/* Michi compañero a la derecha */}
      <div className="absolute bottom-16 sm:bottom-20 right-6 sm:right-14 flex items-end">
        <div className="w-8 h-5 bg-[#E8D5F5] border-2 border-[#6D4C41] relative flex items-center justify-around px-1">
          <span className="w-1.5 h-2 bg-[#E8D5F5] border-t-2 border-l-2 border-[#6D4C41] -top-2 left-0.5 absolute" />
          <span className="w-1.5 h-2 bg-[#E8D5F5] border-t-2 border-r-2 border-[#6D4C41] -top-2 right-0.5 absolute" />
          {blinking ? (
            <>
              <span className="w-1.5 h-0.5 bg-[#6D4C41]" />
              <span className="w-1 h-1 bg-[#F48FB1]" />
              <span className="w-1.5 h-0.5 bg-[#6D4C41]" />
            </>
          ) : (
            <>
              <span className="w-1 h-1 bg-[#6D4C41]" />
              <span className="w-1 h-1 bg-[#F48FB1]" />
              <span className="w-1 h-1 bg-[#6D4C41]" />
            </>
          )}
        </div>
        <div className="w-6 h-3.5 bg-[#FFD6E7] border-2 border-l-0 border-[#6D4C41]" />
      </div>
    </div>
  );
}