import { motion } from "framer-motion";
import { Zap, MapPin, ArrowRight } from "lucide-react";
import { colors } from "../styles/colors";

export const BentoGrid = () => {
  return (
    <section
      id="detalhes"
      className="bg-black py-16 md:py-32 px-4 md:px-6 border-t border-zinc-900"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-16 gap-4 md:gap-6">
          <div>
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-2 tracking-tight">
              Arquitetura do Curso
            </h2>
            <p className="text-zinc-500 font-mono text-xs md:text-sm">
              MODULES_LOADED: MECÂNICA / ELÉTRICA / COMPUTAÇÃO
            </p>
          </div>
          <div className="h-px flex-1 bg-zinc-900 mx-8 hidden md:block" />
        </div>

        {/* Mobile: Stack layout / Desktop: Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 md:auto-rows-[250px]">
          {/* Card 1: Large Feature */}
          <motion.div
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 row-span-1 bg-zinc-900/50 border border-zinc-800 p-5 md:p-8 flex flex-col justify-between group overflow-hidden relative min-h-[180px] md:min-h-0"
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                backgroundImage: `linear-gradient(to bottom right, ${colors.primary.DEFAULT} / 0.1, transparent)`,
              }}
            />
            <div className="relative z-10">
              <Zap className="w-8 h-8 md:w-10 md:h-10 text-white mb-3 md:mb-4" />
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                Engenharia Híbrida
              </h3>
              <p className="text-zinc-400 text-sm md:text-base max-w-md">
                Não escolha entre hardware e software. Domine ambos. A
                mecatrônica é a chave para robótica, automação industrial e
                sistemas inteligentes.
              </p>
            </div>
            <div className="absolute bottom-3 md:bottom-4 right-3 md:right-4 text-zinc-700 font-mono text-[10px] md:text-xs">
              01 // CORE
            </div>
          </motion.div>

          {/* Card 2: Stat */}
          <motion.div
            whileHover={{ scale: 0.98 }}
            className="bg-zinc-900/50 border border-zinc-800 p-5 md:p-8 flex flex-col justify-center items-center text-center group relative overflow-hidden min-h-[150px] md:min-h-0"
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                backgroundImage: `radial-gradient(circle at center, ${colors.primary.DEFAULT} / 0.2, transparent)`,
              }}
            />
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tighter">
              100%
            </div>
            <div
              className="font-mono text-xs md:text-sm tracking-widest uppercase"
              style={{ color: colors.primary.light }}
            >
              Gratuito
            </div>
            <div className="text-zinc-500 text-[10px] md:text-xs mt-3 md:mt-4 max-w-[200px]">
              Sem mensalidades. Instituição Federal Pública.
            </div>
          </motion.div>

          {/* Card 3: Location */}
          <motion.div
            whileHover={{ scale: 0.98 }}
            className="bg-zinc-900/50 border border-zinc-800 p-5 md:p-8 flex flex-col justify-between group min-h-[150px] md:min-h-0"
          >
            <MapPin className="w-6 h-6 md:w-8 md:h-8 text-zinc-500 group-hover:text-white transition-colors" />
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white">
                Campus Rio do Sul
              </h3>
              <p className="text-zinc-500 text-xs md:text-sm mt-2">
                Estrutura de laboratórios de ponta na Serra Catarinense.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Action */}
          <motion.div
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 p-5 md:p-8 flex items-center justify-between group cursor-pointer relative overflow-hidden min-h-[100px] md:min-h-0"
            style={{
              backgroundColor: colors.primary.DEFAULT,
              border: `1px solid ${colors.primary.light}`,
            }}
            onClick={() =>
              window.open("https://candidato.ifc.edu.br/", "_blank")
            }
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
            <div className="relative z-10">
              <h3 className="text-xl md:text-2xl font-bold text-white">
                Garanta sua Vaga
              </h3>
              <p
                className="text-xs md:text-sm mt-1"
                style={{ color: colors.accent.subtle }}
              >
                Processo de seleção simplificado via cadastro.
              </p>
            </div>
            <div className="bg-white/10 p-3 md:p-4 rounded-full group-hover:scale-110 transition-transform relative z-10">
              <ArrowRight className="text-white w-5 h-5 md:w-6 md:h-6" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
