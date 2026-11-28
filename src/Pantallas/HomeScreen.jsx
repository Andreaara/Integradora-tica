import React from 'react';
import { Play } from 'lucide-react';
import PixelPlantPot from '../Componente/PixelPlantPot';

export default function HomeScreen({
  unitsMeta,
  selectedScope,
  onSelectScope,
  onStartSession
}) {
  return (
    <main className="relative z-10 max-w-4xl w-full mx-auto px-4 py-8 flex-1 flex flex-col justify-center">
      <div className="michi-card rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-6">
          <div className="text-center sm:text-left">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFEBF3] border border-[#F8BBD0] text-xs font-semibold text-[#880E4F] mb-2">
              Ética y Legislación en TI • Clave E-ELTI-3
            </span>
            <h1 className="michi-serif text-3xl sm:text-4xl font-bold text-[#4A2538] mb-2">
              Michi-Jardín Ético
            </h1>
            <p className="text-sm text-[#6D4C41] max-w-xl">
              Responde preguntas de opción múltiple a tu ritmo y cuida tu planta en su maceta
              pastel para verla crecer desde semilla hasta florecer.
            </p>
          </div>
          <PixelPlantPot growth={45} happy />
        </div>

        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#880E4F] mb-3">
            Elige qué estudiar (10 preguntas por unidad • 40 en total)
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            <button
              type="button"
              onClick={() => onSelectScope('all')}
              className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                selectedScope === 'all'
                  ? 'bg-[#FFD6E7] border-[#880E4F] text-[#880E4F]'
                  : 'bg-[#FFF9FB] border-[#F8BBD0] text-[#4A2538] hover:bg-[#FFEBF3]'
              }`}
            >
              <div className="text-xs font-bold">Todas (40)</div>
              <div className="text-[11px] opacity-80">Unidades I a IV</div>
            </button>

            {unitsMeta.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => onSelectScope(u.id)}
                className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  selectedScope === u.id
                    ? 'bg-[#FFD6E7] border-[#880E4F] text-[#880E4F]'
                    : 'bg-[#FFF9FB] border-[#F8BBD0] text-[#4A2538] hover:bg-[#FFEBF3]'
                }`}
              >
                <div className="text-xs font-bold">{u.shortTitle} (10)</div>
                <div className="text-[11px] line-clamp-2 opacity-80">{u.title}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center sm:justify-end">
          <button
            type="button"
            onClick={() => onStartSession(selectedScope)}
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[#F8BBD0] hover:bg-[#F48FB1] border-2 border-[#880E4F] text-[#880E4F] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Comenzar a Cultivar</span>
          </button>
        </div>
      </div>
    </main>
  );
}