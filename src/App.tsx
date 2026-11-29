import { useEffect, useRef, useState, type ReactNode } from "react";
import { Clock, Facebook, MapPin, MessageSquare, Navigation, Phone, Star } from "lucide-react";
import rabata from "@/assets/realizacja-rabata.webp";
import podjazdPlyty from "@/assets/podjazd-plyty.webp";
import bramaPodjazd from "@/assets/brama-podjazd.webp";
import placHala from "@/assets/plac-hala.webp";
import sciezka from "@/assets/sciezka-plyty.webp";
import taras from "@/assets/taras-plyty.webp";
import podjazdGaraz from "@/assets/podjazd-garaz.webp";
import ogrodzenie from "@/assets/ogrodzenie-panel.webp";
import droga from "@/assets/droga.webp";
import opaska from "@/assets/opaska-dom.webp";
import skarpa from "@/assets/skarpa-koparka.webp";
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
            Podjazdy, tarasy, ogrodzenia i place. {NAME} z Czapli pod Gdańskiem: {OWNER} doradza
            i wycenia, a jego ekipa robi całość, od podbudowy po sprzątanie.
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
          <img src={podjazdPlyty} alt="Podjazd z dużych płyt przed garażem domu jednorodzinnego" className="aspect-[4/3] w-full rounded-[10px] object-cover shadow-slab md:aspect-[4/5]" {...{ fetchpriority: "high" }} />
          <figcaption className="absolute bottom-3 left-3 rounded bg-stone/90 px-3 py-1.5 text-xs font-medium text-soil">Podjazd z płyt · realizacja firmy</figcaption>
        </figure>
      </div>
      <div className="bond h-14 border-y border-line" aria-hidden />
    </section>
  );
}

const SERVICES: { name: string; img: string; alt: string; text: string; quote?: string; who?: string }[] = [
  { name: "Podjazdy", img: bramaPodjazd, alt: "Podjazd z kostki za przesuwną bramą",
    text: "Kostka lub płyty na podjeździe, razem z profilowaniem terenu i podbudową. Także na pochyłej działce.",
    quote: "w 3-4 dni wykonali mi 140m2 podjazdu wraz z profilowaniem i podbudową gruntu", who: "Dawid Izbrandt" },
  { name: "Tarasy i dojścia", img: taras, alt: "Taras z płyt przy nowym domu",
    text: "Tarasy z kostki i płyt, opaski wokół domu, ścieżki z płyt w grysie.",
    quote: "zleciłem jeszcze wykonanie tarasu z kostki", who: "Dawid Izbrandt" },
  { name: "Ogrodzenia", img: ogrodzenie, alt: "Ogrodzenie panelowe z furtką i chodnikiem z kostki",
    text: "Ogrodzenia posesji, także murowane z pustaków, razem z kostką przy wjeździe.",
    quote: "ogrodzenia z pustaków. Wszystko wykonali jak należy", who: "Dawid Izbrandt" },
  { name: "Drogi i place", img: placHala, alt: "Plac z kostki przed halą",
    text: "Większe powierzchnie: place z kostki przed halami i budowa dróg." },
  { name: "Teren i zima", img: skarpa, alt: "Koparka przy układaniu kostki na skarpie",
    text: "Przygotowanie terenu pod trawnik, a zimą odśnieżanie.",
    quote: "kompleksowym przygotowaniu terenu pod trawnik (…) zimą firma świadczyła u nas usługi odśnieżania", who: "Stefan Nimcewicz" },
];

function Services() {
  return (
    <section id="uslugi" className="py-16 md:py-24">
      <div className="container">
        <Reveal>
          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Co robimy</h2>
          <p className="mt-3 max-w-prose text-clay">Jedna ekipa od podbudowy po ostatnią kostkę. Zadzwoń: {PHONE}.</p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 80} className={i === 0 ? "md:col-span-2" : ""}>
              <article className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-stone shadow-slab">
                <div className="overflow-hidden">
                  <img src={s.img} alt={s.alt} loading="lazy" className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${i === 0 ? "aspect-[4/3] md:aspect-[16/8]" : "aspect-[4/3]"}`} />
                </div>
                <div className="flex flex-1 flex-col border-t-[6px] border-edge p-6">
                  <h3 className="text-2xl font-bold">{s.name}</h3>
                  <p className="mt-2 leading-relaxed text-clay">{s.text}</p>
                  {s.quote && (
                    <blockquote className="mt-4 text-sm italic text-soil/80">„{s.quote}” <span className="not-italic text-clay">· {s.who}</span></blockquote>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { name: "Porada i materiał", text: `${OWNER} doradza rozwiązanie i pomaga wybrać materiał.`, proof: "„doradzili pomogli z wyborem materiału i pomogli zakupić go w świetnej cenie”", who: "Dariusz Stolc" },
  { name: "Wycena", text: "Usługa z materiałem albo sama usługa, do tego szczegółowy kosztorys.", proof: "„profesjonalne podejście do wyceny fachowe doradztwo, oraz szczegółowy kosztorys prac”", who: "Kinga" },
  { name: "W trakcie prac", text: "Wiesz, na jakim etapie jest praca, a całość idzie zgodnie z ustaleniami.", proof: "„czytelna wycena, rzetelne informacje o postępach prac”", who: "Magda Ostrawska" },
  { name: "Odbiór", text: "Ekipa sprząta po sobie, a rozliczenie na koniec jest dokładne.", proof: "„dokładne rozliczenie na koniec projektu”", who: "michał kucyk" },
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

const GALLERY = [
  { img: sciezka, alt: "Ścieżka z jasnych płyt w czarnym grysie przy ścianie domu" },
  { img: podjazdGaraz, alt: "Czerwony podjazd z kostki do garażu" },
  { img: droga, alt: "Droga asfaltowa z chodnikiem" },
  { img: opaska, alt: "Opaska z kostki wokół nowego domu" },
  { img: rabata, alt: "Rabata z obrzeżem i białym kamieniem wśród kostki" },
];

function Realizations() {
  return (
    <section id="realizacje" className="py-16 md:py-24">
      <div className="container">
        <Reveal className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Realizacje</h2>
            <p className="mt-3 max-w-prose text-clay">Zdjęcia z wizytówki Google firmy.</p>
          </div>
          <a href={FB_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 self-start font-semibold text-edge underline decoration-2 underline-offset-4 md:self-auto">
            <Facebook className="h-4 w-4" /> Więcej na Facebooku
          </a>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {GALLERY.map((g, i) => (
            <Reveal key={g.alt} delay={(i % 3) * 60} className={i === 0 ? "col-span-2" : ""}>
              <img src={g.img} alt={g.alt} loading="lazy" className={`w-full rounded-[10px] object-cover ${i === 0 ? "aspect-[2/1] md:aspect-[8/3]" : "aspect-square md:aspect-[4/3]"}`} />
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
          <p className="mt-3 max-w-prose leading-relaxed text-clay">Nie wiesz, czy ekipa dojedzie na Twoją działkę? Jeden telefon i wszystko jasne.</p>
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
