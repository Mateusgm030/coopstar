import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import Reveal from "./ui/Reveal";

const inputClass =
  "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/20";

export default function FormLead() {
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
    <section className="relative -mt-16 z-20 pb-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <div className="rounded-3xl border border-brand/20 bg-white p-6 shadow-2xl sm:p-10">
            {status === "sent" ? (
              <div role="status" className="flex flex-col items-center py-10 text-center">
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
              <form onSubmit={handleSubmit} className="space-y-5">
                <input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || ""} />
                <div className="text-center">
                  <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">
                    Solicite sua coleta agora
                  </h2>
                  <p className="mt-2 text-muted">
                    Preencha o formulário e retornaremos rapidamente.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="lead-nome" className="mb-1.5 block text-sm font-medium text-ink">
                      Nome *
                    </label>
                    <input
                      id="lead-nome"
                      name="nome"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Seu nome completo"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-empresa" className="mb-1.5 block text-sm font-medium text-ink">
                      Empresa
                    </label>
                    <input
                      id="lead-empresa"
                      name="empresa"
                      type="text"
                      autoComplete="organization"
                      placeholder="Nome da empresa"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="lead-email" className="mb-1.5 block text-sm font-medium text-ink">
                      E-mail *
                    </label>
                    <input
                      id="lead-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="seu@email.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-telefone" className="mb-1.5 block text-sm font-medium text-ink">
                      Telefone *
                    </label>
                    <input
                      id="lead-telefone"
                      name="telefone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="(11) 90000-0000"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="lead-mensagem" className="mb-1.5 block text-sm font-medium text-ink">
                    Mensagem
                  </label>
                  <textarea
                    id="lead-mensagem"
                    name="mensagem"
                    rows={3}
                    placeholder="Descreva sua necessidade (tipo de entrega, frequência, etc.)"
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
                      Solicitar orçamento
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
