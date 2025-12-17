import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { colors } from "../styles/colors";

const ExternalArrow = ({ className }: { className?: string }) => (
  <svg
    width="10"
    height="10"
    viewBox="0 0 10 10"
    fill="none"
    className={className}
  >
    <path
      d="M1 9L9 1M9 1H3M9 1V7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
    />
  </svg>
);

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed top-0 left-0 right-0 z-40 border-b border-white/5 bg-black/80 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-14 md:h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 md:gap-3">
          <img
            src="/Logo-Eng.Mecatrônica-Ajustado.png"
            alt="Logo Engenharia Mecatrônica"
            className="h-8 md:h-10 w-auto object-contain"
          />
          <div className="flex flex-col leading-none">
            <span
              className="font-semibold text-xs md:text-sm tracking-wide"
              style={{ color: colors.primary.light }}
            >
              CATARINENSE
            </span>
            <span className="font-bold text-white tracking-tight text-sm md:text-base">
              RIO DO SUL
            </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <span className="font-mono text-xs text-zinc-500">
            STATUS:{" "}
            <span
              className="animate-pulse"
              style={{ color: colors.primary.light }}
            >
              ● INSCRIÇÕES ABERTAS
            </span>
          </span>
          <a
            href="http://ingresso.ifc.edu.br/2025/11/19/edital-89-2025-cadastro-reserva-para-os-cursos-de-graduacao-2026/"
            target="_blank"
            className="bg-white/5 hover:bg-white/10 text-white px-4 py-2 text-xs font-mono border transition-all flex items-center gap-2 group"
            style={{
              borderColor: colors.primary.muted,
            }}
          >
            ACESSAR_EDITAL
            <ExternalArrow className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black/95 border-t border-zinc-800 px-4 py-4 space-y-4"
        >
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
            STATUS:{" "}
            <span
              className="animate-pulse"
              style={{ color: colors.primary.light }}
            >
              ● INSCRIÇÕES ABERTAS
            </span>
          </div>
          <a
            href="http://ingresso.ifc.edu.br/2025/11/19/edital-89-2025-cadastro-reserva-para-os-cursos-de-graduacao-2026/"
            target="_blank"
            className="block w-full text-center text-white py-3 text-sm font-mono"
            style={{ backgroundColor: colors.primary.DEFAULT }}
            onClick={() => setMobileMenuOpen(false)}
          >
            ACESSAR_EDITAL
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
};
