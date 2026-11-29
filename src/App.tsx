import { useEffect, useRef, useState, type ReactNode } from "react";
import { Camera, Clock, Facebook, MapPin, MessageSquare, Navigation, Phone, Star } from "lucide-react";
import rabata from "@/assets/realizacja-rabata.webp";
import {
  FB_URL, FIVE_STAR, HOURS, MAP_EMBED, MAPS_URL, NAME, OWNER, PHONE, PHONE_HREF, POSTAL,
  RATING, REVIEW_COUNT, REVIEWS, SMS_HREF, STREET, openStatus,
} from "./data";

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); }
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function useStatus() {
  const [s, setS] = useState(() => openStatus());
  useEffect(() => { const t = setInterval(() => setS(openStatus()), 60_000); return () => clearInterval(t); }, []);
  return s;
}

const Stars = ({ size = "h-4 w-4" }: { size?: string }) => (
  <span className="inline-flex gap-0.5 text-edge" aria-hidden>
    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`${size} fill-current`} />)}
  </span>
);

const CallButton = ({ className = "", label = `Zadzwoń: ${PHONE}` }: { className?: string; label?: string }) => (
  <a href={PHONE_HREF} className={`inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-md bg-edge px-6 font-semibold text-white shadow-slab transition-colors hover:bg-edge-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 active:scale-[.98] ${className}`}>
    <Phone className="h-5 w-5" /> {label}
  </a>
);

const Pending = ({ children }: { children: ReactNode }) => (
  <span className="inline-flex items-center rounded border border-dashed border-clay/60 px-2 py-0.5 text-xs font-medium text-clay">{children}</span>
);

/* ---------- sekcje ---------- */

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-sand/90 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-3">
        <a href="#top" className="leading-none">
          <span className="font-display text-xl font-extrabold">Grabowski</span>
          <span className="block text-[11px] font-medium text-clay">usługi brukarskie · Czaple</span>
        </a>
        <nav className="hidden gap-7 text-sm text-clay lg:flex">
          <a href="#uslugi" className="hover:text-soil">Usługi</a>
          <a href="#realizacje" className="hover:text-soil">Realizacje</a>
          <a href="#opinie" className="hover:text-soil">Opinie</a>
          <a href="#obszar" className="hover:text-soil">Obszar</a>
          <a href="#kontakt" className="hover:text-soil">Kontakt</a>
        </nav>
        <a href={PHONE_HREF} className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-edge px-4 py-2.5 text-sm font-semibold text-white hover:bg-edge-dark">
          <Phone className="h-4 w-4" /> {PHONE}
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const status = useStatus();
  return (
    <section id="top" className="relative">
      <div className="container grid gap-8 pb-10 pt-8 md:grid-cols-[1.05fr_1fr] md:items-center md:gap-12 md:py-16">
        <div>
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm">
            <Stars size="h-3.5 w-3.5" />
            <span className="font-semibold">{RATING}</span>
            <span className="text-clay">· {REVIEW_COUNT} opinii w Google</span>
          </a>
          <h1 className="mt-4 text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4rem]">
            Kostka ułożona równo. <span className="text-edge">Bez pośpiechu.</span>
          </h1>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-clay">
            {NAME} z Czapli pod Gdańskiem. {OWNER} najpierw doradza, potem jego ekipa układa.
            Wycena obejmuje usługę z materiałem albo samą usługę.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <CallButton className="text-lg" />
            <a href={SMS_HREF} className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md border-2 border-edge px-5 font-semibold text-edge hover:bg-edge/5">
              <MessageSquare className="h-5 w-5" /> Napisz SMS
            </a>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-clay">
            <span className={`h-2.5 w-2.5 rounded-full ${status.open ? "bg-pine" : "bg-clay/50"}`} />
            {status.label}<span className="hidden sm:inline"> · pn–sb 7:00–18:00</span>
          </p>
        </div>
        <figure className="relative">
          <img src={rabata} alt="Rabata z obrzeżem i białym kamieniem wśród kostki brukowej" className="aspect-[4/3] w-full rounded-[10px] object-cover shadow-slab md:aspect-[4/5]" {...{ fetchpriority: "high" }} />
          <figcaption className="absolute bottom-3 left-3 rounded bg-stone/90 px-3 py-1.5 text-xs font-medium text-soil">Zdjęcie z wizytówki Google firmy</figcaption>
        </figure>
      </div>
      <div className="bond h-14 border-y border-line" aria-hidden />
    </section>
  );
}

const SERVICES = [
  {
    name: "Kostka brukowa",
    text: "Układanie kostki brukowej przy domu i na podwórku. Klienci piszą, że kostka jest ułożona „solidnie, równo i bardzo estetycznie”.",
    source: "Marta Mallon, opinia Google",
  },
  { name: "Ogrodzenia", text: "Wykonawstwo ogrodzeń.", pending: "rodzaje ogrodzeń do potwierdzenia" },
  { name: "Drogi i dojazdy", text: "Budowa dróg.", pending: "zakres prac do potwierdzenia" },
];

