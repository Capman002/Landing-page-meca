import { MousePointer2 } from "lucide-react";
import { colors } from "../styles/colors";

export const FinalCTA = () => {
  return (
    <section className="bg-zinc-950 py-16 md:py-32 px-4 md:px-6 border-t border-zinc-900 text-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[800px] h-[400px] md:h-[800px] blur-[100px] md:blur-[150px] rounded-full"
          style={{ backgroundColor: `${colors.primary.DEFAULT} / 0.1` }}
        />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 md:mb-8 tracking-tighter leading-tight">
          PRONTO PARA <br /> O FUTURO?
        </h2>

        <div className="inline-flex flex-col gap-4 w-full max-w-md px-4 md:px-0">
          <a
            href="https://candidato.ifc.edu.br/"
            target="_blank"
            className="w-full bg-white text-black hover:bg-zinc-200 font-bold py-4 md:py-5 px-6 md:px-8 text-base md:text-lg transition-colors flex items-center justify-center gap-3"
          >
            <MousePointer2 className="w-4 h-4 md:w-5 md:h-5" />
            INSCRIÇÃO OFICIAL
          </a>
          <p className="text-zinc-500 text-[10px] md:text-xs font-mono mt-2 md:mt-4">
            *VOCÊ SERÁ REDIRECIONADO AO PORTAL GOV DO IFC
          </p>
        </div>
      </div>
    </section>
  );
};
