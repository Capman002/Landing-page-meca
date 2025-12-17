import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";
import { colors } from "../styles/colors";

const steps = [
  {
    label: "EDITAL",
    desc: "Leitura do documento oficial",
    detail: "Publicado em 19/11/2025",
    link: "/Ingresso-2026-Cadastro-de-Reserva-Graduacao.pdf",
    linkLabel: "Baixar PDF",
    isDownload: true,
  },
  {
    label: "CADASTRO",
    desc: "Preenchimento online",
    detail: "A partir de 27/01/2026",
    link: "https://candidato.ifc.edu.br/",
    linkLabel: "Portal do Candidato",
    isDownload: false,
  },
  {
    label: "SELEÇÃO",
    desc: "Análise das vagas remanescentes",
    detail: "Conforme chamadas do edital",
    link: "https://ingresso.ifc.edu.br/cursos-superiores-de-graduacao/",
    linkLabel: "Portal de Ingresso",
    isDownload: false,
  },
  {
    label: "MATRÍCULA",
    desc: "Início da jornada acadêmica",
    detail: "Datas conforme convocação",
    link: null,
    linkLabel: null,
    isDownload: false,
  },
];

export const ProcessTimeline = () => {
  return (
    <section className="bg-black py-16 md:py-32 px-4 md:px-6 border-t border-zinc-900 relative">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6 text-center">
          Protocolo de Ingresso
        </h2>
        <p className="text-center text-zinc-500 text-sm mb-10 md:mb-16 font-mono">
          EDITAL Nº 89/2025 — CADASTRO RESERVA GRADUAÇÃO 2026
        </p>

        <div className="relative">
          {/* Connecting Line - Centered */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-zinc-800 -translate-x-1/2" />

          <div className="space-y-10 md:space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
                className="relative flex items-center"
              >
                {/* Content Left */}
                <div
                  className={`flex-1 pr-6 md:pr-10 ${
                    i % 2 === 0
                      ? "text-right"
                      : "text-right opacity-0 pointer-events-none"
                  }`}
                >
                  {i % 2 === 0 && (
                    <>
                      <h3 className="text-base md:text-xl font-bold text-white font-mono tracking-tight">
                        0{i + 1} _ {step.label}
                      </h3>
                      <p className="text-zinc-500 text-xs md:text-base mt-1">
                        {step.desc}
                      </p>
                      <p
                        className="text-[10px] md:text-xs mt-1 font-mono"
                        style={{ color: colors.primary.light }}
                      >
                        {step.detail}
                      </p>
                      {step.link && (
                        <a
                          href={step.link}
                          target={step.isDownload ? undefined : "_blank"}
                          download={step.isDownload ? true : undefined}
                          className="inline-flex items-center gap-1 mt-2 text-[10px] md:text-xs text-zinc-400 hover:text-white transition-colors"
                        >
                          {step.isDownload ? (
                            <FileText className="w-3 h-3" />
                          ) : (
                            <ExternalLink className="w-3 h-3" />
                          )}
                          {step.linkLabel}
                        </a>
                      )}
                    </>
                  )}
                </div>

                {/* Number Node - Always Centered */}
                <div
                  className="relative z-10 flex-shrink-0 w-8 h-8 md:w-10 md:h-10 bg-black rounded-full flex items-center justify-center"
                  style={{ border: `2px solid ${colors.primary.DEFAULT}` }}
                >
                  <div
                    className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full"
                    style={{ backgroundColor: colors.primary.DEFAULT }}
                  />
                </div>

                {/* Content Right */}
                <div
                  className={`flex-1 pl-6 md:pl-10 ${
                    i % 2 === 1
                      ? "text-left"
                      : "text-left opacity-0 pointer-events-none"
                  }`}
                >
                  {i % 2 === 1 && (
                    <>
                      <h3 className="text-base md:text-xl font-bold text-white font-mono tracking-tight">
                        0{i + 1} _ {step.label}
                      </h3>
                      <p className="text-zinc-500 text-xs md:text-base mt-1">
                        {step.desc}
                      </p>
                      <p
                        className="text-[10px] md:text-xs mt-1 font-mono"
                        style={{ color: colors.primary.light }}
                      >
                        {step.detail}
                      </p>
                      {step.link && (
                        <a
                          href={step.link}
                          target={step.isDownload ? undefined : "_blank"}
                          download={step.isDownload ? true : undefined}
                          className="inline-flex items-center gap-1 mt-2 text-[10px] md:text-xs text-zinc-400 hover:text-white transition-colors"
                        >
                          {step.isDownload ? (
                            <FileText className="w-3 h-3" />
                          ) : (
                            <ExternalLink className="w-3 h-3" />
                          )}
                          {step.linkLabel}
                        </a>
                      )}
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
