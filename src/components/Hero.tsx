import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, MapPin, Phone } from "lucide-react";
import { site } from "../data/site";

const slides = [
  "/assets/banner/img1.webp",
  "/assets/banner/img2.webp",
  "/assets/banner/img3.webp",
  "/assets/banner/img4.webp",
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length);
  }, []);

  const start = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
  }, []);

  useEffect(() => {
    start();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [start]);

  const pause = () => {
    if (timer.current) clearInterval(timer.current);
  };

  return (
    <section
      id="inicio"
      className="relative w-full overflow-hidden bg-ink h-[60vh] min-h-[420px]"
      onMouseEnter={pause}
      onMouseLeave={start}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={slides[index]}
          alt={`Banner Coopstar Express ${index + 1}`}
          width={1600}
          height={400}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </AnimatePresence>

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-black/80 via-brand-dark/50 to-brand/20"
      />

      <div
        className="relative mx-auto flex h-full max-w-6xl items-center px-4 sm:px-6"
        aria-roledescription="carousel"
        aria-label="Destaques Coopstar Express"
      >

        <div className="relative z-10 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-brand/90 px-4 py-1.5 text-sm font-semibold text-white"
          >
            <Clock aria-hidden className="h-4 w-4" />
            {site.hours}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Entrega expressa quando o{" "}
            <span className="text-brand-light">tempo é o seu negócio.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="mt-5 max-w-xl text-lg text-white/85"
          >
            Moto frete e delivery para empresas em São Paulo e Grande SP.
            Agende com hora marcada e deixe suas coletas e entregas com quem entende de agilidade.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-light/20 hover:text-white hover:shadow-xl"
            >
              <Phone aria-hidden className="h-4 w-4" />
              Solicitar coleta
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              Conheça os serviços
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-white/70"
          >
            <MapPin aria-hidden className="h-4 w-4" />
            {site.address}
          </motion.p>
        </div>

        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Slide anterior"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/30"
          >
            <ChevronLeft aria-hidden className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar slide">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Ir para slide ${i + 1}`}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Próximo slide"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/30"
          >
            <ChevronRight aria-hidden className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
