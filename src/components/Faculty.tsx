import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { colors } from "../styles/colors";

const professors = [
  {
    name: "Larissa Maas",
    role: "Coordenadora do Curso",
    title: "Dra. em Engenharia de Produção (UFSC)",
    areas: ["Ergonomia", "Segurança do Trabalho", "Inovação"],
    lattes: "http://lattes.cnpq.br/6845730008915767",
  },
  {
    name: "Eduardo Bidese Puhl",
    role: "Professor",
    title: "Dr. em Engenharia Mecânica (UFSC)",
    areas: ["Automação", "Robótica", "Soldagem"],
    lattes: "http://lattes.cnpq.br/3815701807265917",
  },
  {
    name: "Renon Steinbach Carvalho",
    role: "Professor",
    title: "Dr. em Engenharia Mecânica (UFSC)",
    areas: ["Soldagem", "Indústria 4.0", "LAS"],
    lattes: "http://lattes.cnpq.br/0292860504905879",
  },
  {
    name: "Romulo Schweitzer",
    role: "Professor",
    title: "Me. em Eletrônica de Potência (UFSC)",
    areas: ["Acionamentos Elétricos", "Arduino"],
    lattes: "http://lattes.cnpq.br/9421132151291937",
  },
  {
    name: "Cristhian Heck",
    role: "Professor",
    title: "Me. em Engenharia Elétrica (UFSC)",
    areas: ["Computação", "Modelagem", "FabTec"],
    lattes: "http://lattes.cnpq.br/4257719910378614",
  },
  {
    name: "Ricardo Veiga",
    role: "Professor",
    title: "Dr. em Engenharia de Produção (UFSC)",
    areas: ["Engenharia Mecânica", "Gestão"],
    lattes: "http://lattes.cnpq.br/3777535023491857",
  },
  {
    name: "Cezar Augusto Jacob",
    role: "Professor",
    title: "Dr. em Física (UFSC)",
    areas: ["Física", "Física Nuclear"],
    lattes: "http://lattes.cnpq.br/4618899131709620",
  },
];

export const Faculty = () => {
  return (
    <section className="bg-zinc-950 py-16 md:py-24 px-4 md:px-6 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight">
            Corpo Docente
          </h2>
          <p className="text-zinc-500 text-sm md:text-base max-w-2xl mx-auto">
            Professores doutores e mestres com experiência em pesquisa e
            indústria.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {professors.map((prof, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-zinc-900/30 border border-zinc-800 p-4 rounded-lg hover:border-zinc-700 transition-colors"
            >
              <div className="mb-3">
                <h3 className="text-base font-bold text-white">{prof.name}</h3>
                <p
                  className="text-xs font-medium"
                  style={{ color: colors.primary.light }}
                >
                  {prof.role}
                </p>
              </div>

              <p className="text-zinc-400 text-xs mb-3">{prof.title}</p>

              <div className="flex flex-wrap gap-1 mb-3">
                {prof.areas.map((area, j) => (
                  <span
                    key={j}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <a
                href={prof.lattes}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] text-zinc-500 hover:text-white transition-colors font-mono"
              >
                <ExternalLink className="w-3 h-3" />
                Lattes
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
