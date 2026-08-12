import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import Reveal from "./ui/Reveal";
import { site } from "../data/site";

const inputClass =
  "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/20";

export default function Contato() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const data = new FormData(form);
    
    // Adiciona a chave de acesso programaticamente
    data.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await response.json();
      if (result.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("idle");
      }
    } catch {
      setStatus("idle");
    }
  }

  return (
    <section id="contato" className="bg-soft py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand">
            Contato / Localização
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
            Fale com um representante
          </h2>
          <p className="mt-4 text-muted">
            Solicite sua coleta, a tabela de preços ou faça seu cadastro — retornamos rápido.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
              {status === "sent" ? (
                <div
                  role="status"
                  className="flex flex-col items-center py-16 text-center"
                >
                  <CheckCircle2 aria-hidden className="h-14 w-14 text-green-600" />
                  <h3 className="mt-4 text-xl font-bold text-ink">
                    Mensagem enviada com sucesso!
                  </h3>
                  <p className="mt-2 text-muted">
                    Agradecemos o contato. Em breve um representante retornará.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                  >
                    Enviar nova mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate={false} className="space-y-5">
                  <input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || ""} />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="nome" className="mb-1.5 block text-sm font-medium text-ink">
                        Nome *
                      </label>
                      <input
                        id="nome"
                        name="nome"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Seu nome completo"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
                        E-mail *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="seu@email.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="telefone" className="mb-1.5 block text-sm font-medium text-ink">
                        Telefone
                      </label>
                      <input
                        id="telefone"
                        name="telefone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="(11) 90000-0000"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="assunto" className="mb-1.5 block text-sm font-medium text-ink">
                        Assunto *
                      </label>
                      <input
                        id="assunto"
                        name="assunto"
                        type="text"
                        required
                        placeholder="Solicitação de coleta, tabela de preços..."
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="mensagem" className="mb-1.5 block text-sm font-medium text-ink">
                      Mensagem *
                    </label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      required
                      rows={5}
                      placeholder="Conte o que você precisa"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 aria-hidden className="h-4 w-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send aria-hidden className="h-4 w-4" />
                        Enviar mensagem
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              <div className="rounded-3xl bg-brand p-7 text-white shadow-md">
                <h3 className="text-lg font-bold">Dados de contato</h3>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Phone aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-white/80" />
                    <a href={`tel:${site.phoneRaw}`} className="font-semibold hover:underline">
                      {site.phone}
                    </a>
                    <span aria-hidden>·</span>
                    <a href={`tel:${site.phone2Raw}`} className="font-semibold hover:underline">
                      {site.phone2}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-white/80" />
                    <a href={`mailto:${site.email}`} className="font-semibold hover:underline">
                      {site.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-white/80" />
                    <span>{site.hours}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-white/80" />
                    <span>{site.address}</span>
                  </li>
                </ul>
                <a
                  href={site.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/25"
                >
                  Ver no Google Maps
                  <ExternalLink aria-hidden className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="min-h-[260px] flex-1 overflow-hidden rounded-3xl border border-black/5 shadow-sm">
                <iframe
                  src={site.mapsEmbed}
                  title="Mapa - Coopstar Express, Av. Jurucê 898, Moema, São Paulo"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="min-h-[260px] w-full border-0"
                  style={{ border: 0 }}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