function Services() {
  return (
    <section id="uslugi" className="py-16 md:py-24">
      <div className="container">
        <Reveal>
          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Co robimy</h2>
          <p className="mt-3 max-w-prose text-clay">Brukarstwo z Czapli pod Gdańskiem. Jedna ekipa i jeden numer: {PHONE}.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.name} delay={i * 80}>
              <article className="h-full rounded-md border border-line border-l-[6px] border-l-edge bg-stone p-6 shadow-slab">
                <h3 className="text-2xl font-bold">{s.name}</h3>
                <p className="mt-3 leading-relaxed text-clay">{s.text}</p>
                {s.source && <p className="mt-3 text-sm text-clay/80">{s.source}</p>}
                {s.pending && <p className="mt-4"><Pending>{s.pending}</Pending></p>}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { name: "Rozmowa i porada", text: `${OWNER} odpowiada na pytania i podpowiada, jakie rozwiązanie wybrać.`, proof: "„odpowiedział na wszystkie nasze pytania i fachowo doradził”", who: "Marta Mallon" },
  { name: "Wycena", text: "Wycena obejmuje usługę wraz z materiałem albo samą usługę. Wybierasz, co Ci pasuje.", proof: "„Wycena obejmuje usługę wraz z materiałem albo samą usługę.”", who: "odpowiedź właściciela w Google" },
  { name: "Ustalenia", text: "Prace idą zgodnie z ustaleniami. Jeśli coś się przesuwa, wiesz o tym wcześniej.", proof: "„niewielkie opóźnienie, o którym zostaliśmy wcześniej poinformowani”", who: "Eve Olio" },
  { name: "Układanie", text: "Ekipa pracuje dokładnie i bez pośpiechu.", proof: "„jakość i staranność, a nie pośpiech”", who: "Eve Olio" },
];

