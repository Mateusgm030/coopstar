import { ArrowRight, Bike, Briefcase, MapPinned } from "lucide-react";
import Reveal from "./ui/Reveal";
import { services, type Service } from "../data/site";

const icons: Record<Service["id"], typeof Bike> = {
  "moto-frete": Bike,
  delivery: Briefcase,
  "fora-capital": MapPinned,
};

export default function Servicos() {
  return (
    <section id="servicos" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand">
            Nossos Serviços
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
            Soluções de entrega para cada necessidade
          </h2>
          <p className="mt-4 text-muted">
            Do documento urgente ao delivery contínuo para sua empresa — a Coopstar Express
            garante agilidade, segurança e o melhor custo-benefício.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.id];
            return (
              <Reveal
                key={s.id}
                delay={i * 0.1}
                className="group flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    width={640}
                    height={480}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white shadow-lg">
                    <Icon aria-hidden className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-ink">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {s.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contato"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                  >
                    Solicitar este serviço
                    <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
