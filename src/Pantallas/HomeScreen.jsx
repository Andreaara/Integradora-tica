import React from 'react';
import { Play } from 'lucide-react';
import PixelPlantPot from '../Componente/PixelPlantPot';
import { Scale, ShieldCheck, BookOpen, X } from 'lucide-react';
import { useState } from 'react';

export default function PantallaInicio({
  unitsMeta,
  selectedScope,
  onSelectScope,
  onStartSession
}) {
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [activeTab, setActiveTab] = useState('legales'); // 'legales' | 'privacidad' | 'apa'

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

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveTab('legales');
              setShowLegalModal(true);
            }}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-[#FFF9FB] hover:bg-[#FFEBF3] border-2 border-[#F8BBD0] text-[#880E4F] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Scale className="w-4 h-4 shrink-0" />
            <span>Sustentos Legales, Privacidad y Referencias (APA)</span>
          </button>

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

      {/* Modal de Sustentos Legales, Aviso de Privacidad y Referencias APA */}
      {showLegalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A2538]/40 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-legal-title"
        >
          <div className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-3xl bg-[#FFF9FB] border-2 border-[#880E4F] shadow-xl overflow-hidden">
            {/* Encabezado del modal */}
            <div className="flex items-center justify-between gap-3 px-6 py-4 bg-[#FFEBF3] border-b border-[#F8BBD0]">
              <h2
                id="modal-legal-title"
                className="michi-serif text-lg sm:text-xl font-bold text-[#4A2538]"
              >
                Marco Legal, Privacidad y Bibliografía (APA 7.ª ed.)
              </h2>
              <button
                type="button"
                onClick={() => setShowLegalModal(false)}
                aria-label="Cerrar ventana"
                className="p-1.5 rounded-xl bg-[#FFF9FB] hover:bg-[#FFD6E7] border border-[#F8BBD0] text-[#880E4F] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Pestañas de navegación */}
            <div className="flex flex-wrap gap-2 px-6 pt-4 pb-2 bg-[#FFF9FB] border-b border-[#FFEBF3]">
              <button
                type="button"
                onClick={() => setActiveTab('legales')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  activeTab === 'legales'
                    ? 'bg-[#FFD6E7] border-[#880E4F] text-[#880E4F]'
                    : 'bg-[#FFEBF3]/60 border-[#F8BBD0] text-[#4A2538] hover:bg-[#FFEBF3]'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Sustentos Legales</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('privacidad')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  activeTab === 'privacidad'
                    ? 'bg-[#FFD6E7] border-[#880E4F] text-[#880E4F]'
                    : 'bg-[#FFEBF3]/60 border-[#F8BBD0] text-[#4A2538] hover:bg-[#FFEBF3]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Aviso de Privacidad</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('apa')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  activeTab === 'apa'
                    ? 'bg-[#FFD6E7] border-[#880E4F] text-[#880E4F]'
                    : 'bg-[#FFEBF3]/60 border-[#F8BBD0] text-[#4A2538] hover:bg-[#FFEBF3]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Referencias (APA)</span>
              </button>
            </div>

            {/* Contenido desplazable */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-[#4A2538] leading-relaxed">
              {activeTab === 'legales' && (
                <div className="space-y-3">
                  <p className="font-semibold text-[#880E4F]">
                    Ordenamientos jurídicos vigentes que sustentan los reactivos de la asignatura:
                  </p>
                  <ul className="space-y-2.5 list-disc pl-5">
                    <li>
                      <strong>Constitución Política de los Estados Unidos Mexicanos (Art. 6° y Art. 16):</strong>{' '}
                      Garantizan el derecho de acceso a la información, la libertad de expresión, el acceso a las TIC y la protección de los datos personales (Derechos ARCO).
                    </li>
                    <li>
                      <strong>Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP):</strong>{' '}
                      Regula el tratamiento legítimo, controlado e informado de datos personales, la obligación del Aviso de Privacidad y el ejercicio de los derechos de Acceso, Rectificación, Cancelación y Oposición.
                    </li>
                    <li>
                      <strong>Ley Federal del Derecho de Autor (LFDA, Arts. 101 al 114):</strong>{' '}
                      Protege los programas de computación en los mismos términos que las obras literarias, resguardando tanto el código fuente como el código objeto, así como los derechos morales y patrimoniales.
                    </li>
                    <li>
                      <strong>Ley Federal de Protección a la Propiedad Industrial (LFPPI):</strong>{' '}
                      Regula las patentes de invención, modelos de utilidad, diseños industriales, secretos industriales y el registro de marcas ante el IMPI.
                    </li>
                    <li>
                      <strong>Código Penal Federal (Título Noveno, Arts. 211 bis 1 al 211 bis 7):</strong>{' '}
                      Tipifica y sanciona el acceso ilícito a sistemas y equipos de informática protegidos, así como la modificación, destrucción o copia no autorizada de información.
                    </li>
                    <li>
                      <strong>Ley Federal de Protección al Consumidor (Art. 76 bis) y Norma Mexicana NMX-COE-001-SCFI-2018:</strong>{' '}
                      Establecen las disposiciones de transparencia, seguridad y protección al consumidor en operaciones de comercio electrónico.
                    </li>
                    <li>
                      <strong>Convenio sobre la Ciberdelincuencia (Convenio de Budapest, Consejo de Europa, 2001):</strong>{' '}
                      Tratado internacional de referencia para la armonización penal y la cooperación internacional en materia de delitos informáticos y evidencia electrónica.
                    </li>
                  </ul>
                </div>
              )}

              {activeTab === 'privacidad' && (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-2xl bg-[#FFEBF3] border border-[#F8BBD0]">
                    <p className="font-bold text-[#880E4F] mb-1">
                      Aviso de Privacidad Integral Simplificado — Aplicación Educativa
                    </p>
                    <p className="text-xs text-[#6D4C41]">
                      Elaborado conforme a los artículos 15 y 16 de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).
                    </p>
                  </div>

                  <p>
                    <strong>1. Finalidad del tratamiento:</strong> El videojuego educativo{' '}
                    <em>Michi-Jardín Ético</em> tiene como única finalidad apoyar el aprendizaje y la autoevaluación académica de la asignatura{' '}
                    <em>Ética y Legislación en Tecnologías de la Información (E-ELTI-3)</em>.
                  </p>
                  <p>
                    <strong>2. Datos personales recabados:</strong> Esta aplicación funciona de manera local en el navegador del usuario y{' '}
                    <strong>no solicita, recopila, almacena ni transfiere datos personales sensibles ni de identificación</strong>{' '}
                    (como nombre completo, correo electrónico, matrícula, geolocalización o datos financieros).
                  </p>
                  <p>
                    <strong>3. Transferencia de datos:</strong> No se realizan transferencias de información a terceros, servidores externos ni plataformas publicitarias. El progreso de respuestas y crecimiento de la planta existe únicamente en la memoria temporal de la sesión activa.
                  </p>
                  <p>
                    <strong>4. Derechos ARCO:</strong> Al no almacenarse registros personales identificables en bases de datos remotas, el usuario conserva en todo momento el control absoluto sobre su sesión, pudiendo reiniciar o cerrar la aplicación libremente.
                  </p>
                </div>
              )}

              {activeTab === 'apa' && (
                <div className="space-y-3">
                  <p className="font-semibold text-[#880E4F]">
                    Referencias bibliográficas y normativas verificadas (Formato APA 7.ª edición):
                  </p>
                  <div className="space-y-3 pl-4 -indent-4 text-xs sm:text-sm">
                    <p>
                      Cámara de Diputados del H. Congreso de la Unión. (1917).{' '}
                      <em>Constitución Política de los Estados Unidos Mexicanos</em>. Diario Oficial de la Federación. https://www.diputados.gob.mx/LeyesBiblio/pdf/CPEUM.pdf
                    </p>
                    <p>
                      Cámara de Diputados del H. Congreso de la Unión. (1931).{' '}
                      <em>Código Penal Federal</em>. Diario Oficial de la Federación. https://www.diputados.gob.mx/LeyesBiblio/pdf/CPF.pdf
                    </p>
                    <p>
                      Cámara de Diputados del H. Congreso de la Unión. (1996).{' '}
                      <em>Ley Federal del Derecho de Autor</em>. Diario Oficial de la Federación. https://www.diputados.gob.mx/LeyesBiblio/pdf/LFDA.pdf
                    </p>
                    <p>
                      Cámara de Diputados del H. Congreso de la Unión. (2010).{' '}
                      <em>Ley Federal de Protección de Datos Personales en Posesión de los Particulares</em>. Diario Oficial de la Federación. https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf
                    </p>
                    <p>
                      Cámara de Diputados del H. Congreso de la Unión. (2020).{' '}
                      <em>Ley Federal de Protección a la Propiedad Industrial</em>. Diario Oficial de la Federación. https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPPI.pdf
                    </p>
                    <p>
                      Consejo de Europa. (2001).{' '}
                      <em>Convenio sobre la Ciberdelincuencia (ETS No. 185)</em>. Serie de Tratados Europeos. https://rm.coe.int/1680081561
                    </p>
                    <p>
                      Davara Rodríguez, M. Á. (Coord.), Davara Fernández de Marcos, E., &amp; Davara Fernández de Marcos, L. (2020).{' '}
                      <em>Manual de derecho informático</em>. Thomson Reuters Aranzadi.
                    </p>
                    <p>
                      Dirección General de Universidades Tecnológicas y Politécnicas. (2024).{' '}
                      <em>Programa de asignatura: Ética y legislación en tecnologías de la información (Clave: E-ELTI-3)</em>. Secretaría de Educación Pública.
                    </p>
                    <p>
                      López Sánchez, R., &amp; Leal Espinoza, J. L. (2018).{' '}
                      <em>El derecho a la información y datos personales en México: Una visión comparada con el sistema interamericano y europeo de derechos humanos</em>. Editorial Dykinson.
                    </p>
                    <p>
                      Menéndez Mato, J. C., &amp; Gayo Santa Cecilia, M. E. (2014).{' '}
                      <em>Derecho e informática: Ética y legislación</em>. Bosch Editor.
                    </p>
                    <p>
                      Parlamento Europeo y Consejo de la Unión Europea. (2024).{' '}
                      <em>Reglamento (UE) 2024/1689 por el que se establecen normas armonizadas en materia de inteligencia artificial (Reglamento de Inteligencia Artificial)</em>. Diario Oficial de la Unión Europea. https://eur-lex.europa.eu/eli/reg/2024/1689/oj
                    </p>
                    <p>
                      Rodríguez Ayuso, J. F., &amp; Montero Pascual, J. J. (2023).{' '}
                      <em>La nueva regulación de los datos</em>. Aranzadi.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Pie del modal */}
            <div className="px-6 py-3.5 bg-[#FFEBF3] border-t border-[#F8BBD0] flex justify-end">
              <button
                type="button"
                onClick={() => setShowLegalModal(false)}
                className="px-5 py-2 rounded-xl bg-[#F8BBD0] hover:bg-[#F48FB1] border border-[#880E4F] text-[#880E4F] text-xs font-bold cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}