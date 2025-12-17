import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { colors } from "../styles/colors";

interface FAQItem {
  question: string;
  answer: ReactNode;
}

const faqData: FAQItem[] = [
  {
    question: "Onde fica a faculdade de Engenharia Mecatrônica em Rio do Sul?",
    answer: (
      <>
        O curso de Engenharia Mecatrônica é oferecido no{" "}
        <strong>Instituto Federal Catarinense - Campus Rio do Sul</strong>,
        localizado na Rua Mafalda L. Porto, 15 - Progresso, Rio do Sul - SC. O
        prédio fica em localização central e de fácil acesso.{" "}
        <a
          href="https://maps.app.goo.gl/QzVBaKYmBuXLFfnq5"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 underline hover:no-underline"
          style={{ color: "oklch(75% 0.2 145)" }}
        >
          Ver no Google Maps →
        </a>
      </>
    ),
  },
  {
    question: "Onde o engenheiro mecatrônico pode trabalhar?",
    answer:
      "O engenheiro mecatrônico pode atuar em indústrias automobilísticas, aeroespaciais, de petróleo e gás, farmacêuticas, alimentícias, empresas de automação industrial, robótica, startups de tecnologia, centros de pesquisa e desenvolvimento, além de poder empreender com soluções inovadoras. A Indústria 4.0 ampliou significativamente as oportunidades em fábricas inteligentes, IoT industrial e sistemas cyber-físicos.",
  },
  {
    question: "Como atua um engenheiro mecatrônico?",
    answer:
      "O engenheiro mecatrônico projeta, desenvolve e mantém sistemas que integram mecânica, eletrônica, computação e controle. Atua na criação de robôs industriais, linhas de produção automatizadas, veículos autônomos, drones, próteses biomecânicas, sistemas embarcados e máquinas CNC. Também realiza programação de CLPs, desenvolvimento de firmware, simulações computacionais e gestão de projetos de automação.",
  },
  {
    question: "Quanto custa uma faculdade de Engenharia Mecatrônica no IFC?",
    answer:
      "A Engenharia Mecatrônica no Instituto Federal Catarinense (IFC) é 100% GRATUITA. Como instituição pública federal, não há mensalidades, taxas de matrícula ou qualquer custo com o curso. O IFC ainda oferece programas de assistência estudantil, bolsas de pesquisa e extensão para apoiar os estudantes durante a graduação.",
  },
  {
    question: "O que se aprende na faculdade de Engenharia Mecatrônica?",
    answer:
      "O currículo integra quatro pilares fundamentais: Mecânica (resistência dos materiais, elementos de máquinas, CAD/CAM), Eletrônica (circuitos, microcontroladores, sensores), Computação (programação, algoritmos, sistemas embarcados) e Controle (automação, CLPs, robótica). Também são abordados temas como Indústria 4.0, inteligência artificial aplicada, visão computacional e gestão de projetos.",
  },
  {
    question: "Quanto ganha um profissional de Engenharia Mecatrônica?",
    answer:
      "Segundo dados do mercado brasileiro (2024), um engenheiro mecatrônico júnior ganha em média R$ 6.000 a R$ 9.000. Profissionais plenos recebem entre R$ 9.000 e R$ 14.000, enquanto seniores podem ultrapassar R$ 18.000 a R$ 25.000. Em multinacionais ou áreas especializadas como robótica avançada e IA, os salários podem ser ainda maiores.",
  },
  {
    question: "Quanto ganha um Engenheiro de Controle e Automação?",
    answer:
      "O Engenheiro de Controle e Automação tem faixa salarial similar à do mecatrônico, com média nacional entre R$ 7.500 e R$ 15.000 para níveis plenos. Especialistas em automação industrial, especialmente em setores como petróleo, mineração e automotivo, podem alcançar salários superiores a R$ 20.000 mensais.",
  },
  {
    question: "Quanto ganha um Tecnólogo em Automação Industrial?",
    answer:
      "O Tecnólogo em Automação Industrial tem salário médio entre R$ 4.000 e R$ 8.000, dependendo da região e experiência. A diferença para o engenheiro está na formação mais curta (3 anos vs 5 anos) e no escopo de atuação. Engenheiros têm atribuições legais mais amplas, como assinar projetos e laudos técnicos.",
  },
  {
    question: "Qual a diferença entre Engenharia Mecatrônica e Automação?",
    answer:
      "A Engenharia Mecatrônica é mais abrangente, integrando mecânica, eletrônica, computação e controle de forma equilibrada. Já a Engenharia de Controle e Automação foca mais em sistemas de controle, instrumentação e automação de processos. O mecatrônico tem formação mais generalista para projetar produtos completos, enquanto o especialista em automação foca em processos industriais.",
  },
  {
    question: "Quais são as áreas mais promissoras para mecatrônicos?",
    answer:
      "As áreas em alta incluem: Robótica colaborativa (cobots), Indústria 4.0 e fábricas inteligentes, Veículos elétricos e autônomos, Drones e sistemas aéreos não tripulados, Internet das Coisas Industrial (IIoT), Inteligência Artificial aplicada à manufatura, Impressão 3D e manufatura aditiva, e Biomecatrônica (próteses e exoesqueletos).",
  },
  {
    question: "O curso do IFC Rio do Sul é reconhecido pelo MEC?",
    answer:
      "Sim! O curso de Engenharia Mecatrônica do IFC Rio do Sul possui nota máxima (5 estrelas) no MEC, atestando a excelência do ensino, corpo docente qualificado com doutores e mestres, infraestrutura de laboratórios de ponta e alto índice de empregabilidade dos egressos. O IFC é uma das melhores instituições federais do país.",
  },
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-black py-16 md:py-24 px-4 md:px-6 border-t border-zinc-900">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
            style={{
              borderColor: `${colors.primary.DEFAULT}40`,
              backgroundColor: `${colors.primary.DEFAULT}10`,
            }}
          >
            <HelpCircle
              className="w-4 h-4"
              style={{ color: colors.primary.light }}
            />
            <span
              className="text-xs font-mono tracking-wider"
              style={{ color: colors.primary.light }}
            >
              PERGUNTAS FREQUENTES
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Dúvidas sobre o Curso
          </h2>
          <p className="text-zinc-500 text-sm md:text-base max-w-2xl mx-auto">
            Encontre respostas para as principais perguntas sobre Engenharia
            Mecatrônica, mercado de trabalho e o curso do IFC.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05 }}
              className="border border-zinc-800 rounded-lg overflow-hidden bg-zinc-900/30 hover:border-zinc-700 transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-5 md:px-6 py-4 md:py-5 flex items-center justify-between text-left gap-4"
              >
                <span className="text-sm md:text-base font-medium text-white pr-4">
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown
                    className="w-5 h-5"
                    style={{
                      color:
                        openIndex === index
                          ? colors.primary.light
                          : "rgb(113, 113, 122)",
                    }}
                  />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div
                      className="px-5 md:px-6 pb-5 md:pb-6 pt-0 text-sm md:text-base text-zinc-400 leading-relaxed border-t border-zinc-800/50"
                      style={{ paddingTop: "1rem" }}
                    >
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-zinc-500 text-sm mb-4">
            Ainda tem dúvidas? Converse com nossa IA!
          </p>
          <p className="text-zinc-600 text-xs font-mono">
            CLIQUE NO BOTÃO MECA_AI NO CANTO INFERIOR DIREITO
          </p>
        </div>
      </div>
    </section>
  );
};
