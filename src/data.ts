export const NAME = "Grabowski Usługi Brukarskie";
export const OWNER = "Pan Mateusz";
export const PHONE = "515 960 402";
export const PHONE_HREF = "tel:+48515960402";
export const SMS_HREF = "sms:+48515960402";
export const STREET = "Pelikana 7";
export const POSTAL = "80-298 Czaple";
export const FB_URL = "https://www.facebook.com/profile.php?id=100063801992448";
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Grabowski+Us%C5%82ugi+Brukarskie+Pelikana+7+Czaple";
export const MAP_EMBED = "https://maps.google.com/maps?q=54.3588098,18.416865&z=12&output=embed";
export const RATING = "4,7";
export const REVIEW_COUNT = 60;
export const FIVE_STAR = 55;

// index = Date.getDay() (0 = niedziela)
export const HOURS: { day: string; open?: [number, number] }[] = [
  { day: "Niedziela" },
  { day: "Poniedziałek", open: [7, 18] },
  { day: "Wtorek", open: [7, 18] },
  { day: "Środa", open: [7, 18] },
  { day: "Czwartek", open: [7, 18] },
  { day: "Piątek", open: [7, 18] },
  { day: "Sobota", open: [7, 18] },
];

const ACC = ["w niedzielę", "w poniedziałek", "we wtorek", "w środę", "w czwartek", "w piątek", "w sobotę"];

export function openStatus(now = new Date()) {
  const today = HOURS[now.getDay()];
  const h = now.getHours() + now.getMinutes() / 60;
  if (today.open && h >= today.open[0] && h < today.open[1]) {
    return { open: true, label: `Teraz otwarte, do ${today.open[1]}:00` };
  }
  for (let i = 0; i < 7; i++) {
    const idx = (now.getDay() + i) % 7;
    const d = HOURS[idx];
    if (!d.open || (i === 0 && h >= d.open[0])) continue;
    const when = i === 0 ? "dziś" : i === 1 ? "jutro" : ACC[idx];
    return { open: false, label: `Zamknięte, otwieramy ${when} o ${d.open[0]}:00` };
  }
  return { open: false, label: "Zamknięte" };
}

export type Review = { author: string; when: string; text: string };

// Prawdziwe opinie z wizytówki Google (skrócone, bez zmian w treści).
export const REVIEWS: Review[] = [
  {
    author: "Dawid Izbrandt",
    when: "2 lata temu",
    text: "Chłopaki w 3-4 dni wykonali mi 140m2 podjazdu wraz z profilowaniem i podbudową gruntu. A z racji pochyłej działki nie było to takie proste zadanie. Test równo położonej kostki przeprowadziłem zimą przy odśnieżaniu i jest ok.",
  },
  {
    author: "Marta Mallon",
    when: "3 miesiące temu",
    text: "Pan Mateusz odpowiedział na wszystkie nasze pytania i fachowo doradził najlepsze rozwiązania. Realizacja przebiegła szybko i sprawnie, a ekipa spisała się na medal. Kostka została ułożona solidnie, równo i bardzo estetycznie.",
  },
  {
    author: "Mirek Sten",
    when: "rok temu",
    text: "Świetni fachowcy, wykonanie pracy jest na najwyższym poziomie, komunikatywność tak samo a co do porządku pozostawianym po wykonaniu pracy to jestem pod wrażeniem.",
  },
  {
    author: "Krystian Solarski",
    when: "2 lata temu",
    text: "Tak jak się umówiliśmy tak wszystko zostało zrobione. Panowie wykonali pracę we wcześniej ustalonym terminie, szybko i solidnie.",
  },
  {
    author: "Eve Olio",
    when: "3 tygodnie temu",
    text: "Widać ogromną dokładność, zaangażowanie i indywidualne podejście do klienta. Przede wszystkim jakość i staranność, a nie pośpiech, byle tylko wykonać i zainkasować pieniądze.",
  },
  {
    author: "Paulina Lewandowska",
    when: "4 miesiące temu",
    text: "Na koniec chcieliśmy odwdzięczyć się za poświęcony czas i fachowe porady, jednak usłyszeliśmy tylko: „Trzeba sobie pomagać, od tego jestem, żeby pomóc”.",
  },
  {
    author: "Jakub Domosławski",
    when: "2 lata temu",
    text: "Elastyczne podejście i wyrozumiałość w przypadku zmiany koncepcji. To już kolejny raz jak miałem okazje skorzystać z usług Pana Grabowskiego.",
  },
];
