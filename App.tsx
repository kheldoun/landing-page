import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  AnimatePresence,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  Star,
  Shield,
  Leaf,
  Truck,
  Sparkles,
  Check,
  ChevronDown,
  ChevronUp,
  Mail,
  MapPin,
  Heart,
  Award,
} from "lucide-react";
import { cn } from "./utils/cn";

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easeOutExpo },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

function AnimatedSection({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, delay, ease: easeOutExpo },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { label: "Collection", href: "#collection" },
  { label: "Why Al-Qaysar", href: "#features" },
  { label: "Benefits", href: "#benefits" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const FEATURES = [
  {
    icon: Shield,
    title: "Modesty, Engineered",
    description:
      "Every silhouette is designed to drape with dignified ease—no compromise on coverage, no sacrifice on style.",
  },
  {
    icon: Leaf,
    title: "Premium Natural Fabrics",
    description:
      "Breathable cottons, crisp linens, and soft blends sourced for all-day comfort in any climate.",
  },
  {
    icon: Sparkles,
    title: "Quiet Detailing",
    description:
      "Minimal stitching, concealed pockets, and refined finishes that speak only when looked at closely.",
  },
  {
    icon: Truck,
    title: "Global, Hassle-Free Shipping",
    description:
      "Fast tracked delivery worldwide with easy returns, because confidence shouldn't wait.",
  },
];

const PRODUCTS = [
  {
    name: "The Essential Thobe",
    tag: "Best Seller",
    price: "$89",
    color: "Sand",
    desc: "Clean lines, breathable cotton, everyday presence.",
  },
  {
    name: "The Signature Thobe",
    tag: "Premium",
    price: "$139",
    color: "Charcoal",
    desc: "Tailored fit with concealed details and luxe finish.",
  },
  {
    name: "The Linen Qamis",
    tag: "Summer Edit",
    price: "$119",
    color: "Olive",
    desc: "Lightweight linen built for warm days and cool evenings.",
  },
  {
    name: "The Executive Set",
    tag: "Limited",
    price: "$199",
    color: "Midnight",
    desc: "Thobe, trousers, and jacket-inspired outer layer.",
  },
];

const BENEFITS = [
  {
    title: "Presence Without Noise",
    body: "Our pieces are designed to be noticed for their restraint. No loud logos. No flashy trims. Just refined construction that commands quiet respect.",
  },
  {
    title: "From Mosque to Meeting",
    body: "Transition seamlessly between prayer, work, and social life. Al-Qaysar garments are cut to feel appropriate everywhere you show up.",
  },
  {
    title: "Built to Last",
    body: "Reinforced seams, color-fast dyes, and fabric that softens with age. This is menswear you buy once and wear for years.",
  },
  {
    title: "Modesty Meets Movement",
    body: "Generous yet structured cuts allow full range of motion. Bow, walk, sit, and stand with comfort and confidence.",
  },
];

const TESTIMONIALS = [
  {
    name: "Yusuf A.",
    role: "Engineer, Toronto",
    quote:
      "Finally a brand that understands I want to look sharp without standing out for the wrong reasons. The fabric feels expensive.",
    rating: 5,
  },
  {
    name: "Omar K.",
    role: "Designer, London",
    quote:
      "The cut is immaculate. I wear my Al-Qaysar thobe to client meetings and Friday prayers. It works for both.",
    rating: 5,
  },
  {
    name: "Ibrahim M.",
    role: "Student, Kuala Lumpur",
    quote:
      "Premium quality at a fair price. The packaging alone made me feel like I bought something meaningful.",
    rating: 5,
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "$89",
    desc: "Perfect for your first Al-Qaysar piece.",
    features: ["1 Essential Thobe", "Standard Packaging", "Free Shipping", "30-Day Returns"],
    cta: "Shop Essential",
    highlighted: false,
  },
  {
    name: "Curated",
    price: "$149",
    desc: "Our most popular choice for daily rotation.",
    features: [
      "1 Signature Thobe",
      "1 Linen Qamis",
      "Premium Gift Box",
      "Free Express Shipping",
      "Priority Support",
    ],
    cta: "Build My Wardrobe",
    highlighted: true,
  },
  {
    name: "Complete",
    price: "$249",
    desc: "The full modern modest wardrobe.",
    features: [
      "2 Signature Thobes",
      "1 Linen Qamis",
      "Trousers & Accessories",
      "Luxury Packaging",
      "Personal Styling Note",
      "Lifetime Care Guide",
    ],
    cta: "Go Complete",
    highlighted: false,
  },
];

const FAQS = [
  {
    q: "What makes Al-Qaysar different from other thobe brands?",
    a: "We design for the modern Muslim man—tailored silhouettes, premium natural fabrics, and quiet details that feel current without ever compromising modesty.",
  },
  {
    q: "How do I choose the right size?",
    a: "Each product page includes a detailed size guide with measurements. Our fits are relaxed yet structured; size down for a sharper silhouette or up for more drape.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes. We ship worldwide with tracked delivery. Most orders arrive within 5–10 business days depending on your location.",
  },
  {
    q: "What is your return policy?",
    a: "We offer a 30-day hassle-free return policy on unworn items with original tags attached. Your confidence matters to us.",
  },
  {
    q: "Are your fabrics suitable for hot climates?",
    a: "Absolutely. We prioritize breathable cottons and linens, and avoid heavy synthetics. Our Summer Edit is specifically designed for warm weather.",
  },
];

/* ------------------------------------------------------------------ */
/*  Components                                                         */
/* ------------------------------------------------------------------ */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500",
          scrolled
            ? "glass rounded-full shadow-lg shadow-charcoal-900/5"
            : "bg-transparent"
        )}
      >
        <a href="#" className="flex items-center gap-2 group" aria-label="Al-Qaysar home">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal-950 text-gold-400">
            <span className="font-serif text-lg font-semibold">ق</span>
          </div>
          <span className="text-lg font-semibold tracking-tight text-charcoal-950">
            Al-Qaysar
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative text-sm font-medium text-charcoal-700 transition-colors hover:text-charcoal-950"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold-500 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="#collection"
            className="btn-shine rounded-full bg-charcoal-950 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-charcoal-900/20 transition-transform hover:scale-[1.02]"
          >
            Shop Collection
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal-100 text-charcoal-800 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="glass absolute left-4 right-4 top-full mt-3 rounded-3xl p-6 shadow-xl md:hidden"
          >
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-base font-medium text-charcoal-800"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#collection"
              onClick={() => setMobileOpen(false)}
              className="mt-6 block w-full rounded-full bg-charcoal-950 py-3 text-center text-sm font-medium text-white"
            >
              Shop Collection
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 pb-20 md:px-12"
    >
      {/* Ambient orbs */}
      <div className="orb -left-32 top-1/4 h-80 w-80 bg-gold-300" />
      <div className="orb -right-20 bottom-0 h-96 w-96 bg-sand-400" />
      <div className="orb left-1/3 top-1/2 h-64 w-64 bg-charcoal-200" />

      {/* Abstract garment visual */}
      <motion.div
        style={{ y, opacity }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-30 md:opacity-40"
      >
        <div className="relative h-[120%] w-full max-w-2xl">
          <div className="absolute top-1/2 left-1/2 h-[520px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-t-[180px] rounded-b-[40px] bg-gradient-to-b from-charcoal-100 to-sand-200 shadow-2xl" />
          <div className="absolute top-1/2 left-1/2 h-[480px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-t-[160px] rounded-b-[32px] bg-gradient-to-b from-sand-100 to-white" />
          <div className="absolute top-[18%] left-1/2 h-16 w-24 -translate-x-1/2 rounded-full bg-charcoal-950/5 blur-xl" />
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-2xl"
        >
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-charcoal-200 bg-white/60 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-gold-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-charcoal-700">
              New Season Collection
            </span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mb-4 font-serif text-2xl text-charcoal-400 md:text-3xl"
            dir="rtl"
          >
            القيصر
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-serif text-5xl font-medium leading-[1.1] tracking-tight text-charcoal-950 md:text-6xl lg:text-7xl"
          >
            Modest wear for men who want{" "}
            <span className="text-gradient">presence without noise.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-lg text-lg leading-relaxed text-charcoal-600 md:text-xl"
          >
            Al-Qaysar crafts modern thobes and qamis for the Muslim man who moves
            with purpose—refined, confident, and quietly unforgettable.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#collection"
              className="btn-shine group inline-flex items-center gap-2 rounded-full bg-charcoal-950 px-7 py-3.5 text-base font-medium text-white shadow-xl shadow-charcoal-900/20 transition-transform hover:scale-[1.02]"
            >
              Explore the Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-charcoal-300 bg-white/60 px-7 py-3.5 text-base font-medium text-charcoal-800 backdrop-blur-sm transition-colors hover:border-charcoal-400"
            >
              Why Al-Qaysar
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-12 flex items-center gap-6 text-sm text-charcoal-500"
          >
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-gold-600" />
              <span>Ethically crafted</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-gold-600" />
              <span>Worldwide shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-gold-600" />
              <span>30-day returns</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: easeOutExpo }}
          className="relative hidden lg:block"
        >
          <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sand-200 via-white to-charcoal-100 p-3 shadow-2xl shadow-charcoal-900/10">
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-sand-50 to-sand-100">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="h-[420px] w-[260px] rounded-t-[140px] rounded-b-[36px] bg-gradient-to-b from-charcoal-950 to-charcoal-800 shadow-2xl" />
                  <div className="absolute top-4 left-1/2 h-3 w-24 -translate-x-1/2 rounded-full bg-white/10" />
                  <div className="absolute top-24 -left-8 h-32 w-8 rounded-l-2xl bg-charcoal-900" />
                  <div className="absolute top-24 -right-8 h-32 w-8 rounded-r-2xl bg-charcoal-900" />
                </div>
              </div>
              <div className="absolute bottom-8 left-8 right-8 rounded-2xl glass-dark p-4 text-white">
                <p className="text-xs font-medium uppercase tracking-widest text-gold-400">
                  The Signature Thobe
                </p>
                <p className="mt-1 text-sm text-white/80">Designed in London. Worn worldwide.</p>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 top-1/4 rounded-2xl glass p-4 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                <Star className="h-5 w-5 fill-current" />
              </div>
              <div>
                <p className="text-sm font-semibold text-charcoal-950">4.9 / 5</p>
                <p className="text-xs text-charcoal-500">2,000+ reviews</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section className="border-y border-charcoal-200 bg-white/50 py-10">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <AnimatedSection>
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <p className="text-center text-sm font-medium uppercase tracking-widest text-charcoal-500 md:text-left">
              Trusted by men in 40+ countries
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {["United States", "United Kingdom", "UAE", "Canada", "Saudi Arabia", "Malaysia"].map(
                (country) => (
                  <span
                    key={country}
                    className="text-sm font-medium text-charcoal-400 transition-colors hover:text-charcoal-700"
                  >
                    {country}
                  </span>
                )
              )}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <AnimatedSection className="mb-16 text-center md:mb-20">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
            Why Al-Qaysar
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl font-medium tracking-tight text-charcoal-950 md:text-5xl">
            Designed for the man who leads without asking for attention.
          </h2>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {FEATURES.map((feature) => (
            <motion.div
              key={feature.title}
              variants={scaleIn}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group rounded-3xl border border-charcoal-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-sand-100 text-gold-600 transition-colors group-hover:bg-charcoal-950 group-hover:text-gold-400">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-charcoal-950">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProductShowcase() {
  const textureStyle: React.CSSProperties = {
    backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
    backgroundSize: "32px 32px",
  };

  return (
    <section id="collection" className="relative bg-charcoal-950 py-24 text-white md:py-32">
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={textureStyle} />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <AnimatedSection className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              The Collection
            </span>
            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight md:text-5xl">
              Pieces that speak softly.
            </h2>
          </div>
          <a
            href="#pricing"
            className="group inline-flex items-center gap-2 text-sm font-medium text-gold-400 transition-colors hover:text-gold-300"
          >
            View all pieces
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PRODUCTS.map((product) => (
            <motion.div
              key={product.name}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl bg-charcoal-900 transition-all hover:shadow-2xl hover:shadow-gold-500/10"
            >
              <div className="aspect-[3/4] overflow-hidden bg-gradient-to-b from-charcoal-800 to-charcoal-900 p-6">
                <div className="relative mx-auto h-full w-4/5">
                  <div className="absolute inset-x-0 top-8 bottom-4 mx-auto w-full rounded-t-[100px] rounded-b-3xl bg-gradient-to-b from-sand-200 to-sand-400 shadow-2xl" />
                  <div className="absolute top-16 left-1/2 h-4 w-20 -translate-x-1/2 rounded-full bg-white/20" />
                  <div className="absolute top-28 -left-4 h-24 w-6 rounded-l-xl bg-charcoal-900/20" />
                  <div className="absolute top-28 -right-4 h-24 w-6 rounded-r-xl bg-charcoal-900/20" />
                </div>
              </div>

              <div className="absolute top-4 left-4 rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold text-charcoal-950">
                {product.tag}
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-white">{product.name}</h3>
                    <p className="mt-1 text-sm text-charcoal-400">{product.desc}</p>
                  </div>
                  <span className="text-lg font-semibold text-gold-400">{product.price}</span>
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs text-charcoal-500">{product.color}</span>
                  <button className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-charcoal-950 transition-colors hover:bg-gold-300">
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section id="benefits" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <AnimatedSection>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sand-200 via-white to-charcoal-100 p-3 shadow-2xl">
                <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-charcoal-100 to-sand-50">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="h-[360px] w-[220px] rounded-t-[120px] rounded-b-[30px] bg-gradient-to-b from-charcoal-900 to-charcoal-950 shadow-2xl" />
                      <div className="absolute top-4 left-1/2 h-3 w-20 -translate-x-1/2 rounded-full bg-white/10" />
                      <div className="absolute top-20 -left-6 h-28 w-6 rounded-l-xl bg-charcoal-950" />
                      <div className="absolute top-20 -right-6 h-28 w-6 rounded-r-xl bg-charcoal-950" />
                    </div>
                  </div>
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 rounded-2xl glass p-5 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal-950 text-gold-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-charcoal-950">Premium Craft</p>
                    <p className="text-xs text-charcoal-500">Since 2019</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>

          <div>
            <AnimatedSection>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                The Al-Qaysar Difference
              </span>
              <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-charcoal-950 md:text-5xl">
                Built for presence. Designed for purpose.
              </h2>
            </AnimatedSection>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="mt-12 space-y-8"
            >
              {BENEFITS.map((benefit, i) => (
                <motion.div
                  key={benefit.title}
                  variants={fadeUp}
                  className="group flex gap-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-charcoal-200 bg-white text-gold-600 transition-colors group-hover:border-gold-500 group-hover:bg-gold-50">
                    <span className="text-sm font-bold">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-charcoal-950">{benefit.title}</h3>
                    <p className="mt-2 leading-relaxed text-charcoal-600">{benefit.body}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-sand-100 py-24 md:py-32">
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-gold-200/40 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-charcoal-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <AnimatedSection className="mb-16 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
            Testimonials
          </span>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-charcoal-950 md:text-5xl">
            What our brothers say.
          </h2>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid gap-6 md:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.name}
              variants={scaleIn}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-white/60 bg-white/80 p-8 shadow-sm backdrop-blur-sm transition-shadow hover:shadow-xl"
            >
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
              <p className="mt-5 text-lg leading-relaxed text-charcoal-800">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal-200 font-semibold text-charcoal-700">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-charcoal-950">{t.name}</p>
                  <p className="text-xs text-charcoal-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <AnimatedSection className="mb-16 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
            Build Your Wardrobe
          </span>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-charcoal-950 md:text-5xl">
            Simple pricing. Premium results.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-charcoal-600">
            Choose the package that fits your lifestyle. Every set includes our signature care guide and packaging.
          </p>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid gap-6 lg:grid-cols-3"
        >
          {PRICING.map((plan) => (
            <motion.div
              key={plan.name}
              variants={scaleIn}
              whileHover={{ y: -8 }}
              className={cn(
                "relative flex flex-col rounded-3xl p-8 transition-shadow hover:shadow-2xl",
                plan.highlighted
                  ? "border-2 border-gold-500 bg-charcoal-950 text-white shadow-xl shadow-gold-500/10"
                  : "border border-charcoal-200 bg-white"
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gold-500 px-4 py-1 text-xs font-bold text-charcoal-950">
                  Most Popular
                </div>
              )}
              <h3 className={cn("text-lg font-semibold", plan.highlighted ? "text-white" : "text-charcoal-950")}>
                {plan.name}
              </h3>
              <p className={cn("mt-2 text-sm", plan.highlighted ? "text-charcoal-300" : "text-charcoal-500")}>
                {plan.desc}
              </p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className={cn("text-4xl font-semibold", plan.highlighted ? "text-white" : "text-charcoal-950")}>
                  {plan.price}
                </span>
                <span className={plan.highlighted ? "text-charcoal-400" : "text-charcoal-500"}>/one-time</span>
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className={cn("h-5 w-5 shrink-0", plan.highlighted ? "text-gold-400" : "text-gold-600")} />
                    <span className={plan.highlighted ? "text-charcoal-200" : "text-charcoal-700"}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={cn(
                  "mt-auto rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.02]",
                  plan.highlighted
                    ? "bg-gold-500 text-charcoal-950 hover:bg-gold-400"
                    : "bg-charcoal-950 text-white hover:bg-charcoal-800"
                )}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-charcoal-950 py-24 text-white md:py-32">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <AnimatedSection className="mb-16 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-400">
            FAQ
          </span>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight md:text-5xl">
            Questions, answered.
          </h2>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="space-y-4"
        >
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between p-6 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="pr-4 font-medium">{faq.q}</span>
                {openIndex === i ? (
                  <ChevronUp className="h-5 w-5 shrink-0 text-gold-400" />
                ) : (
                  <ChevronDown className="h-5 w-5 shrink-0 text-charcoal-400" />
                )}
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: easeOutExpo }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 leading-relaxed text-charcoal-300">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-sand-100 via-white to-sand-200" />
      <div className="absolute top-0 right-0 h-[500px] w-[500px] translate-x-1/3 -translate-y-1/3 rounded-full bg-gold-200/50 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-[500px] w-[500px] -translate-x-1/3 translate-y-1/3 rounded-full bg-charcoal-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6 text-center md:px-12">
        <AnimatedSection>
          <span className="inline-flex items-center gap-2 rounded-full border border-charcoal-200 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-charcoal-700">
            <Heart className="h-3.5 w-3.5 text-gold-600" />
            Join 10,000+ brothers worldwide
          </span>
          <h2 className="mt-6 font-serif text-4xl font-medium tracking-tight text-charcoal-950 md:text-6xl">
            Step into presence.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-charcoal-600">
            Your wardrobe should reflect your values. Discover modest menswear that helps you show up with quiet confidence.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#collection"
              className="btn-shine inline-flex items-center gap-2 rounded-full bg-charcoal-950 px-8 py-4 text-base font-medium text-white shadow-xl shadow-charcoal-900/20 transition-transform hover:scale-[1.02]"
            >
              Shop the Collection
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-charcoal-300 bg-white/60 px-8 py-4 text-base font-medium text-charcoal-800 backdrop-blur-sm transition-colors hover:border-charcoal-400"
            >
              Learn More
            </a>
          </div>
          <p className="mt-6 text-sm text-charcoal-500">
            Free shipping on orders over $120. 30-day returns.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-charcoal-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#" className="flex items-center gap-2" aria-label="Al-Qaysar home">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal-950 text-gold-400">
                <span className="font-serif text-lg font-semibold">ق</span>
              </div>
              <span className="text-lg font-semibold tracking-tight text-charcoal-950">
                Al-Qaysar
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-charcoal-500">
              Modern modest wear for the Muslim man who leads with presence, humility, and purpose.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                <svg key="ig" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>,
                <svg key="tw" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
                <svg key="fb" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>,
              ].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal-200 text-charcoal-600 transition-colors hover:border-gold-500 hover:text-gold-600"
                  aria-label="Social link"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-charcoal-950">Shop</h4>
            <ul className="mt-4 space-y-3 text-sm text-charcoal-600">
              {["Essential Thobe", "Signature Thobe", "Linen Qamis", "Executive Set", "Gift Cards"].map(
                (item) => (
                  <li key={item}>
                    <a href="#collection" className="transition-colors hover:text-charcoal-950">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-charcoal-950">Company</h4>
            <ul className="mt-4 space-y-3 text-sm text-charcoal-600">
              {["Our Story", "Sustainability", "Careers", "Press", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="transition-colors hover:text-charcoal-950">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-charcoal-950">Stay Updated</h4>
            <p className="mt-4 text-sm text-charcoal-500">
              New drops, styling tips, and exclusive offers delivered to your inbox.
            </p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 rounded-full border border-charcoal-200 bg-sand-50 px-4 py-2.5 text-sm outline-none transition-colors focus:border-gold-500"
              />
              <button
                type="submit"
                className="rounded-full bg-charcoal-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-charcoal-800"
              >
                Join
              </button>
            </form>
            <div className="mt-6 space-y-2 text-sm text-charcoal-500">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>hello@alqaysar.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>London, United Kingdom</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-charcoal-100 pt-8 md:flex-row">
          <p className="text-xs text-charcoal-400">
            © {new Date().getFullYear()} Al-Qaysar. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-charcoal-400">
            <a href="#" className="transition-colors hover:text-charcoal-700">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-charcoal-700">Terms of Service</a>
            <a href="#" className="transition-colors hover:text-charcoal-700">Shipping & Returns</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  return (
    <div className="min-h-screen bg-sand-50 text-charcoal-900">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <ProductShowcase />
        <Benefits />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
