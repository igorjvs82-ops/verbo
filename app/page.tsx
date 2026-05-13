"use client";

import { FormEvent, useMemo, useState } from "react";
import { ImageFrame } from "@/components/image-frame";

const WHATSAPP_NUMBER = "5531971519907";

const dropCards = [
  {
    title: "GOOD NEWS FOR THE BROKEN",
    text: "A queda não tem autoridade para definir quem levanta.",
  },
  {
    title: "PAID IN FULL",
    text: "A conta foi encerrada. A culpa não comanda mais a história.",
  },
  {
    title: "NO FINAL WORD",
    text: "O caos fala alto. Mas não fala por último.",
  },
];

const editorial = [
  { src: "/images/urban-model.jpg", label: "Urban model" },
  { src: "/images/women-editorial.jpg", label: "Women editorial" },
  { src: "/images/bodybuilder.jpg", label: "Bodybuilder" },
];

const experience = ["Hangtag", "Card manifesto", "Lacre", "Lista VIP"];
const sizes = ["P", "M", "G", "GG", "XG"];
const colors = ["Preto lavado", "Off-white", "Areia", "Cinza chumbo"];
const favorites = ["GOOD NEWS FOR THE BROKEN", "PAID IN FULL", "NO FINAL WORD"];

type FormState = {
  nome: string;
  whatsapp: string;
  cidade: string;
  tamanho: string;
  cor: string;
  favorita: string;
};

const initialForm: FormState = {
  nome: "",
  whatsapp: "",
  cidade: "",
  tamanho: "G",
  cor: "Preto lavado",
  favorita: "GOOD NEWS FOR THE BROKEN",
};

