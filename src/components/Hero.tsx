import { motion } from "framer-motion";
import { Crosshair, ArrowRight } from "lucide-react";
import { TechnicalGrid } from "./TechnicalGrid";
import { colors } from "../styles/colors";
import ShinyText from "./ShinyText";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 md:pt-24 pb-12 md:pb-0 px-5 md:px-6 bg-black text-white">
      <TechnicalGrid />

      <div className="max-w-7xl w-full grid lg:grid-cols-12 gap-12 md:gap-12 relative z-10 items-center">
        {/* Left Content */}
        <div className="lg:col-span-8 flex flex-col gap-7 md:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 font-mono text-[10px] md:text-xs tracking-widest"
            style={{ color: colors.primary.light }}
          >
            <Crosshair className="w-3 h-3 md:w-4 md:h-4" />
            <span>CAMPUS RIO DO SUL // TURMA 2026</span>
          </motion.div>

          <h1 className="text-[2.75rem] sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] md:leading-[0.95]">
            <motion.span
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="block"
            >
              <ShinyText
                text="ENGENHARIA"
                speed={4}
                variant="subtle"
                className="inline-block"
              />
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="block"
            >
              <ShinyText
                text="MECATRÔNICA"
                speed={4}
                className="inline-block"
              />
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-zinc-400 text-sm md:text-lg lg:text-xl max-w-2xl leading-relaxed pl-4 md:pl-6"
            style={{ borderLeft: `2px solid ${colors.primary.muted}` }}
          >
            A convergência definitiva entre hardware e software.{" "}
            <span className="hidden sm:inline">
              <br />
            </span>
            Formação presencial, pública e gratuita focada na Indústria 4.0.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-4 md:mt-2"
          >
            <a
              href="https://candidato.ifc.edu.br/"
              target="_blank"
              className="text-white px-6 md:px-8 py-3.5 md:py-4 font-bold tracking-wide transition-all flex items-center justify-center gap-3 group relative overflow-hidden text-sm md:text-base"
              style={{ backgroundColor: colors.primary.DEFAULT }}
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10">INICIAR CADASTRO</span>
              <ArrowRight className="relative z-10 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#detalhes"
              className="px-6 md:px-8 py-3.5 md:py-4 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors font-mono text-xs md:text-sm flex items-center justify-center"
            >
              [ VER_DETALHES ]
            </a>
          </motion.div>
        </div>

        {/* Right Graphic - Abstract Machine (Hidden on mobile) */}
        <div className="lg:col-span-4 relative h-[300px] md:h-[400px] hidden lg:block">
          <div className="absolute inset-0 border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex justify-between items-start p-4 md:p-5">
              <div className="text-left">
                <div className="text-[10px] md:text-xs font-mono text-zinc-500">
                  CAMPUS
                </div>
                <div
                  className="font-mono text-xs md:text-sm font-bold"
                  style={{ color: colors.primary.light }}
                >
                  RIO DO SUL
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] md:text-xs font-mono text-zinc-500">
                  STATUS
                </div>
                <div
                  className="font-mono text-xs md:text-sm"
                  style={{ color: colors.primary.light }}
                >
                  ONLINE
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="flex-1 relative mx-4 mb-3 overflow-hidden rounded-sm">
              <img
                src="/predio-if.avif"
                alt="Prédio IFC Rio do Sul"
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* Stats */}
            <div className="p-4 md:p-5 border-t border-zinc-800">
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div>
                  <div className="text-[10px] md:text-xs text-zinc-500 font-mono mb-1">
                    DURAÇÃO
                  </div>
                  <div className="text-base md:text-lg font-bold text-white">
                    5 ANOS
                  </div>
                </div>
                <div>
                  <div className="text-[10px] md:text-xs text-zinc-500 font-mono mb-1">
                    TIPO
                  </div>
                  <div className="text-base md:text-lg font-bold text-white">
                    BACHARELADO
                  </div>
                </div>
                <div>
                  <div className="text-[10px] md:text-xs text-zinc-500 font-mono mb-1">
                    TURNO
                  </div>
                  <div className="text-base md:text-lg font-bold text-white">
                    INTEGRAL
                  </div>
                </div>
                <div>
                  <div className="text-[10px] md:text-xs text-zinc-500 font-mono mb-1">
                    INVESTIMENTO
                  </div>
                  <div
                    className="text-base md:text-lg font-bold"
                    style={{ color: colors.primary.light }}
                  >
                    R$ 0,00
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements behind card */}
          <div className="absolute -z-10 -right-4 -bottom-4 w-full h-full border border-zinc-800 border-dashed opacity-50" />
        </div>

        {/* Mobile Stats Card */}
        <div className="lg:hidden grid grid-cols-4 gap-2 bg-zinc-900/50 border border-zinc-800 p-4 rounded-lg">
          <div className="text-center">
            <div className="text-[9px] text-zinc-500 font-mono mb-1 uppercase">
              Duração
            </div>
            <div className="text-sm font-bold text-white">5 Anos</div>
          </div>
          <div className="text-center">
            <div className="text-[9px] text-zinc-500 font-mono mb-1 uppercase">
              Tipo
            </div>
            <div className="text-sm font-bold text-white">Bacharel</div>
          </div>
          <div className="text-center">
            <div className="text-[9px] text-zinc-500 font-mono mb-1 uppercase">
              Turno
            </div>
            <div className="text-sm font-bold text-white">Integral</div>
          </div>
          <div className="text-center">
            <div className="text-[9px] text-zinc-500 font-mono mb-1 uppercase">
              Custo
            </div>
            <div
              className="text-sm font-bold"
              style={{ color: colors.primary.light }}
            >
              Grátis
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator (Hidden on mobile) */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 text-zinc-600 hidden md:block"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-zinc-600 to-transparent mx-auto mb-2" />
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase">
          Scroll
        </span>
      </motion.div>
    </section>
  );
};
