import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import bridal from "@/assets/gallery/bridal-portrait.jpg";
import wedding from "@/assets/gallery/wedding-arch.jpg";
import becca from "@/assets/gallery/portrait-becca.jpg";
import davidoField from "@/assets/gallery/davido-field.jpg";
import davidoLake from "@/assets/gallery/davido-lake.jpg";
import portrait6 from "@/assets/gallery/portrait-6.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chris Ogunsola — Abuja Portrait, Headshot & Wedding Photographer" },
      {
        name: "description",
        content:
          "Chris Ogunsola is an Abuja-based photographer crafting cinematic portraits, corporate headshots and wedding stories for discerning clients across Nigeria and beyond.",
      },
      { property: "og:title", content: "Chris Ogunsola — Photographer, Abuja" },
      {
        property: "og:description",
        content:
          "Cinematic portraits, corporate headshots, and wedding films from Abuja's most quietly precise lens.",
      },
      { property: "og:image", content: bridal },
      { name: "twitter:image", content: bridal },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12">
        <Link to="/" className="group flex items-baseline gap-2">
          <span className="font-serif text-xl tracking-wide text-foreground">
            Chris Ogunsola
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:inline">
            Photographer
          </span>
        </Link>
        <nav className="hidden items-center gap-10 text-[11px] uppercase tracking-[0.28em] text-muted-foreground md:flex">
          <a href="#work" className="transition-colors hover:text-foreground">Work</a>
          <a href="#services" className="transition-colors hover:text-foreground">Services</a>
          <a href="#journal" className="transition-colors hover:text-foreground">Journal</a>
          <a href="#about" className="transition-colors hover:text-foreground">About</a>
        </nav>
        <a
          href="#contact"
          className="group relative inline-flex items-center gap-2 border border-primary/40 px-5 py-2.5 text-[11px] uppercase tracking-[0.28em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Enquire
          <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </a>
      </div>
    </header>
  );
};

const Hero = () => (
  <section className="relative min-h-screen w-full overflow-hidden">
    <div className="absolute inset-0">
      <img
        src={bridal}
        alt="Bridal portrait by Chris Ogunsola"
        className="h-full w-full object-cover object-[center_30%]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-transparent" />
    </div>

    <div className="relative z-10 mx-auto flex min-h-screen max-w-[1600px] flex-col justify-end px-6 pb-20 pt-40 md:px-12 md:pb-28">
      <div className="mb-8 flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-primary">
        <span className="h-px w-12 bg-primary/60" />
        Est. Abuja · Nigeria
      </div>
      <h1 className="font-serif text-[14vw] leading-[0.88] tracking-[-0.02em] text-foreground md:text-[7.5rem] lg:text-[9.5rem]">
        Light, held
        <br />
        <span className="italic text-primary/90">carefully.</span>
      </h1>
      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Chris Ogunsola is a portrait, headshot and wedding photographer based
          in Abuja — making quiet, considered images for people who want to be
          seen, not staged.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="#work"
            className="inline-flex items-center gap-3 bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.28em] text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            View the Work
          </a>
          <a
            href="#contact"
            className="text-[11px] uppercase tracking-[0.28em] text-foreground underline-offset-8 hover:underline"
          >
            Book a Session
          </a>
        </div>
      </div>
    </div>

    <div className="absolute bottom-6 right-6 z-10 hidden text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:block">
      Frame 01 / 05 — Bridal, Lagos
    </div>
  </section>
);

const Marquee = () => (
  <section className="border-y border-border/60 bg-card/40 py-8 overflow-hidden">
    <div className="flex animate-[marquee_40s_linear_infinite] whitespace-nowrap gap-16 text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex items-center gap-16">
          <span>Davido</span><span className="text-primary">✦</span>
          <span>Coronation Intl. Events</span><span className="text-primary">✦</span>
          <span>Veeauty Co.</span><span className="text-primary">✦</span>
          <span>Ronald the 7th</span><span className="text-primary">✦</span>
          <span>BellaNaija Weddings</span><span className="text-primary">✦</span>
          <span>Headshots By Chris</span><span className="text-primary">✦</span>
        </div>
      ))}
    </div>
    <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
  </section>
);

