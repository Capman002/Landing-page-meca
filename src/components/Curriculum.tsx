import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  ChevronRight,
  Clock,
  GraduationCap,
  Layers,
} from "lucide-react";
import { colors } from "../styles/colors";

interface Disciplina {
  codigo: string;
  nome: string;
  ch: number;
}

interface Semestre {
  nivel: number;
  disciplinas: Disciplina[];
  chTotal: number;
}

const gradeCurricular: Semestre[] = [
  {
    nivel: 1,
    chTotal: 345,
    disciplinas: [
      { codigo: "EMB0501", nome: "Introdução ao Cálculo", ch: 60 },
      { codigo: "EMB0502", nome: "Desenho Técnico", ch: 45 },
      { codigo: "EMB0503", nome: "Geometria Analítica", ch: 60 },
      { codigo: "EMB0504", nome: "Metodologia Científica", ch: 30 },
      { codigo: "EMB0505", nome: "Fundamentos de Química", ch: 60 },
      {
        codigo: "EMB0506",
        nome: "Introdução à Engenharia Mecatrônica",
        ch: 30,
      },
      { codigo: "EMB0507", nome: "Projeto Integrado I", ch: 60 },
    ],
  },
  {
    nivel: 2,
    chTotal: 375,
    disciplinas: [
      { codigo: "EMB0508", nome: "Cálculo I", ch: 60 },
      { codigo: "EMB0509", nome: "Física: Mecânica", ch: 75 },
      { codigo: "EMB0510", nome: "Álgebra Linear", ch: 60 },
      { codigo: "EMB0511", nome: "Algoritmos", ch: 90 },
      { codigo: "EMB0512", nome: "Lógica de Programação Aplicada", ch: 30 },
      { codigo: "EMB0513", nome: "Engenharia e Sustentabilidade", ch: 30 },
      { codigo: "EMB0514", nome: "Tecnologia e Sociedade", ch: 30 },
    ],
  },
  {
    nivel: 3,
    chTotal: 375,
    disciplinas: [
      { codigo: "EMB0515", nome: "Cálculo II", ch: 60 },
      { codigo: "EMB0516", nome: "Física: Termodinâmica e Ondas", ch: 75 },
      { codigo: "EMB0517", nome: "Ciência dos Materiais", ch: 45 },
      { codigo: "EMB0518", nome: "Estatística e Probabilidade", ch: 60 },
      { codigo: "EMB0519", nome: "Metrologia e Instrumentação", ch: 75 },
      { codigo: "EMB0520", nome: "Programação I", ch: 30 },
      { codigo: "EMB0521", nome: "Fundamentos Mecânicos", ch: 30 },
    ],
  },
  {
    nivel: 4,
    chTotal: 360,
    disciplinas: [
      { codigo: "EMB0522", nome: "Cálculo III", ch: 60 },
      { codigo: "EMB0523", nome: "Física: Eletricidade", ch: 75 },
      { codigo: "EMB0524", nome: "Ergonomia e Segurança", ch: 30 },
      { codigo: "EMB0525", nome: "Instalações Elétricas", ch: 75 },
      { codigo: "EMB0526", nome: "Processos de Fabricação I", ch: 75 },
      { codigo: "EMB0527", nome: "Programação II", ch: 45 },
    ],
  },
  {
    nivel: 5,
    chTotal: 375,
    disciplinas: [
      { codigo: "EMB0528", nome: "Análise de Circuitos Elétricos", ch: 75 },
      { codigo: "EMB0529", nome: "CAD Mecânico", ch: 75 },
      { codigo: "EMB0530", nome: "Elementos de Máquina", ch: 75 },
      { codigo: "EMB0531", nome: "Processos de Fabricação II", ch: 75 },
      { codigo: "EMB0532", nome: "Projeto Integrado II", ch: 75 },
    ],
  },
  {
    nivel: 6,
    chTotal: 375,
    disciplinas: [
      { codigo: "EMB0533", nome: "Eletrônica Digital I", ch: 75 },
      { codigo: "EMB0534", nome: "Eletrônica Analógica", ch: 105 },
      { codigo: "EMB0535", nome: "Projeto de Mecanismos", ch: 75 },
      { codigo: "EMB0536", nome: "Desenvolvimento de Produtos", ch: 45 },
      { codigo: "EMB0537", nome: "Projeto Integrado III", ch: 75 },
    ],
  },
  {
    nivel: 7,
    chTotal: 375,
    disciplinas: [
      { codigo: "EMB0538", nome: "Eletrônica Digital II", ch: 75 },
      { codigo: "EMB0539", nome: "Máquinas Eletromecânicas", ch: 75 },
      { codigo: "EMB0540", nome: "Informática Industrial I", ch: 75 },
      { codigo: "EMB0541", nome: "Controle de Processos", ch: 75 },
      { codigo: "EMB0542", nome: "Projeto Integrado IV", ch: 75 },
    ],
  },
  {
    nivel: 8,
    chTotal: 375,
    disciplinas: [
      { codigo: "EMB0543", nome: "Sistemas Hidráulicos e Pneumáticos", ch: 75 },
      { codigo: "EMB0544", nome: "Sistemas Embarcados", ch: 75 },
      { codigo: "EMB0545", nome: "Gestão e Inovação", ch: 75 },
      { codigo: "EMB0546", nome: "Informática Industrial II", ch: 75 },
      { codigo: "EMB0547", nome: "Projeto Integrado V", ch: 75 },
    ],
  },
  {
    nivel: 9,
    chTotal: 510,
    disciplinas: [
      { codigo: "EMB0548", nome: "CNC - Comando Numérico", ch: 75 },
      { codigo: "EMB0549", nome: "Robótica Industrial", ch: 75 },
      { codigo: "EMB0551", nome: "TCC I", ch: 30 },
      { codigo: "EMB0552", nome: "Gestão da Manutenção", ch: 75 },
      { codigo: "EMB0553", nome: "Projeto Integrado VI", ch: 75 },
      { codigo: "EMB0579", nome: "Estágio Supervisionado", ch: 180 },
    ],
  },
  {
    nivel: 10,
    chTotal: 115,
    disciplinas: [
      { codigo: "EMB0554", nome: "TCC II - Trabalho de Conclusão", ch: 115 },
    ],
  },
];

