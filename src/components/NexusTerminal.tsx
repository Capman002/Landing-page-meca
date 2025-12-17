import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, X, Send, Loader2, Sparkles } from "lucide-react";
import { colors } from "../styles/colors";

// --- API Service (Gemini Integration) ---
const generateAIResponse = async (userQuery: string) => {
  const apiKey = ""; // Injected by runtime environment
  const systemPrompt = `
    Você é o MECA, uma Inteligência Artificial avançada do curso de Engenharia Mecatrônica do IFC Rio do Sul.
    Sua missão é atrair novos alunos para o curso.

    Se o usuário falar sobre hobbies (ex: "gosto de carros", "jogos", "lego"), explique como a Mecatrônica se conecta a isso (ex: "Você poderá projetar veículos autônomos...").
    Se o usuário perguntar sobre o curso, responda de forma técnica mas empolgante.

    Mantenha um tom futurista, "Cyberpunk", breve (máximo 3 frases) e encorajador.
    Use emojis técnicos (⚙️, 🚀, 💻) ocasionalmente.
  `;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: userQuery }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] },
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Falha na comunicação com o servidor neural.");
    }

    const data = await response.json();
    return (
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Erro no processamento de dados. Tente novamente."
    );
  } catch (error) {
    console.error("AI Error:", error);
    return "⚠️ ERRO DE CONEXÃO: O sistema MECA_AI está temporariamente offline. Verifique sua conexão.";
  }
};

export const NexusTerminal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [history, setHistory] = useState<
    { role: "user" | "ai"; text: string }[]
  >([
    {
      role: "ai",
      text: "MECA_AI v1.0 ONLINE. Identifique-se ou informe seus interesses para análise de compatibilidade com a Engenharia Mecatrônica.",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isOpen]);

  const handleSend = async () => {
    if (!query.trim()) return;

    const userText = query;
    setQuery("");
    setHistory((prev) => [...prev, { role: "user", text: userText }]);
    setIsLoading(true);

    const aiText = await generateAIResponse(userText);

    setIsLoading(false);
    setHistory((prev) => [...prev, { role: "ai", text: aiText }]);
  };

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-center gap-2 md:gap-3 px-3 md:px-5 py-2 md:py-3 rounded-full font-mono text-xs md:text-sm font-bold shadow-2xl backdrop-blur-md border transition-all duration-300"
        style={{
          opacity: isOpen ? 0 : 1,
          pointerEvents: isOpen ? "none" : "auto",
          backgroundColor: `${colors.primary.DEFAULT} / 0.9`,
          borderColor: `${colors.primary.light} / 0.5`,
          color: "white",
        }}
      >
        <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
        <span className="hidden sm:inline">MECA_AI // TIRA-DÚVIDAS</span>
        <span className="sm:hidden">MECA_AI</span>
      </motion.button>

      {/* Terminal Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed inset-4 md:inset-auto md:bottom-6 md:right-6 z-50 md:w-[400px] md:h-[500px] bg-black/95 backdrop-blur-xl border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden ring-1 ring-white/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-3 md:p-4 border-b border-zinc-800 bg-zinc-900/50">
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: colors.primary.light }}
                />
                <span className="font-mono text-[10px] md:text-xs text-zinc-400 tracking-widest">
                  MECA_AI_ASSISTANT
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-zinc-500 hover:text-white transition-colors p-1"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4 font-mono text-xs md:text-sm scrollbar-thin scrollbar-thumb-zinc-800"
            >
              {history.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: msg.role === "ai" ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className="max-w-[85%] p-2 md:p-3 rounded-lg border text-xs md:text-sm"
                    style={
                      msg.role === "user"
                        ? {
                            backgroundColor: `${colors.primary.DEFAULT} / 0.2`,
                            borderColor: `${colors.primary.DEFAULT} / 0.3`,
                            color: colors.accent.subtle,
                          }
                        : {
                            backgroundColor: colors.neutral[800],
                            borderColor: colors.neutral[700],
                            color: colors.neutral[300],
                          }
                    }
                  >
                    {msg.role === "ai" && (
                      <Cpu
                        className="w-3 h-3 mb-1 md:mb-2 inline-block mr-2"
                        style={{ color: colors.primary.light }}
                      />
                    )}
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-900 border border-zinc-700 p-2 md:p-3 rounded-lg flex items-center gap-2 text-zinc-500">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    <span className="text-[10px] md:text-xs">
                      PROCESSANDO_DADOS...
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-3 md:p-4 border-t border-zinc-800 bg-zinc-900/30">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ex: Gosto de games e robôs..."
                  className="flex-1 bg-black/50 border border-zinc-700 rounded-md px-3 py-2 text-white text-xs md:text-sm font-mono placeholder:text-zinc-600 focus:outline-none"
                  style={{
                    borderColor: query ? colors.primary.DEFAULT : undefined,
                  }}
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="text-white p-2 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: colors.primary.DEFAULT }}
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
