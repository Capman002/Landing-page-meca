import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { colors } from "../styles/colors";

export const FinalCTA = () => {
  return (
    <section className="relative bg-zinc-950 py-24 md:py-32 px-4 md:px-6 border-t border-zinc-900 overflow-hidden">
      {/* Background Tech */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(${colors.primary.DEFAULT} 1px, transparent 1px), linear-gradient(90deg, ${colors.primary.DEFAULT} 1px, transparent 1px)`,
          backgroundSize: "100px 100px",
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="inline-block mb-6">
            <span className="py-1 px-3 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-mono tracking-widest uppercase">
              Edital 42/2026
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 tracking-tighter leading-none">
            PROTOCOLO DE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-white">
              ADMISSÃO
            </span>
          </h2>

          <p className="max-w-2xl mx-auto text-zinc-400 text-lg mb-12 leading-relaxed">
            Sua formação em Engenharia Mecatrônica começa agora. Acesse o portal
            oficial e garanta sua participação no processo seletivo.
          </p>

          <div className="flex flex-col items-center gap-6">
            <motion.a
              href="https://candidato.ifc.edu.br/"
              target="_blank"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center justify-center gap-4 bg-primary text-black font-bold text-lg px-12 py-6 rounded-xl overflow-hidden transition-all hover:bg-primary-light hover:shadow-[0_0_40px_-10px_var(--color-primary)]"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10 flex items-center gap-3">
                INICIAR INSCRIÇÃO
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.a>

            <div className="flex items-center gap-2 text-[10px] text-zinc-600 font-mono bg-zinc-900/80 px-4 py-2 rounded-full border border-zinc-800">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              REDIRECIONAMENTO SEGURO AO PORTAL GOV.BR
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