const Work = () => {
  const items = [
    { src: bridal, title: "Oluchi", sub: "Bridal Portrait · 2025", span: "md:col-span-5 md:row-span-2" },
    { src: davidoLake, title: "Davido", sub: "Editorial · 5IVE Cover", span: "md:col-span-4" },
    { src: becca, title: "Becca", sub: "Studio Portrait", span: "md:col-span-3" },
    { src: wedding, title: "The Floral Arch", sub: "Wedding Day · Abuja", span: "md:col-span-4" },
    { src: davidoField, title: "Field Notes", sub: "Davido · Behind the Scenes", span: "md:col-span-3" },
  ];
  return (
    <section id="work" className="relative px-6 py-32 md:px-12 md:py-44">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 grid grid-cols-1 items-end gap-8 md:grid-cols-[auto_1fr] md:gap-20">
          <div>
            <div className="mb-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-primary">
              <span className="h-px w-10 bg-primary/60" />
              Selected Work · 2023 — 2026
            </div>
            <h2 className="font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
              A quiet archive of <span className="italic text-primary">people</span>,
              <br /> caught honestly.
            </h2>
          </div>
          <p className="max-w-md justify-self-end text-sm leading-relaxed text-muted-foreground">
            Bridals, brand portraits, editorial covers and weddings — shot on
            mixed format across Abuja, Lagos and beyond. Each frame is a small
            agreement between the subject and the room they are standing in.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:auto-rows-[22rem] md:grid-cols-12">
          {items.map((it) => (
            <figure
              key={it.title}
              className={`group relative overflow-hidden bg-card ${it.span}`}
            >
              <img
                src={it.src}
                alt={it.title}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-80" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <div className="font-serif text-2xl text-foreground">{it.title}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    {it.sub}
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  View →
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const list = [
    {
      n: "01",
      handle: "@headshotsbychris",
      title: "Corporate Headshots",
      body: "Considered, modern portraits for founders, executives, and the teams behind them. Studio or on-location, delivered with retouching that respects the face.",
      price: "From ₦350,000",
    },
    {
      n: "02",
      handle: "@chris_ogunsola",
      title: "Editorial Portraits",
      body: "Cinematic, story-led portraiture for brands, magazines and personal commissions. Lighting designed around the subject — not the other way around.",
      price: "From ₦650,000",
    },
    {
      n: "03",
      handle: "@chrisogunsolaweddings",
      title: "Weddings & Unions",
      body: "Full-day coverage with a small, quiet team. Documentary at its core, editorial in finish. A limited number of weddings accepted per season.",
      price: "From ₦2,500,000",
    },
  ];
  return (
    <section id="services" className="relative border-t border-border/60 bg-card/30 px-6 py-32 md:px-12 md:py-44">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-20 flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-primary">
          <span className="h-px w-10 bg-primary/60" />
          Practice
        </div>
        <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
          {list.map((s) => (
            <div
              key={s.n}
              className="group flex flex-col bg-background p-10 transition-colors hover:bg-card md:p-12"
            >
              <div className="mb-12 flex items-baseline justify-between">
                <span className="font-serif text-3xl text-primary">{s.n}</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  {s.handle}
                </span>
              </div>
              <h3 className="font-serif text-3xl leading-tight text-foreground md:text-4xl">
                {s.title}
              </h3>
              <p className="mt-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
              <div className="mt-12 flex items-center justify-between border-t border-border pt-6">
                <span className="text-[11px] uppercase tracking-[0.3em] text-foreground">
                  {s.price}
                </span>
                <a
                  href="#contact"
                  className="text-[11px] uppercase tracking-[0.3em] text-primary transition-transform group-hover:translate-x-1"
                >
                  Enquire →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="about" className="relative px-6 py-32 md:px-12 md:py-44">
    <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 md:grid-cols-12 md:gap-20">
      <div className="md:col-span-5">
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={becca}
            alt="Studio portrait"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-primary/20" />
        </div>
        <div className="mt-6 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span>Studio · Abuja</span>
          <span>Fig. 1</span>
        </div>
      </div>
      <div className="md:col-span-7 md:pt-16">
        <div className="mb-8 flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-primary">
          <span className="h-px w-10 bg-primary/60" />
          On the Photographer
        </div>
        <h2 className="font-serif text-4xl leading-[1.05] tracking-tight md:text-6xl">
          I make photographs the way I'd like to be remembered —{" "}
          <span className="italic text-primary">soft, certain, alive.</span>
        </h2>
        <div className="mt-10 space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>
            For nearly a decade I've made my living watching people in front of a
            lens — the small shift before a smile, the way a room of family
            holds its breath when a bride steps out, the second a CEO finally
            stops performing and just is.
          </p>
          <p>
            My work has been commissioned by artists, brides, and brands across
            Nigeria, including portraits of Davido, weddings from the country's
            most considered planners, and headshots for the boardrooms of Abuja
            and Lagos.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-3 gap-8 border-t border-border pt-10">
          <Stat n="583" label="Frames Published" />
          <Stat n="120+" label="Weddings Filmed" />
          <Stat n="4.7K" label="Followers" />
        </div>
      </div>
    </div>
  </section>
);

const Stat = ({ n, label }: { n: string; label: string }) => (
  <div>
    <div className="font-serif text-4xl text-primary md:text-5xl">{n}</div>
    <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
      {label}
    </div>
  </div>
);

const Journal = () => {
  const posts = [
    {
      tag: "Field Notes",
      title: "Photographing Davido in the long grass.",
      date: "May 2026",
      img: davidoField,
    },
    {
      tag: "Process",
      title: "Why I light bridal portraits like still life.",
      date: "March 2026",
      img: wedding,
    },
    {
      tag: "Essay",
      title: "The corporate headshot, reconsidered.",
      date: "January 2026",
      img: portrait6,
    },
  ];
  return (
    <section id="journal" className="border-y border-border/60 bg-card/30 px-6 py-32 md:px-12 md:py-44">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-primary">
              <span className="h-px w-10 bg-primary/60" />
              Journal
            </div>
            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              Notes from the <span className="italic">studio floor.</span>
            </h2>
          </div>
          <a href="#" className="text-[11px] uppercase tracking-[0.3em] text-primary hover:underline underline-offset-8">
            All Writing →
          </a>
        </div>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {posts.map((p) => (
            <article key={p.title} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="mt-6 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                <span className="text-primary">{p.tag}</span>
                <span>{p.date}</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl leading-snug text-foreground transition-colors group-hover:text-primary">
                {p.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="relative px-6 py-32 md:px-12 md:py-44">
    <div className="mx-auto max-w-[1600px]">
      <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-20">
        <div className="md:col-span-7">
          <div className="mb-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-primary">
            <span className="h-px w-10 bg-primary/60" />
            Commissions
          </div>
          <h2 className="font-serif text-5xl leading-[0.95] tracking-tight md:text-8xl">
            Let's make
            <br />
            <span className="italic text-primary">something quiet.</span>
          </h2>
          <p className="mt-10 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            Bookings open for the 2026 — 2027 season. A limited number of
            weddings and editorial commissions are accepted each year. Share a
            little about your project and I'll write back personally within two
            working days.
          </p>
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <Info label="Studio" value="Wuse II, Abuja, Nigeria" />
            <Info label="Direct" value="+234 810 962 1243" />
            <Info label="Mail" value="hello@chrisogunsola.com" />
            <Info label="Instagram" value="@chris_ogunsola" />
          </div>
        </div>
        <form className="md:col-span-5">
          <div className="space-y-px bg-border">
            <Field label="Your Name" />
            <Field label="Email" type="email" />
            <Field label="Project Type" placeholder="Wedding · Portrait · Headshot" />
            <Field label="Date / Window" placeholder="e.g. October 2026" />
            <TextArea label="Tell me about it" />
          </div>
          <button
            type="button"
            className="mt-8 inline-flex w-full items-center justify-between border border-primary bg-primary px-7 py-5 text-[11px] uppercase tracking-[0.28em] text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Send Enquiry
            <span>→</span>
          </button>
        </form>
      </div>
    </div>
  </section>
);

const Info = ({ label, value }: { label: string; value: string }) => (
  <div className="border-t border-border pt-4">
    <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
      {label}
    </div>
    <div className="mt-2 font-serif text-xl text-foreground">{value}</div>
  </div>
);

const Field = ({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) => (
  <label className="block bg-background px-6 py-5">
    <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
      {label}
    </div>
    <input
      type={type}
      placeholder={placeholder}
      className="mt-2 w-full bg-transparent font-serif text-xl text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
    />
  </label>
);

const TextArea = ({ label }: { label: string }) => (
  <label className="block bg-background px-6 py-5">
    <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
      {label}
    </div>
    <textarea
      rows={4}
      className="mt-2 w-full resize-none bg-transparent font-serif text-xl text-foreground focus:outline-none"
    />
  </label>
);

const Footer = () => (
  <footer className="border-t border-border bg-background px-6 py-14 md:px-12">
    <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
      <div>
        <div className="font-serif text-3xl">Chris Ogunsola</div>
        <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Photographer · Abuja · Est. 2017
        </div>
      </div>
      <div className="flex flex-wrap gap-x-10 gap-y-3 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        <a href="#work" className="hover:text-primary">Work</a>
        <a href="#services" className="hover:text-primary">Services</a>
        <a href="#about" className="hover:text-primary">About</a>
        <a href="#contact" className="hover:text-primary">Contact</a>
        <a href="https://instagram.com/chris_ogunsola" className="hover:text-primary">Instagram</a>
      </div>
      <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        © {new Date().getFullYear()} — All Frames Reserved
      </div>
    </div>
  </footer>
);

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <Work />
      <Services />
      <About />
      <Journal />
      <Contact />
      <Footer />
    </main>
  );
}
