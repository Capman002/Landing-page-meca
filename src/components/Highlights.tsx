import { motion } from "framer-motion";
import { Star, FlaskConical, Award, FileCheck } from "lucide-react";
import { colors } from "../styles/colors";

export const Highlights = () => {
  return (
    <section className="bg-black py-16 md:py-24 px-4 md:px-6 border-t border-zinc-900">
      <div className="max-w-5xl mx-auto">
        {/* 5 Estrelas MEC - Destaque Principal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          {/* Stars */}
          <div className="flex justify-center gap-2 mb-6">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring" }}
              >
                <Star
                  className="w-8 h-8 md:w-12 md:h-12"
                  style={{
                    color: colors.primary.light,
                    fill: colors.primary.light,
                  }}
                />
              </motion.div>
            ))}
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
            Nota Máxima no MEC
          </h2>

          <p className="text-zinc-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            O curso de Engenharia Mecatrônica do IFC Rio do Sul possui avaliação{" "}
            <span className="text-white font-semibold">5 estrelas</span> do
            Ministério da Educação, reconhecendo a excelência do ensino, corpo
            docente qualificado e infraestrutura de ponta.
          </p>
        </motion.div>

        {/* Diferenciais */}
        <div className="mb-10">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-6 text-center">
            Por que escolher Mecatrônica no IFC?
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1 - Projetos CNPq */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-zinc-900/50 border border-zinc-800 p-5 rounded-lg hover:border-zinc-700 transition-colors"
          >
            <FlaskConical
              className="w-6 h-6 mb-3"
              style={{ color: colors.primary.light }}
            />
            <h4 className="text-base font-bold text-white mb-2">
              Projetos CNPq
            </h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Laboratórios INOVA, LAS e LUS com financiamento federal para
              pesquisa aplicada.
            </p>
          </motion.div>

          {/* Card 2 - Patentes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-900/50 border border-zinc-800 p-5 rounded-lg hover:border-zinc-700 transition-colors"
          >
            <FileCheck
              className="w-6 h-6 mb-3"
              style={{ color: colors.primary.light }}
            />
            <h4 className="text-base font-bold text-white mb-2">19 Patentes</h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Projetos registrados desenvolvidos por professores e alunos do
              curso.
            </p>
          </motion.div>

          {/* Card 3 - Corpo Docente */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-zinc-900/50 border border-zinc-800 p-5 rounded-lg hover:border-zinc-700 transition-colors"
          >
            <Award
              className="w-6 h-6 mb-3"
              style={{ color: colors.primary.light }}
            />
            <h4 className="text-base font-bold text-white mb-2">
              Doutores e Mestres
            </h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Professores com formação em UFSC e experiência em indústria e
              pesquisa.
            </p>
          </motion.div>

          {/* Card 4 - 100% Gratuito */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="border p-5 rounded-lg"
            style={{
              backgroundColor: `${colors.primary.DEFAULT}15`,
              borderColor: `${colors.primary.DEFAULT}40`,
            }}
          >
            <div
              className="text-2xl font-bold mb-2"
              style={{ color: colors.primary.light }}
            >
              100%
            </div>
            <h4 className="text-base font-bold text-white mb-2">Gratuito</h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Instituição Federal Pública. Sem mensalidades ou taxas.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
