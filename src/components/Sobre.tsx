import Reveal from "./ui/Reveal";
import { stats } from "../data/site";

export default function Sobre() {
  return (
    <section id="sobre" className="bg-soft py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-widest text-brand">
              Quem Somos
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
              Mais de 9 anos agilizando o que importa para o seu negócio
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              A Coopstar Express é uma empresa especializada em entregas e coletas, atuando há
              mais de nove anos no mercado. Oferecemos serviços de excelência e desempenhamos um
              papel fundamental para nossos clientes:{" "}
              <strong className="text-ink">
                agilizar os mais diversos serviços, tornando-nos uma empresa de destaque no
                segmento.
              </strong>
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Atendemos São Paulo (Capital) e Grande São Paulo, com equipe especializada para
              garantir o sucesso da sua empresa. Funcionamos{" "}
              <strong className="text-ink">24 horas, de segunda a segunda</strong>, com
              agendamento por hora marcada.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="relative">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src="/assets/banner/img3.webp"
                alt="Equipe Coopstar Express em ação"
                width={1600}
                height={700}
                loading="lazy"
                className="aspect-[4/3] h-auto w-full object-contain bg-white/50"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-brand-dark px-6 py-4 text-white shadow-xl sm:block">
              <p className="text-sm font-medium text-white/80">Atendimento</p>
              <p className="text-lg font-bold">24h · todos os dias</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className="rounded-2xl border border-black/5 bg-white p-6 text-center shadow-sm"
            >
              <p className="text-4xl font-extrabold text-brand">{s.value}</p>
              <p className="mt-2 text-sm font-medium text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