function Process() {
  return (
    <section className="bond py-16 md:py-24">
      <div className="container">
        <Reveal className="max-w-xl rounded-md bg-sand/95 p-6 shadow-slab">
          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Jak wygląda współpraca</h2>
          <p className="mt-3 text-clay">Każdy etap opisują klienci w opiniach Google.</p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {STEPS.map((s, i) => (
            <Reveal key={s.name} delay={i * 80} className={i % 2 ? "md:translate-y-10" : ""}>
              <article className={`rounded-md border border-line bg-stone p-6 shadow-slab ${i % 2 ? "ml-6 md:ml-0" : "mr-6 md:mr-0"}`}>
                <h3 className="text-xl font-bold">{s.name}</h3>
                <p className="mt-2 leading-relaxed text-clay">{s.text}</p>
                <blockquote className="mt-4 border-l-2 border-edge pl-3 text-sm italic text-soil/80">
                  {s.proof} <span className="not-italic text-clay">· {s.who}</span>
                </blockquote>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Realizations() {
  return (
    <section id="realizacje" className="py-16 md:py-24">
      <div className="container">
        <Reveal className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Realizacje</h2>
            <p className="mt-3 max-w-prose text-clay">Zdjęcia z prac firmy.</p>
          </div>
          <a href={FB_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 self-start font-semibold text-edge underline decoration-2 underline-offset-4 md:self-auto">
            <Facebook className="h-4 w-4" /> Więcej na Facebooku
          </a>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          <Reveal className="col-span-2 row-span-2">
            <img src={rabata} alt="Kostka brukowa i rabata z obrzeżem przy domu" loading="lazy" className="h-full w-full rounded-[10px] object-cover" />
          </Reveal>
          {/* shortcut: miejsca na zdjęcia, podmienić na zdjęcia z Google/FB klienta */}
          {Array.from({ length: 4 }).map((_, i) => (
            <Reveal key={i} delay={i * 60}>
              <div className="flex aspect-square flex-col items-center justify-center gap-2 rounded-[10px] border-2 border-dashed border-line bg-stone p-3 text-center text-sm text-clay">
                <Camera className="h-6 w-6" /> Czekam na zdjęcia z realizacji
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const [lead, ...rest] = REVIEWS;
  return (
    <section id="opinie" className="border-y border-line bg-paver/60 py-16 md:py-24">
      <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.6fr]">
        <Reveal>
          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Opinie z Google</h2>
          <div className="mt-6 flex items-end gap-4">
            <span className="font-display text-7xl font-extrabold leading-none md:text-8xl">{RATING}</span>
            <div className="pb-2"><Stars /><p className="mt-1 text-sm text-clay">{REVIEW_COUNT} opinii, {FIVE_STAR} na 5 gwiazdek</p></div>
          </div>
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-6 inline-flex font-semibold text-edge underline decoration-2 underline-offset-4">Wszystkie opinie w Google</a>
        </Reveal>
        <div className="grid gap-4">
          <Reveal>
            <figure className="rounded-md bg-edge p-7 text-white shadow-slab md:p-9">
              <blockquote className="font-display text-xl font-semibold leading-snug md:text-2xl">„{lead.text}”</blockquote>
              <figcaption className="mt-4 text-sm text-white/80">{lead.author} · {lead.when}</figcaption>
            </figure>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {rest.map((r, i) => (
              <Reveal key={r.author} delay={i * 80}>
                <figure className="h-full rounded-md border border-line bg-stone p-5">
                  <Stars size="h-3.5 w-3.5" />
                  <blockquote className="mt-3 text-[15px] leading-relaxed">„{r.text}”</blockquote>
                  <figcaption className="mt-3 text-sm text-clay">{r.author} · {r.when}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Area() {
  return (
    <section id="obszar" className="py-16 md:py-24">
      <div className="container grid gap-8 md:grid-cols-2 md:items-center">
        <Reveal>
          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Obszar działania</h2>
          <p className="mt-4 max-w-prose leading-relaxed text-clay">
            Baza firmy jest w Czaplach (gmina Żukowo), tuż przy granicy Gdańska. Adres: {STREET}, {POSTAL}.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Pending>lista miejscowości dojazdu: do potwierdzenia z firmą</Pending>
          </div>
          <a href={PHONE_HREF} className="mt-6 inline-flex font-semibold text-edge underline decoration-2 underline-offset-4">
            Zapytaj, czy dojedziemy do Ciebie: {PHONE}
          </a>
        </Reveal>
        <Reveal delay={100}>
          <iframe title="Mapa: Grabowski Usługi Brukarskie, Czaple" src={MAP_EMBED} loading="lazy" className="h-80 w-full rounded-[10px] border border-line md:h-96" referrerPolicy="no-referrer-when-downgrade" />
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const today = new Date().getDay();
  return (
    <section id="kontakt" className="pb-16 md:pb-24">
      <div className="container">
        <Reveal>
          <div className="grid gap-8 overflow-hidden rounded-md bg-soil p-7 text-sand md:grid-cols-[1.3fr_1fr] md:p-12">
            <div>
              <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Planujesz kostkę przy domu?</h2>
              <p className="mt-4 max-w-prose text-sand/80">Zadzwoń i opisz, co chcesz zrobić. {OWNER} doradzi i przygotuje wycenę.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={PHONE_HREF} className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-md bg-sand px-6 text-lg font-semibold text-soil hover:bg-white">
                  <Phone className="h-5 w-5" /> {PHONE}
                </a>
                <a href={MAPS_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md border-2 border-sand/40 px-5 font-semibold hover:border-sand">
                  <Navigation className="h-5 w-5" /> Wyznacz trasę
                </a>
              </div>
            </div>
            <ul className="space-y-4 text-sand/90">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0" /><span><strong className="font-semibold text-sand">{NAME}</strong><br />{STREET}, {POSTAL}, woj. pomorskie</span></li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0" /><a href={PHONE_HREF} className="hover:underline">{PHONE}</a></li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0" />
                <table className="w-full text-sm"><tbody>
                  {[1, 2, 3, 4, 5, 6, 0].map((d) => (
                    <tr key={d} className={d === today ? "font-semibold text-sand" : "text-sand/70"}>
                      <td className="py-0.5 pr-4">{HOURS[d].day}</td>
                      <td className="py-0.5 text-right">{HOURS[d].open ? `${HOURS[d].open![0]}:00–${HOURS[d].open![1]}:00` : "zamknięte"}</td>
                    </tr>
                  ))}
                </tbody></table>
              </li>
              <li className="flex gap-3"><Facebook className="mt-0.5 h-5 w-5 shrink-0" /><a href={FB_URL} target="_blank" rel="noreferrer" className="hover:underline">Profil na Facebooku</a></li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line pb-28 pt-8 text-sm text-clay md:pb-8">
      <div className="container flex flex-col justify-between gap-2 md:flex-row">
        <p>{NAME} · {STREET}, {POSTAL} · tel. {PHONE}</p>
        <p>© {new Date().getFullYear()} {NAME}</p>
      </div>
    </footer>
  );
}

function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-sand/95 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="grid grid-cols-[1.7fr_1fr] gap-2">
        <CallButton label="Zadzwoń teraz" className="w-full" />
        <a href={SMS_HREF} className="inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-md border-2 border-edge font-semibold text-edge">
          <MessageSquare className="h-4 w-4" /> SMS
        </a>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <Realizations />
        <Reviews />
        <Area />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
