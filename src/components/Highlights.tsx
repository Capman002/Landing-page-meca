import { motion } from "framer-motion";
import { Star, FlaskConical, Award, FileCheck, Cpu } from "lucide-react";

// --- Technical Components ---

const TechBorder = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`relative group ${className}`}>
    {/* Corner Brackets */}
    <div className="absolute top-0 left-0 w-2 h-2 border-l-2 border-t-2 border-zinc-700 transition-colors group-hover:border-primary" />
    <div className="absolute top-0 right-0 w-2 h-2 border-r-2 border-t-2 border-zinc-700 transition-colors group-hover:border-primary" />
    <div className="absolute bottom-0 left-0 w-2 h-2 border-l-2 border-b-2 border-zinc-700 transition-colors group-hover:border-primary" />
    <div className="absolute bottom-0 right-0 w-2 h-2 border-r-2 border-b-2 border-zinc-700 transition-colors group-hover:border-primary" />

    {/* Content */}
    <div className="bg-zinc-900/40 backdrop-blur-sm border border-zinc-800/50 p-6 h-full transition-all duration-300 group-hover:bg-zinc-900/60 group-hover:border-zinc-700">
      {children}
    </div>
  </div>
);

const StatModule = ({
  icon: Icon,
  label,
  value,
  detail,
}: {
  icon: any;
  label: string;
  value: string;
  detail: string;
}) => (
  <TechBorder className="h-full">
    <div className="flex flex-col h-full">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-zinc-900 border border-zinc-800 rounded-sm">
          <Icon className="w-5 h-5 text-zinc-400 group-hover:text-primary transition-colors" />
        </div>
      </div>

      <div className="mt-auto">
        <h3 className="text-2xl font-bold text-white mb-1 font-mono tracking-tight">
          {value}
        </h3>
        <p className="text-xs font-mono text-primary mb-3 uppercase tracking-wide">
          {label}
        </p>
        <p className="text-sm text-zinc-400 leading-relaxed border-t border-zinc-800 pt-3">
          {detail}
        </p>
      </div>
    </div>
  </TechBorder>
);

export const Highlights = () => {
  return (
    <section className="relative bg-black py-24 border-t border-zinc-900 overflow-hidden">
      {/* Background Technical Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Header Section as System Status */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-2 h-2 bg-primary animate-pulse" />
              <span className="font-mono text-xs text-primary tracking-[0.2em] uppercase">
                INSTITUIÇÃO FEDERAL
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter"
            >
              EXCELÊNCIA <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-600">
                RECONHECIDA
              </span>
            </motion.h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            {/* Rating Module */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block bg-zinc-900/80 border border-zinc-800 p-6 backdrop-blur-md relative"
            >
              <div className="absolute top-0 right-0 w-3 h-3 border-r border-t border-primary" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-l border-b border-primary" />

              <span className="font-mono text-xs text-zinc-500 block mb-2 text-left">
                CONCEITO MEC
              </span>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-5xl font-mono font-bold text-white">
                  5.0
                </span>
                <div className="flex flex-col gap-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-primary fill-primary"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">
                    NOTA MÁXIMA
                  </span>
                </div>
              </div>
              <p className="text-xs text-zinc-400 text-left max-w-[200px]">
                Curso com avaliação máxima no Ministério da Educação.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Grid Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <StatModule
              icon={FlaskConical}
              value="CNPq"
              label="Projetos de Pesquisa"
              detail="Laboratórios INOVA, LAS e LUS com financiamento federal ativo para desenvolvimento tecnológico."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <StatModule
              icon={FileCheck}
              value="19+"
              label="Patentes Registradas"
              detail="Propriedade intelectual desenvolvida internamente por alunos e professores do curso."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <StatModule
              icon={Award}
              value="PH.D"
              label="Corpo Docente"
              detail="100% de professores Mestres e Doutores com atuação direta na indústria e academia."
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <StatModule
              icon={Cpu}
              value="100%"
              label="Gratuito"
              detail="Ensino público e de qualidade. Sem mensalidades, apenas taxa de inscrição para o processo seletivo."
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