const disciplinasOptativas = [
  "Inteligência Artificial",
  "Engenharia de Software",
  "Sistemas de Visão",
  "Manufatura Aditiva",
  "Robótica Avançada",
  "Banco de Dados",
  "Sistemas Distribuídos",
  "Automação de Soldagem",
  "CAD/CAE/CAM Integrado",
];

export const Curriculum = () => {
  const [selectedSemestre, setSelectedSemestre] = useState<number | null>(null);

  const getAnoLabel = (nivel: number) => {
    if (nivel <= 2) return "1º ANO";
    if (nivel <= 4) return "2º ANO";
    if (nivel <= 6) return "3º ANO";
    if (nivel <= 8) return "4º ANO";
    return "5º ANO";
  };

  const getAreaColor = (nome: string) => {
    const lower = nome.toLowerCase();
    if (
      lower.includes("cálculo") ||
      lower.includes("álgebra") ||
      lower.includes("geometria") ||
      lower.includes("estatística")
    )
      return "oklch(70% 0.15 280)"; // Roxo - Matemática
    if (
      lower.includes("física") ||
      lower.includes("química") ||
      lower.includes("materiais")
    )
      return "oklch(70% 0.15 200)"; // Azul - Ciências
    if (
      lower.includes("programação") ||
      lower.includes("algoritmo") ||
      lower.includes("software") ||
      lower.includes("informática") ||
      lower.includes("embarcados")
    )
      return "oklch(70% 0.15 140)"; // Verde - Computação
    if (
      lower.includes("eletrônica") ||
      lower.includes("circuito") ||
      lower.includes("elétric")
    )
      return "oklch(70% 0.15 60)"; // Amarelo - Eletrônica
    if (
      lower.includes("mecânic") ||
      lower.includes("fabricação") ||
      lower.includes("cad") ||
      lower.includes("cnc") ||
      lower.includes("robótica") ||
      lower.includes("hidráulic") ||
      lower.includes("mecanismo")
    )
      return "oklch(70% 0.15 25)"; // Laranja - Mecânica
    if (
      lower.includes("projeto") ||
      lower.includes("tcc") ||
      lower.includes("estágio")
    )
      return colors.primary.light; // Verde IFC - Projetos
    return "oklch(60% 0.01 0)"; // Cinza - Outros
  };

  return (
    <section
      id="grade"
      className="bg-zinc-950 py-16 md:py-24 px-4 md:px-6 border-t border-zinc-900"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-4"
              style={{
                borderColor: `${colors.primary.DEFAULT}40`,
                backgroundColor: `${colors.primary.DEFAULT}10`,
              }}
            >
              <BookOpen
                className="w-4 h-4"
                style={{ color: colors.primary.light }}
              />
              <span
                className="text-xs font-mono tracking-wider"
                style={{ color: colors.primary.light }}
              >
                MATRIZ CURRICULAR
              </span>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-white tracking-tight">
              Grade Curricular
            </h2>
            <p className="text-zinc-500 mt-2 text-sm md:text-base max-w-xl">
              10 semestres de formação completa integrando mecânica, eletrônica,
              computação e automação.
            </p>
          </div>

          {/* Stats */}
          <div className="flex gap-6 md:gap-8">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">
                3.780h
              </div>
              <div className="text-xs text-zinc-500 font-mono">CARGA TOTAL</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">
                10
              </div>
              <div className="text-xs text-zinc-500 font-mono">SEMESTRES</div>
            </div>
            <div className="text-center">
              <div
                className="text-2xl md:text-3xl font-bold"
                style={{ color: colors.primary.light }}
              >
                5
              </div>
              <div className="text-xs text-zinc-500 font-mono">ANOS</div>
            </div>
          </div>
        </div>

        {/* Timeline Navigation */}
        <div className="relative mb-8">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-zinc-800 -translate-y-1/2 hidden md:block" />

          <div className="flex overflow-x-auto gap-2 md:gap-0 md:justify-between pb-4 md:pb-0 scrollbar-hidden">
            {gradeCurricular.map((sem) => (
              <motion.button
                key={sem.nivel}
                onClick={() =>
                  setSelectedSemestre(
                    selectedSemestre === sem.nivel ? null : sem.nivel
                  )
                }
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative flex-shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-full flex flex-col items-center justify-center transition-all duration-300 border-2 ${
                  selectedSemestre === sem.nivel
                    ? "bg-black"
                    : "bg-zinc-900 hover:bg-zinc-800"
                }`}
                style={{
                  borderColor:
                    selectedSemestre === sem.nivel
                      ? colors.primary.light
                      : "rgb(39, 39, 42)",
                }}
              >
                <span
                  className={`text-sm md:text-base font-bold ${
                    selectedSemestre === sem.nivel
                      ? "text-white"
                      : "text-zinc-400"
                  }`}
                  style={
                    selectedSemestre === sem.nivel
                      ? { color: colors.primary.light }
                      : {}
                  }
                >
                  {sem.nivel}º
                </span>
                <span className="text-[8px] md:text-[9px] text-zinc-600 font-mono">
                  {sem.chTotal}h
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Selected Semester Detail */}
        <AnimatePresence mode="wait">
          {selectedSemestre && (
            <motion.div
              key={selectedSemestre}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${colors.primary.DEFAULT}20` }}
                  >
                    <GraduationCap
                      className="w-6 h-6 md:w-7 md:h-7"
                      style={{ color: colors.primary.light }}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white">
                      {selectedSemestre}º Semestre
                    </h3>
                    <p className="text-zinc-500 text-sm">
                      {getAnoLabel(selectedSemestre)} •{" "}
                      {gradeCurricular[selectedSemestre - 1].chTotal}h de carga
                      horária
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-zinc-500">
                  <Layers className="w-4 h-4" />
                  <span className="text-sm">
                    {gradeCurricular[selectedSemestre - 1].disciplinas.length}{" "}
                    disciplinas
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {gradeCurricular[selectedSemestre - 1].disciplinas.map(
                  (disc, i) => (
                    <motion.div
                      key={disc.codigo}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="group flex items-center gap-3 p-3 md:p-4 bg-black/50 border border-zinc-800 rounded-lg hover:border-zinc-700 transition-colors"
                    >
                      <div
                        className="w-1 h-10 rounded-full flex-shrink-0"
                        style={{ backgroundColor: getAreaColor(disc.nome) }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                          {disc.nome}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] text-zinc-600 font-mono">
                            {disc.codigo}
                          </span>
                          <span className="text-zinc-700">•</span>
                          <span className="text-[10px] text-zinc-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {disc.ch}h
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-zinc-700 group-hover:text-zinc-500 transition-colors flex-shrink-0" />
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Overview when nothing selected */}
        {!selectedSemestre && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8 md:py-12"
          >
            <p className="text-zinc-600 text-sm md:text-base mb-6">
              Clique em um semestre acima para ver as disciplinas
            </p>

            {/* Quick overview grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 max-w-4xl mx-auto">
              {[1, 2, 3, 4, 5].map((ano) => (
                <div
                  key={ano}
                  className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4"
                >
                  <div className="text-lg font-bold text-white mb-1">
                    {ano}º Ano
                  </div>
                  <div className="text-xs text-zinc-500">
                    {gradeCurricular
                      .filter((s) => Math.ceil(s.nivel / 2) === ano)
                      .reduce((acc, s) => acc + s.chTotal, 0)}
                    h
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Optativas Section */}
        {/* Optativas Section */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-zinc-800">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white">
                Disciplinas Optativas
              </h3>
              <p className="text-zinc-500 text-sm">
                120h mínimas • Personalize sua formação
              </p>
            </div>
            <div className="text-zinc-600 text-sm font-mono">
              +25 OPÇÕES DISPONÍVEIS
            </div>
          </div>

          {/* Desktop View: Infinite Technical Marquee */}
          <div className="hidden md:flex relative overflow-hidden mask-linear-fade py-2">
            {/* Gradient Masks */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-zinc-950 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-zinc-950 to-transparent z-10" />

            <motion.div
              className="flex gap-3 w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                ease: "linear",
                duration: 40,
              }}
              style={{ x: 0 }}
            >
              {[
                ...disciplinasOptativas,
                ...disciplinasOptativas,
                ...disciplinasOptativas,
                ...disciplinasOptativas,
              ].map((disc, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-2.5 bg-zinc-900/50 border border-zinc-800 rounded text-sm text-zinc-400 whitespace-nowrap hover:border-primary/50 hover:bg-zinc-900 hover:text-white transition-all duration-300 group"
                >
                  <span className="text-[10px] font-mono text-zinc-700 group-hover:text-primary/70 transition-colors">
                    OPT-{String((i % 9) + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium">{disc}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Mobile View: Wrapped Grid (Preserved Layout, Updated Style) */}
          <div className="flex md:hidden flex-wrap gap-2">
            {disciplinasOptativas.map((disc, i) => (
              <span
                key={i}
                className="px-3 py-2 bg-zinc-900 border border-zinc-800 rounded text-xs text-zinc-400"
              >
                {disc}
              </span>
            ))}
            <span className="px-3 py-2 text-xs text-zinc-600 font-mono flex items-center">
              + 16 OUTRAS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
