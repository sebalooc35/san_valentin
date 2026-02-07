import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingHearts from "@/components/ui/FloatingHearts";

type PageState = "ask" | "correct" | "wrong" | "accepted";

const Index = () => {
  const [name, setName] = useState("");
  const [pageState, setPageState] = useState<PageState>("ask");
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noEscapeCount, setNoEscapeCount] = useState(0);

  const escapeNo = useCallback(() => {
    const maxX = 200;
    const maxY = 150;
    const newX = (Math.random() - 0.5) * maxX * 2;
    const newY = (Math.random() - 0.5) * maxY * 2;
    setNoPos({ x: newX, y: newY });
    setNoEscapeCount((c) => c + 1);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (name.trim().toLowerCase() === "paula") {
      setPageState("correct");
    } else {
      setPageState("wrong");
    }
  };

  const handleRetry = () => {
    setName("");
    setPageState("ask");
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background bg-romantic-gradient overflow-hidden">
      <FloatingHearts />

      <div className="relative z-10 w-full max-w-md px-6">
        <AnimatePresence mode="wait">
          {pageState === "ask" && (
            <motion.div
              key="ask"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-center"
            >
              <motion.div
                className="text-5xl mb-8 inline-block text-primary"
                animate={{ scale: [1, 1.15, 1, 1.08, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                💗
              </motion.div>

              <h1 className="font-display text-4xl md:text-5xl font-bold text-gradient-romantic mb-3">
                Bienvenida al buzon secreto de San Valentin
              </h1>
              <p className="font-body text-muted-foreground text-lg mb-10 italic">
                Escribe la contraseña para descubrir tu mensaje especial...
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="pista, es tu nombre... 😉"
                  maxLength={50}
                  className="w-full bg-card border border-border rounded-xl px-6 py-4 text-center text-xl font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:glow-rose transition-all duration-300"
                />

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full bg-primary text-primary-foreground font-display text-lg py-4 rounded-xl glow-rose hover:brightness-110 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
                  disabled={!name.trim()}
                >
                  Probar
                </motion.button>
              </form>
            </motion.div>
          )}

          {pageState === "wrong" && (
            <motion.div
              key="wrong"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-center"
            >
              <motion.div
                className="text-6xl mb-6 inline-block"
                initial={{ rotate: 0 }}
                animate={{ rotate: [0, -10, 10, -5, 0] }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                😒
              </motion.div>

              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Lo siento, <span className="text-rose-soft">{name}</span>
              </h2>
              <p className="font-body text-muted-foreground text-xl mb-8">
                Esa no es la contraseña correcta.
              </p>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleRetry}
                className="bg-secondary text-secondary-foreground font-display px-8 py-3 rounded-xl border border-border hover:brightness-125 transition-all duration-300"
              >
                Intentar de nuevo
              </motion.button>
            </motion.div>
          )}

          {pageState === "correct" && (
            <motion.div
              key="correct"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center"
            >
              <motion.div
                className="text-5xl mb-6 inline-block text-primary"
                animate={{ scale: [1, 1.15, 1, 1.08, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                💗
              </motion.div>

              <motion.h2
                className="font-display text-4xl md:text-5xl font-bold text-gradient-romantic mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Hola, Paula
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="space-y-4"
              >
                <p className="font-body text-foreground text-xl leading-relaxed">
                  Eres la persona más maravillosa que he conocido, y no hay nadie mas con quien quiera compartir mi primer San Valentin.
                </p>
                <p className="font-body text-rose-soft text-2xl font-semibold italic">
                  ¿Te gustaría ser mi Valentín?
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="mt-10 flex items-center justify-center gap-6 relative"
              >
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setPageState("accepted")}
                  className="bg-primary text-primary-foreground font-display text-lg px-10 py-4 rounded-xl glow-rose hover:brightness-110 transition-all duration-300 cursor-pointer"
                >
                  Sí 💗
                </motion.button>

                <motion.button
                  animate={{ x: noPos.x, y: noPos.y }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  onMouseEnter={escapeNo}
                  onTouchStart={escapeNo}
                  className="bg-secondary text-muted-foreground font-display text-lg px-8 py-4 rounded-xl border border-border cursor-pointer select-none"
                >
                  {noEscapeCount === 0
                    ? "Uy"
                    : noEscapeCount < 3
                      ? "a ver prueba de nuevo"
                      : noEscapeCount < 6
                        ? "hmm huele a obo"
                        : "ya no manches Pauuuu"}
                </motion.button>
              </motion.div>
            </motion.div>
          )}

          {pageState === "accepted" && (
            <motion.div
              key="accepted"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center"
            >
              <motion.div
                className="text-6xl mb-6 inline-block"
                animate={{ scale: [1, 1.2, 1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                💗
              </motion.div>

              <motion.h2
                className="font-display text-4xl md:text-5xl font-bold text-gradient-romantic mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                ¡Lo sabía!
              </motion.h2>

              <motion.p
                className="font-body text-foreground text-xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                Te quiero mucho, Pau 💗
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Index;
