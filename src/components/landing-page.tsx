import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ShoppingBag, Menu, X, Truck, Star, Flame, Check, ArrowRight,
  Heart, Activity, Sparkles, ShieldCheck, Instagram,
  MessageCircle, Plus, Minus, ChevronRight,
} from "lucide-react";
import { LafitLogo } from "@/components/lafit-logo";
import logo from "@/assets/lafit-logo-local-cropped.png";
import produtoBlusa from "@/assets/produto-blusa-lafit.jpeg";

import hero from "@/assets/hero-lafit-top.png";
import sobreLafit from "@/assets/sobre-lafit-look.png";
import catTopAsset from "@/assets/cat-top.jpg.asset.json";
import catShortAsset from "@/assets/cat-short.jpg.asset.json";

import ig1 from "@/assets/ig-1.jpg";
import ig2 from "@/assets/ig-2.jpg";
import ig3 from "@/assets/ig-3.jpg";
import ig4 from "@/assets/ig-4.jpg";
import ig5 from "@/assets/ig-5.jpg";
import ig6 from "@/assets/ig-6.jpg";
import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

/* ---------------- Top bar ---------------- */
function TopBar() {
  const items = [
    { icon: Flame, text: "Frete grátis acima de R$199" },
    { icon: Truck, text: "Entrega para todo Brasil" },
    { icon: Star, text: "Linha limitada LAFIT" },
  ];
  return (
    <div className="bg-[var(--ink)] text-cream/90 text-xs sm:text-sm">
      <div className="container-x flex items-center justify-center gap-6 md:gap-12 py-2.5 overflow-hidden whitespace-nowrap">
        {items.map(({ icon: Icon, text }, i) => (
          <span key={i} className={`flex items-center gap-2 font-semibold ${i > 0 ? "hidden md:flex" : ""}`}>
            <Icon className="size-4 text-[var(--coral)]" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Navbar ---------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#inicio", label: "Início" },
    { href: "#mais-vendidos", label: "Mais Vendidos" },
    { href: "#sobre", label: "Sobre" },
  ];

  return (
    <header className="sticky top-0 z-50">
      <TopBar />
      <motion.div
        animate={{
          backgroundColor: scrolled ? "rgba(246,238,225,0.82)" : "rgba(246,238,225,0)",
          boxShadow: scrolled ? "0 10px 30px -20px rgba(27,94,122,0.25)" : "0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.3 }}
        className="backdrop-blur-xl"
      >
        <nav className="container-x flex items-center justify-between py-3.5">
          <a href="#inicio" className="flex items-center"><LafitLogo imgClassName="h-10 md:h-11 w-auto" /></a>

          <ul className="hidden lg:flex items-center gap-9 text-sm font-medium text-foreground/80">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative py-1 transition-colors hover:text-[var(--primary)] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-[var(--coral)] after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <a href="#mais-vendidos" className="group inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:shadow-[var(--shadow-coral)] hover:bg-[var(--coral)]">
              <ShoppingBag className="size-4" /> Comprar Agora
            </a>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex size-10 items-center justify-center rounded-full glass"
            aria-label="Abrir menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden border-t border-[var(--border)] glass"
          >
            <ul className="container-x flex flex-col py-4 gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    onClick={() => setOpen(false)}
                    href={l.href}
                    className="flex items-center justify-between py-3 text-base font-medium"
                  >
                    {l.label}
                    <ChevronRight className="size-4 text-[var(--coral)]" />
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a href="#mais-vendidos" onClick={() => setOpen(false)} className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white">
                  <ShoppingBag className="size-4" /> Comprar Agora
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </motion.div>
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yShape = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section id="inicio" ref={ref} className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 size-[520px] rounded-full bg-[var(--coral)]/10 blur-3xl" />
        <div className="absolute top-40 -right-40 size-[620px] rounded-full bg-[var(--primary)]/15 blur-3xl" />
      </div>

      <div className="container-x grid lg:grid-cols-[0.9fr_1fr] gap-12 lg:gap-20 items-center pt-14 pb-24 lg:pt-24 lg:pb-32">
        <motion.div initial="hidden" animate="show" variants={stagger} className="relative z-10 min-w-0">
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2.5 rounded-full glass px-5 py-2.5 text-sm md:text-base font-extrabold tracking-[0.08em] text-[var(--primary)] shadow-[var(--shadow-soft)]"
          >
            <Sparkles className="size-4 md:size-[1.125rem] text-[var(--coral)]" />
            LINHA LIMITADA LAFIT
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-9 max-w-[70vw] lg:max-w-[34rem] font-display font-black uppercase leading-[0.9] tracking-normal text-balance text-[clamp(2.25rem,5.4vw,4.55rem)]"
          >
            <span className="block text-[var(--primary)]">PERFORMANCE</span>
            <span className="block gradient-text">2026</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-md text-lg md:text-xl font-semibold text-foreground/85 leading-snug">
            Roupa fitness para quem leva o treino a sério.
          </motion.p>

          <motion.p variants={fadeUp} className="mt-4 max-w-lg text-sm md:text-base text-foreground/65 leading-relaxed">
            Performance, conforto e estilo para acompanhar sua evolução dentro e fora do treino.
            Peças desenhadas no Brasil para vestir movimento com presença.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <a href="#mais-vendidos" className="group inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:translate-y-[-2px] hover:bg-[var(--coral)] hover:shadow-[var(--shadow-coral)]">
              <ShoppingBag className="size-4" /> Comprar Agora
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#mais-vendidos" className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)]/15 bg-white/60 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-all hover:border-[var(--primary)] hover:text-[var(--primary)]">
              Ver Produtos
            </a>
          </motion.div>

          <motion.ul variants={fadeUp} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-foreground/75">
            {["Tecido Premium", "Alta Performance", "Conforto Total"].map((t) => (
              <li key={t} className="inline-flex items-center gap-2">
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-[var(--coral)]/15 text-[var(--coral)]">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div style={{ y }} className="relative z-0 mx-auto w-full max-w-[560px]">
          <motion.div
            style={{ y: yShape }}
            className="absolute -top-6 -left-4 size-32 md:size-40 rounded-[40%_60%_55%_45%/55%_45%_55%_45%] bg-[var(--coral)]/80 blur-[1px]"
            aria-hidden
          />
          <div className="absolute -bottom-6 -right-4 size-40 md:size-56 rounded-[55%_45%_60%_40%/45%_55%_40%_60%] border-[6px] border-[var(--primary)]/80" aria-hidden />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease }}
            className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[#ead7bd] shadow-[var(--shadow-soft)]"
          >
            <img
              src={hero}
              alt="Atleta LAFIT vestindo conjunto fitness em pose de alongamento"
              width={1024}
              height={1280}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/30 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            className="absolute -bottom-4 -left-2 md:-left-8 rounded-2xl bg-white px-4 py-3 shadow-[var(--shadow-soft)] hidden sm:block"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-[var(--primary)] text-white">
                <Activity className="size-4" />
              </span>
              <div>
                <p className="text-foreground">Tecido respirável</p>
                <p className="text-foreground/50 font-normal">Dry Fit 4-Way Stretch</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="border-y border-[var(--ink)]/10 bg-white/40 backdrop-blur overflow-hidden">
        <div className="flex animate-[marquee_30s_linear_infinite] gap-16 py-4 whitespace-nowrap font-display text-xl md:text-2xl uppercase tracking-widest text-foreground/40">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex gap-16">
              {["Performance", "•", "Movimento", "•", "Evolução", "•", "Saúde", "•", "Disciplina", "•", "Elegância", "•", "Energia", "•"].map((w, i) => (
                <span key={i}>{w}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Benefits ---------------- */
function Benefits() {
  const items = [
    { icon: Heart, title: "Conforto Total", desc: "Tecidos leves, respiráveis e segunda-pele para acompanhar cada movimento." },
    { icon: Activity, title: "Liberdade de Movimento", desc: "Ideal para musculação, treino funcional, corrida e dia a dia." },
    { icon: Sparkles, title: "Design Exclusivo", desc: "Visual moderno, sofisticado e com identidade brasileira." },
    { icon: ShieldCheck, title: "Alta Durabilidade", desc: "Produzido para acompanhar sua rotina de treinos com qualidade premium." },
  ];
  return (
    <section className="py-24 md:py-36">
      <div className="container-x">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="max-w-2xl">
          <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.25em] text-[var(--coral)]">POR QUE LAFIT</motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 text-4xl md:text-5xl text-balance">Por que escolher a <span className="text-[var(--primary)]">LAFIT?</span></motion.h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <motion.article
              key={title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group relative rounded-3xl bg-white p-7 shadow-[var(--shadow-soft)] border border-white/60 overflow-hidden transition-colors"
            >
              <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[var(--primary)]/5 via-transparent to-[var(--coral)]/10" />
              <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-[var(--primary)]/10 text-[var(--primary)] transition-all duration-500 group-hover:bg-[var(--coral)] group-hover:text-white">
                <Icon className="size-6" />
              </div>
              <h3 className="mt-5 text-xl">{title}</h3>
              <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{desc}</p>
              <span className="absolute top-6 right-6 text-xs font-semibold text-foreground/30">0{i + 1}</span>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Products + Modal ---------------- */
type Product = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number | null;
  img: string;
  badge?: string;
  desc: string;
  colors: { name: string; hex: string }[];
};

const UNIQUE_LAFIT_COLOR = [
  {
    name: "Cor única LAFIT",
    hex: "linear-gradient(135deg, #F6EEE1 0 26%, #F1E7D1 26% 52%, #1B5E7A 52% 76%, #F57252 76% 100%)",
  },
];

const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Blusa LAFIT",
    price: 149, oldPrice: 199,
    img: produtoBlusa,
    badge: "MAIS VENDIDO",
    desc: "Blusa LAFIT em cor única, com composição visual creme, areia, azul LAFIT e coral. Leve, premium e pronta para treino ou uso diário.",
    colors: UNIQUE_LAFIT_COLOR,
  },
  {
    id: "p2",
    name: "Top LAFIT",
    price: 159, oldPrice: 189,
    img: catTopAsset.url,
    badge: "ESTOQUE LIMITADO",
    desc: "Top com sustentação confortável e visual alinhado à cor única LAFIT: creme, areia, azul LAFIT e coral.",
    colors: UNIQUE_LAFIT_COLOR,
  },
  {
    id: "p3",
    name: "Short LAFIT",
    price: 119,
    img: catShortAsset.url,
    badge: "MAIS VENDIDO",
    desc: "Short de treino em cor única LAFIT, pensado para conforto, mobilidade e identidade visual da marca.",
    colors: UNIQUE_LAFIT_COLOR,
  },
];

const SIZES = ["P", "M", "G", "GG"] as const;

function ProductCard({ p, onClick }: { p: Product; onClick: () => void }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="group cursor-pointer rounded-3xl bg-white p-3 shadow-[var(--shadow-soft)] flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--cream)]">
        {p.badge && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-[var(--coral)] px-2.5 py-1 text-[10px] font-bold tracking-wider text-white">
            {p.badge}
          </span>
        )}
        {p.oldPrice && (
          <span className="absolute top-3 right-3 z-10 rounded-full bg-[var(--ink)] px-2.5 py-1 text-[10px] font-bold tracking-wider text-white">
            -{Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)}%
          </span>
        )}
        <img src={p.img} alt={p.name} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
          <span className="block w-full text-center rounded-full bg-white/95 backdrop-blur py-2 text-xs font-semibold text-[var(--primary)] shadow-md">
            Ver detalhes
          </span>
        </div>
      </div>
      <div className="p-3 pt-4 flex-1 flex flex-col">
        <h3 className="text-base font-semibold font-sans">{p.name}</h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-display text-xl text-[var(--primary)]">R$ {p.price}</span>
          {p.oldPrice && <span className="text-xs text-foreground/40 line-through">R$ {p.oldPrice}</span>}
        </div>
      </div>
    </motion.article>
  );
}

function ProductModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const [size, setSize] = useState<string>("M");
  const [color, setColor] = useState<string>(product?.colors[0]?.name ?? "");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setSize("M");
      setColor(product.colors[0]?.name ?? "");
      setQty(1);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [product]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-[var(--ink)]/70 backdrop-blur-md" />

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.4, ease }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-auto bg-[var(--cream)] rounded-[1.75rem] shadow-2xl grid md:grid-cols-2"
          >
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="absolute top-4 right-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-white/90 backdrop-blur shadow-md hover:bg-[var(--coral)] hover:text-white transition-colors"
            >
              <X className="size-5" />
            </button>

            <div className="relative bg-white">
              <img src={product.img} alt={product.name} className="w-full h-full max-h-[60vh] md:max-h-none object-cover aspect-[4/5]" />
              {product.badge && (
                <span className="absolute top-4 left-4 rounded-full bg-[var(--coral)] px-3 py-1 text-[10px] font-bold tracking-wider text-white">
                  {product.badge}
                </span>
              )}
            </div>

            <div className="p-7 md:p-10 flex flex-col">
              <p className="text-[10px] font-semibold tracking-[0.3em] text-[var(--coral)]">LAFIT • PERFORMANCE 2026</p>
              <h3 className="mt-2 font-display text-3xl md:text-4xl leading-tight">{product.name}</h3>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-display text-3xl text-[var(--primary)]">R$ {product.price}</span>
                {product.oldPrice && <span className="text-sm text-foreground/40 line-through">R$ {product.oldPrice}</span>}
              </div>
              <p className="mt-5 text-sm text-foreground/70 leading-relaxed">{product.desc}</p>

              <div className="mt-6">
                <p className="text-xs font-semibold tracking-widest text-foreground/60 uppercase">Tamanho</p>
                <div className="mt-3 flex gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`size-11 rounded-xl border text-sm font-bold transition-all ${
                        size === s
                          ? "border-[var(--primary)] bg-[var(--primary)] text-white"
                          : "border-[var(--ink)]/15 bg-white text-foreground hover:border-[var(--primary)]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold tracking-widest text-foreground/60 uppercase">
                  Cor: <span className="text-foreground">{color}</span>
                </p>
                <div className="mt-3 flex gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setColor(c.name)}
                      aria-label={c.name}
                      className={`size-9 rounded-full border-2 transition-all ${color === c.name ? "border-[var(--primary)] scale-110" : "border-white"}`}
                      style={{ background: c.hex, boxShadow: "0 0 0 1px rgba(0,0,0,0.08)" }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold tracking-widest text-foreground/60 uppercase">Quantidade</p>
                <div className="mt-3 inline-flex items-center rounded-full border border-[var(--ink)]/15 bg-white">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="size-10 inline-flex items-center justify-center text-foreground/70 hover:text-[var(--coral)]">
                    <Minus className="size-4" />
                  </button>
                  <span className="w-10 text-center font-semibold">{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} className="size-10 inline-flex items-center justify-center text-foreground/70 hover:text-[var(--coral)]">
                    <Plus className="size-4" />
                  </button>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button className="flex-1 group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 py-4 text-sm font-bold text-white shadow-[var(--shadow-glow)] transition-all hover:bg-[var(--coral)] hover:shadow-[var(--shadow-coral)]">
                  <ShoppingBag className="size-4" /> Comprar Agora
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button onClick={onClose} className="inline-flex items-center justify-center rounded-full border border-[var(--ink)]/15 bg-white px-6 py-4 text-sm font-semibold text-foreground hover:border-[var(--primary)]">
                  Fechar
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProductGrid({ id, title, eyebrow, accent, items }: { id: string; title: string; eyebrow: string; accent: string; items: Product[] }) {
  const [active, setActive] = useState<Product | null>(null);
  return (
    <section id={id} className="py-24 md:py-32 bg-gradient-to-b from-transparent to-[var(--sand)]/60">
      <div className="container-x">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="max-w-2xl">
          <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.25em] text-[var(--coral)]">{eyebrow}</motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 text-4xl md:text-5xl text-balance">
            {title} <span className="text-[var(--primary)]">{accent}</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-3 text-foreground/65">
            Toque em qualquer peça para ver detalhes. Todas seguem a cor única LAFIT: creme, areia, azul e coral.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger} className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 max-w-5xl mx-auto">
          {items.map((p) => <ProductCard key={p.id} p={p} onClick={() => setActive(p)} />)}
        </motion.div>
      </div>

      <ProductModal product={active} onClose={() => setActive(null)} />
    </section>
  );
}

/* ---------------- Impact banner ---------------- */
function ImpactBanner() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-[var(--primary)] p-10 md:p-20 text-center text-white shadow-[var(--shadow-glow)]"
        >
          <div aria-hidden className="absolute -top-32 -right-32 size-[480px] rounded-full bg-[var(--coral)]/40 blur-3xl" />
          <div aria-hidden className="absolute -bottom-32 -left-32 size-[480px] rounded-full bg-white/10 blur-3xl" />
          <div aria-hidden className="absolute top-10 left-10 size-24 rounded-[55%_45%_60%_40%] border-2 border-white/15 hidden md:block" />

          <p className="text-xs font-semibold tracking-[0.3em] text-[var(--cream)]/80 relative">MANIFESTO LAFIT</p>
          <h2 className="mt-5 text-3xl md:text-5xl lg:text-6xl leading-tight text-balance relative">
            Não é apenas roupa fitness.<br />
            <span className="text-[var(--coral-soft)]">É a forma como você escolhe</span><br />
            se apresentar todos os dias.
          </h2>
          <a href="#sobre" className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[var(--primary)] transition-all hover:bg-[var(--coral)] hover:text-white relative">
            Conheça a LAFIT <ArrowRight className="size-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function About() {
  return (
    <section id="sobre" className="py-24 md:py-32">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
          <div className="absolute -top-6 -left-6 size-32 rounded-[55%_45%_60%_40%] border-[6px] border-[var(--coral)]/60 hidden md:block" />
          <div className="absolute -bottom-6 -right-6 size-40 rounded-[45%_55%_40%_60%] bg-[var(--primary)]/10 hidden md:block" />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-[#ead7bd] shadow-[var(--shadow-soft)]">
            <img
              src={sobreLafit}
              alt="Atleta LAFIT vestindo look fitness em pose de movimento"
              loading="lazy"
              className="h-full w-full object-contain object-center"
            />
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
          <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.25em] text-[var(--coral)]">SOBRE A MARCA</motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 text-4xl md:text-5xl leading-tight text-balance">
            Movimento que <span className="gradient-text">transforma.</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 text-foreground/70 leading-relaxed">
            A LAFIT nasceu para unir performance, conforto e identidade.
          </motion.p>
          <motion.p variants={fadeUp} className="mt-3 text-foreground/70 leading-relaxed">
            Nossa missão é inspirar pessoas a se movimentarem mais, treinarem melhor e
            se sentirem confiantes em cada etapa da sua evolução. Hoje somos roupa fitness.
            Amanhã, funcional na praia, studio de musculação, assessoria esportiva e um estilo de vida.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 grid grid-cols-3 gap-6 max-w-md">
            {[{ n: "BR", l: "Design" }, { n: "50+", l: "Peças" }, { n: "100%", l: "Performance" }].map((s) => (
              <div key={s.l}>
                <p className="font-display text-3xl md:text-4xl text-[var(--primary)]">{s.n}</p>
                <p className="mt-1 text-xs text-foreground/60 tracking-wider uppercase">{s.l}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Community LAFIT ---------------- */
function Community() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-[var(--sand)]/70 to-transparent">
      <div className="container-x">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="relative mx-auto max-w-3xl text-center"
        >
          <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.3em] text-[var(--coral)]">
            #SOMOSLAFIT
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-4 text-4xl md:text-6xl text-balance">
            Comunidade <span className="text-[var(--primary)]">LAFIT</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 text-base md:text-lg text-foreground/70 leading-relaxed">
            Estamos construindo uma comunidade de pessoas que acreditam no movimento,
            na disciplina e na evolução diária.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 inline-flex flex-col items-center gap-3 rounded-3xl bg-white px-10 py-8 shadow-[var(--shadow-soft)]"
          >
            <div className="flex items-center gap-1.5 text-[var(--coral)]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="size-7 md:size-8 fill-[var(--coral)]" />
              ))}
            </div>
            <p className="mt-1 text-sm md:text-base font-semibold text-foreground/80">
              Em breve, avaliações reais dos primeiros clientes LAFIT.
            </p>
            <p className="text-xs text-foreground/55">
              Faça parte da primeira geração da marca.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="#" className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--coral)]">
              <Instagram className="size-4" /> Seguir @lafitoficial
            </a>
            <a href="#" className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)]/15 bg-white px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]">
              <MessageCircle className="size-4" /> Falar no WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Instagram ---------------- */
function InstagramGrid() {
  const imgs = [ig1, ig2, ig3, ig4, ig5, ig6];
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <motion.p variants={fadeUp} className="text-xs font-semibold tracking-[0.25em] text-[var(--coral)]">@LAFITOFICIAL</motion.p>
            <motion.h2 variants={fadeUp} className="mt-3 text-4xl md:text-5xl">Acompanhe a <span className="text-[var(--primary)]">LAFIT</span></motion.h2>
          </div>
          <motion.a variants={fadeUp} href="#" className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[var(--coral)]">
            <Instagram className="size-4" /> Seguir no Instagram
          </motion.a>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger} className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {imgs.map((src, i) => (
            <motion.a variants={fadeUp} whileHover={{ scale: 0.97 }} key={i} href="#" className="group relative aspect-square overflow-hidden rounded-2xl">
              <img src={src} alt={`LAFIT instagram ${i + 1}`} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-[var(--primary)]/0 group-hover:bg-[var(--primary)]/40 transition-colors flex items-center justify-center">
                <Instagram className="size-7 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function FAQ() {
  const items = [
    { q: "Como funciona a troca?", a: "Você tem até 30 dias após o recebimento para solicitar troca ou devolução. Basta entrar em contato pelo WhatsApp e cuidamos de tudo." },
    { q: "Qual o prazo de entrega?", a: "Entregamos em todo Brasil em até 3 a 8 dias úteis, dependendo da sua região. Capitais costumam receber em até 3 dias." },
    { q: "Os produtos possuem garantia?", a: "Sim. Todas as peças LAFIT têm 90 dias de garantia contra defeitos de fabricação." },
    { q: "Como escolher meu tamanho?", a: "Cada produto traz uma tabela de medidas detalhada. Em caso de dúvida, fale com nosso time pelo WhatsApp para uma indicação personalizada." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 md:py-32">
      <div className="container-x grid lg:grid-cols-[1fr_1.5fr] gap-12">
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-[var(--coral)]">PERGUNTAS FREQUENTES</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Tudo o que você precisa <span className="gradient-text">saber.</span></h2>
          <p className="mt-5 text-foreground/65">Não achou sua resposta? Fale com a gente pelo WhatsApp.</p>
        </div>

        <div className="space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <motion.div key={it.q} layout className="rounded-2xl bg-white shadow-[var(--shadow-soft)] overflow-hidden">
                <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left">
                  <span className="font-display text-base md:text-lg font-bold">{it.q}</span>
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)] shrink-0">
                    {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                  </span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-5 md:px-6 pb-5 md:pb-6 text-foreground/70 leading-relaxed">{it.a}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Brand Showcase ---------------- */
function BrandShowcase() {
  return (
    <section className="py-24 md:py-32 overflow-hidden">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease }}
          className="relative rounded-[2rem] bg-[linear-gradient(135deg,#fff4e8_0%,#fffaf0_42%,#e7f4f6_100%)] p-8 md:p-12 shadow-[0_24px_80px_rgba(27,94,120,0.16)] text-left overflow-hidden border border-white/70"
        >
          <div aria-hidden className="absolute -top-24 -left-24 size-[360px] rounded-full bg-[var(--coral)]/24 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 -right-24 size-[360px] rounded-full bg-[var(--primary)]/24 blur-3xl" />
          <div aria-hidden className="absolute right-8 top-8 hidden h-28 w-28 rounded-[38%_62%_45%_55%] border-[10px] border-[var(--coral)]/30 md:block" />
          <div aria-hidden className="absolute bottom-10 right-20 hidden h-20 w-20 rounded-full bg-[var(--primary)]/14 md:block" />

          <p className="relative inline-flex rounded-full bg-white/70 px-4 py-2 text-xs font-bold tracking-[0.35em] text-[var(--coral)] shadow-sm">A MARCA</p>
          <img
            src={logo}
            alt="LAFIT"
            className="relative mt-5 h-16 md:h-20 w-auto object-contain"
          />
          <h2 className="relative mt-8 max-w-3xl text-3xl md:text-5xl leading-tight text-balance">
            Performance com identidade brasileira.
          </h2>
          <p className="relative mt-5 max-w-2xl text-base md:text-lg text-foreground/70 leading-relaxed">
            Performance. Movimento. Evolução. Bem-vindo à nova geração fitness brasileira.
          </p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <span className="h-3 w-12 rounded-full bg-[#1b5e78]" />
            <span className="h-3 w-12 rounded-full bg-[#f57252]" />
            <span className="h-3 w-12 rounded-full bg-[#f6eee1] ring-1 ring-black/5" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Final CTA ---------------- */
function FinalCTA() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] p-10 md:p-20 text-center text-white shadow-[var(--shadow-glow)]"
          style={{ background: "var(--gradient-cta)" }}
        >
          <div aria-hidden className="absolute -top-32 -left-32 size-[400px] rounded-full bg-white/10 blur-3xl" />
          <div aria-hidden className="absolute -bottom-32 -right-32 size-[400px] rounded-full bg-white/10 blur-3xl" />
          <h2 className="text-4xl md:text-6xl leading-tight text-balance relative">Pronto para elevar<br />seu treino?</h2>
          <p className="mt-5 text-white/90 max-w-xl mx-auto relative">Vista sua melhor versão com a LAFIT.</p>
          <a href="#mais-vendidos" className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-10 py-5 font-display text-base md:text-lg font-extrabold text-[var(--primary)] tracking-wider transition-all hover:scale-105 hover:bg-[var(--ink)] hover:text-white relative">
            COMPRAR AGORA <ArrowRight className="size-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-cream/80 pt-20 pb-10">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-14 border-b border-white/10">
          <div className="text-left">
            <img
              src={logo}
              alt="LAFIT"
              className="h-14 md:h-16 w-auto object-contain"
            />
            <p className="mt-5 text-sm leading-relaxed text-white/60 max-w-md">
              Performance, movimento, evolução. Roupas fitness premium feitas no Brasil para quem leva o treino a sério.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#" className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[var(--coral)] px-5 py-2.5 text-sm font-semibold text-white transition-colors">
              <Instagram className="size-4" /> Instagram
            </a>
            <a href="#" className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[var(--coral)] px-5 py-2.5 text-sm font-semibold text-white transition-colors">
              <MessageCircle className="size-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-10 pt-12">
          <div>
            <h4 className="text-white text-sm font-bold tracking-widest uppercase">Navegação</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              {[
                { l: "Início", h: "#inicio" },
                { l: "Mais Vendidos", h: "#mais-vendidos" },
                { l: "Sobre", h: "#sobre" },
              ].map((l) => (
                <li key={l.l}><a href={l.h} className="hover:text-[var(--coral)] transition-colors">{l.l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-bold tracking-widest uppercase">Redes Sociais</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              <li><a href="#" className="inline-flex items-center gap-2 hover:text-[var(--coral)] transition-colors"><Instagram className="size-4" /> Instagram</a></li>
              <li><a href="#" className="inline-flex items-center gap-2 hover:text-[var(--coral)] transition-colors"><MessageCircle className="size-4" /> WhatsApp</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-bold tracking-widest uppercase">Institucional</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              <li><a href="#" className="hover:text-[var(--coral)] transition-colors">Política de Trocas</a></li>
              <li><a href="#" className="hover:text-[var(--coral)] transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-[var(--coral)] transition-colors">Termos de Uso</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} LAFIT. Todos os direitos reservados.</p>
          <p>Feito com movimento e disciplina.</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Page ---------------- */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--cream)] text-foreground overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <ProductGrid id="mais-vendidos" eyebrow="LINHA LIMITADA LAFIT" title="Mais" accent="Vendidos" items={PRODUCTS} />
        <ImpactBanner />
        <About />
        <Community />
        <InstagramGrid />
        <FAQ />
        <BrandShowcase />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
