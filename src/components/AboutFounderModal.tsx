import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { INSTITUTIONAL_IDENTITY } from '../data/studioData';

interface AboutFounderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutFounderModal({ isOpen, onClose }: AboutFounderModalProps) {
  const [iconError, setIconError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { history, mission, vision, values, objectives, positioning } =
    INSTITUTIONAL_IDENTITY;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-founder-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06013B]/75 p-4 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[740px] max-h-[90vh] overflow-y-auto rounded-2xl border border-[#D8DBF8] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cobalt Top Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#1203BE] px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" />
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-[#0A026E] p-1">
              {!iconError ? (
                <img
                  src="/assets/aistudio/ei_1779009186884-removebg-preview_78d28d31.png"
                  alt="Emblema Klyvo"
                  referrerPolicy="no-referrer"
                  onError={() => setIconError(true)}
                  className="h-full w-full object-contain scale-[1.45] translate-x-[2%] -translate-y-[2%]"
                />
              ) : (
                <span className="font-display text-xs font-bold text-white">K</span>
              )}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela Sobre o Fundador"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Founder Information */}
        <div className="px-6 py-7 sm:px-8 sm:py-8">
          <h2
            id="about-founder-title"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A026E]"
          >
            Sobre o Fundador
          </h2>

          <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#4B4888]">
            <p>
              Arshell Machava é o fundador e responsável pela visão estratégica da Klyvo. Com uma
              mentalidade orientada para a inovação, excelência e crescimento sustentável, dedica-se
              à construção de soluções que respondam às necessidades do mercado e contribuam para
              a evolução do ecossistema empresarial.
            </p>
            <p>
              A sua liderança assenta no compromisso com a qualidade, na confiança e na procura
              constante de novas oportunidades de desenvolvimento.
            </p>
            <p>
              Através da Klyvo, procura estabelecer uma marca sólida, credível e preparada para
              acompanhar os desafios de um mercado em constante transformação.
            </p>
          </div>

          <div className="mt-7 pt-5 border-t border-[#D8DBF8] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="font-display text-lg font-bold text-[#1203BE]">
                Arshell Machava
              </div>
              <div className="mt-0.5 text-sm font-medium text-[#0A026E]">
                Founder &amp; CEO — Klyvo
              </div>
            </div>

            <span className="font-mono text-xs text-[#4B4888]">
              Knowledge · Logic · Yield · Visual · Open
            </span>
          </div>

          {/* Klyvo — Identidade Institucional directly below Sobre o Fundador */}
          <div className="mt-8 pt-8 border-t border-[#D8DBF8]">
            <p className="text-xs font-mono text-[#1203BE] font-medium">
              Klyvo — Identidade Institucional
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="font-display font-bold text-[#0A026E]">
                  {history.number}. {history.title}
                </h3>
                <p className="mt-1.5 text-[#4B4888] leading-relaxed">{history.text}</p>
              </div>

              <div>
                <h3 className="font-display font-bold text-[#0A026E]">
                  {mission.number}. {mission.title}
                </h3>
                <p className="mt-1.5 text-[#4B4888] leading-relaxed">{mission.text}</p>
              </div>

              <div>
                <h3 className="font-display font-bold text-[#0A026E]">
                  {vision.number}. {vision.title}
                </h3>
                <p className="mt-1.5 text-[#4B4888] leading-relaxed">{vision.text}</p>
              </div>

              <div>
                <h3 className="font-display font-bold text-[#0A026E]">
                  {values.number}. {values.title}
                </h3>
                <p className="mt-1.5 text-[#4B4888] leading-relaxed">
                  {values.items.join(' · ')}
                </p>
              </div>

              <div>
                <h3 className="font-display font-bold text-[#0A026E]">
                  {objectives.number}. {objectives.title}
                </h3>
                <ul className="mt-1.5 space-y-1 text-[#4B4888]">
                  {objectives.items.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display font-bold text-[#0A026E]">
                  {positioning.number}. {positioning.title}
                </h3>
                <p className="mt-1.5 text-[#4B4888] leading-relaxed">{positioning.text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