export default function Home() {
  const [form, setForm] = useState<FormState>(initialForm);

  const whatsappHref = useMemo(() => {
    const message = [
      "VERBO — LISTA VIP DROP 001",
      "",
      `Nome: ${form.nome || "-"}`,
      `WhatsApp: ${form.whatsapp || "-"}`,
      `Cidade: ${form.cidade || "-"}`,
      `Tamanho: ${form.tamanho}`,
      `Cor: ${form.cor}`,
      `Peça favorita: ${form.favorita}`,
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }, [form]);

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <a href="#top" className="font-display text-3xl uppercase leading-none tracking-[-0.04em] text-bone">
          VERBO
        </a>
        <span className="border border-bone/14 px-3 py-2 text-[0.62rem] font-black uppercase tracking-wideplus text-sand">
          GOOD NEWS DEPT.
        </span>
      </header>

      <section id="top" className="mx-auto grid w-full max-w-7xl gap-8 px-5 pb-16 pt-5 sm:px-8 lg:grid-cols-[1.03fr_.97fr] lg:px-10 lg:pb-24 lg:pt-10">
        <div className="flex min-h-[78vh] flex-col justify-between border-y border-bone/12 py-8 lg:min-h-[760px] lg:py-12">
          <div className="flex items-center gap-3 text-[0.65rem] font-black uppercase tracking-wideplus text-rust">
            <span className="h-px w-10 bg-rust" /> DROP 001 / PRE-LAUNCH
          </div>

          <div className="mt-14 max-w-3xl lg:mt-0">
            <p className="mb-5 text-sm font-black uppercase tracking-wideplus text-sand">Quebrado não é identidade. É ponto de reconstrução.</p>
            <h1 className="font-display text-[clamp(4.4rem,18vw,12.5rem)] uppercase leading-[0.78] tracking-manifesto text-bone">
              Good News <span className="block text-rust">for the</span> Broken
            </h1>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <p className="max-w-xl text-xl font-semibold leading-snug text-bone/78 sm:text-2xl">
              A rua cobra. A graça reconstrói. A verdade corta o ruído. O recomeço muda a rota.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a href="#vip" className="bg-bone px-6 py-4 text-center text-xs font-black uppercase tracking-wideplus text-ink transition hover:bg-rust hover:text-bone">
                Entrar na lista VIP
              </a>
              <a href="https://www.instagram.com/verbo.dept" target="_blank" rel="noreferrer" className="border border-bone/18 px-6 py-4 text-center text-xs font-black uppercase tracking-wideplus text-bone transition hover:border-rust hover:text-rust">
                @verbo.dept
              </a>
            </div>
          </div>
        </div>

        <ImageFrame src="/images/hero-model.jpg" label="Hero model" priority className="min-h-[560px] shadow-hard lg:min-h-[760px]" />
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="mb-8 flex flex-col justify-between gap-4 border-t border-bone/12 pt-6 md:flex-row md:items-end">
          <h2 className="font-display text-5xl uppercase leading-none tracking-manifesto text-bone sm:text-7xl">DROP 001 — FOR THE BROKEN</h2>
          <p className="max-w-sm text-sm font-bold uppercase leading-relaxed tracking-[0.14em] text-ash">Três frases. Uma rota. Uma peça feita para carregar peso sem pedir licença.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {dropCards.map((card, index) => (
            <article key={card.title} className="relative min-h-72 border border-bone/12 bg-bone/[0.035] p-6 transition hover:border-rust/70 hover:bg-rust/10">
              <span className="text-[0.62rem] font-black uppercase tracking-wideplus text-rust">0{index + 1}</span>
              <h3 className="mt-16 font-display text-4xl uppercase leading-none tracking-[-0.04em] text-bone">{card.title}</h3>
              <p className="mt-6 text-base font-semibold leading-relaxed text-bone/70">{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-16 sm:px-8 lg:grid-cols-[.82fr_1.18fr] lg:px-10 lg:py-24">
        <div className="border-y border-bone/12 py-8 lg:py-10">
          <p className="text-[0.65rem] font-black uppercase tracking-wideplus text-rust">Peça / construção</p>
          <h2 className="mt-8 font-display text-6xl uppercase leading-[0.86] tracking-manifesto text-bone sm:text-8xl">Frente discreta. Costas manifesto.</h2>
          <ul className="mt-10 grid gap-3 text-sm font-black uppercase tracking-[0.14em] text-bone/76 sm:grid-cols-2">
            {['oversized encorpado', 'estampa fosca', 'peso visual', 'experiência completa'].map((item) => (
              <li key={item} className="border border-bone/12 px-4 py-4"><span className="mr-3 text-rust">—</span>{item}</li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <ImageFrame src="/images/good-news-front.jpg" label="Good News front" className="min-h-[520px]" />
          <ImageFrame src="/images/good-news-back.jpg" label="Good News back" className="min-h-[520px] sm:mt-12" />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid gap-4 border-y border-bone/12 py-8 md:grid-cols-[.9fr_1.1fr] md:items-end">
          <h2 className="font-display text-7xl uppercase leading-none tracking-manifesto text-bone sm:text-9xl">REBUILD MODE</h2>
          <p className="max-w-2xl text-xl font-semibold leading-snug text-bone/72">Rua, treino, noite e rotina. A peça entra onde existe pressão.</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {editorial.map((item, index) => (
            <ImageFrame key={item.src} src={item.src} label={item.label} className={`min-h-[430px] ${index === 1 ? 'md:mt-14' : ''}`} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:px-10 lg:py-24">
        <ImageFrame src="/images/packaging.jpg" label="Packaging" className="min-h-[560px]" />
        <div className="flex flex-col justify-between border-y border-bone/12 py-8 lg:py-10">
          <div>
            <p className="text-[0.65rem] font-black uppercase tracking-wideplus text-rust">Experiência / detalhe</p>
            <h2 className="mt-8 font-display text-6xl uppercase leading-[0.86] tracking-manifesto text-bone sm:text-8xl">Mensagem até no detalhe.</h2>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {experience.map((item) => (
              <div key={item} className="border border-bone/12 bg-bone/[0.035] p-5">
                <span className="text-[0.62rem] font-black uppercase tracking-wideplus text-rust">VERBO</span>
                <p className="mt-8 text-2xl font-black uppercase tracking-[-0.03em] text-bone">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="vip" className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[.75fr_1.25fr] lg:px-10 lg:py-24">
        <div className="border-t border-bone/12 pt-6">
          <p className="text-[0.65rem] font-black uppercase tracking-wideplus text-rust">Lista VIP / WhatsApp</p>
          <h2 className="mt-8 font-display text-6xl uppercase leading-[0.86] tracking-manifesto text-bone sm:text-8xl">Entre antes do drop.</h2>
          <p className="mt-8 max-w-md text-lg font-semibold leading-relaxed text-bone/68">Preencha os dados e envie a mensagem pronta no WhatsApp da VERBO. Sem ruído. Sem fila perdida.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 border border-bone/12 bg-ink/50 p-4 sm:grid-cols-2 sm:p-6">
          <label className="grid gap-2 sm:col-span-2">
            <span className="field-label">Nome</span>
            <input required className="field-input" value={form.nome} onChange={(event) => updateField('nome', event.target.value)} placeholder="Seu nome" />
          </label>
          <label className="grid gap-2">
            <span className="field-label">WhatsApp</span>
            <input required className="field-input" inputMode="tel" value={form.whatsapp} onChange={(event) => updateField('whatsapp', event.target.value)} placeholder="DDD + número" />
          </label>
          <label className="grid gap-2">
            <span className="field-label">Cidade</span>
            <input required className="field-input" value={form.cidade} onChange={(event) => updateField('cidade', event.target.value)} placeholder="Cidade / UF" />
          </label>
          <SelectField label="Tamanho" value={form.tamanho} options={sizes} onChange={(value) => updateField('tamanho', value)} />
          <SelectField label="Cor" value={form.cor} options={colors} onChange={(value) => updateField('cor', value)} />
          <label className="grid gap-2 sm:col-span-2">
            <span className="field-label">Peça favorita</span>
            <select className="field-input" value={form.favorita} onChange={(event) => updateField('favorita', event.target.value)}>
              {favorites.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <button type="submit" className="mt-2 bg-rust px-6 py-5 text-xs font-black uppercase tracking-wideplus text-bone transition hover:bg-bone hover:text-ink sm:col-span-2">
            Entrar na lista VIP
          </button>
        </form>
      </section>

      <footer className="mx-auto flex w-full max-w-7xl flex-col gap-3 border-t border-bone/12 px-5 py-8 text-[0.65rem] font-black uppercase tracking-wideplus text-ash sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <span>VERBO / GOOD NEWS DEPT.</span>
        <span>DROP 001 — FOR THE BROKEN</span>
      </footer>
    </main>
  );
}

function SelectField({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-2">
      <span className="field-label">{label}</span>
      <select className="field-input" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}
