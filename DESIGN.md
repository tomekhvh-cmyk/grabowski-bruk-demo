# DESIGN.md: Grabowski Usługi Brukarskie

Kierunek: jasno i ciepło, jak dobrze ułożony podjazd w słońcu. Paleta pochodzi z prawdziwego zdjęcia realizacji (kostka w kolorze taupe, obrzeże w ciemnym brązie, biały grys, zieleń iglaków). Nie z szablonu.
Źródło kierunku: nie porównywano z UXKIN. Inspiracją był research polbruk.pl, skb-strefa-kamienia.pl, brenbud.pl (producenci, katalogi materiałów) oraz piotrex.info i adalbertus-budowy.pl (lokalni wykonawcy, telefon i oględziny jako główne CTA).

## Kolor (Tailwind: `theme.extend.colors`)
| token | wartość | rola |
|---|---|---|
| `sand` | #F3EEE6 | tło strony |
| `paver` | #E4DACB | tło sekcji naprzemiennych, fugi we wzorze |
| `stone` | #FBF9F5 | karty, panele |
| `soil` | #2B231E | tekst główny (kontrast na sand 13,4:1) |
| `clay` | #62564E | tekst drugorzędny (6,1:1 na sand, 5,1:1 na paver) |
| `edge` | #5A3A2B | kolor główny: przyciski, linki, obrzeże jak na zdjęciu |
| `edge-dark` | #43291D | hover przycisku |
| `pine` | #2F4A3A | jedyny akcent: status „otwarte”, mapa obszaru |
| `line` | #D9CDBC | ramki, separatory |
Stany: sukces = `pine`, błąd = #A1362B. Bez trybu ciemnego.

## Typografia
- Nagłówki: **Bricolage Grotesque** 700/800, zwykła wielkość liter (bez caps), tracking −0.02em.
- Tekst: **Instrument Sans** 400/500/600.
- Skala: 14 / 16 (body, lh 1.6) / 18 / 22 / 28 / 36 / 48 / 64 px. Nagłówek hero 40 na telefonie, 64 na desktopie.
- Szerokość wiersza max ok. 65 znaków (`max-w-prose`).

## Odstępy i układ
- Skala 8 px (Tailwind domyślny). Sekcje: `py-16` na telefonie, `py-24` na desktopie. Kontener 1200 px, padding 20 px.
- Na telefonie wszystko w jednej kolumnie, telefon i „Zadzwoń” nad foldem. Pasek z przyciskiem przyklejony do dołu ekranu.

## Kształt i głębia
- Promień: 6 px (`rounded-md`) dla przycisków i kart, jak przycięta krawędź kostki. Zdjęcia 10 px.
- Jeden cień: `0 1px 0 #D9CDBC, 0 12px 30px -18px rgba(43,35,30,.35)`.
- Motyw: wzór kostki w układzie „na mijankę” (długi format jak na zdjęciu) jako tło pasków i dekoracyjny separator, w CSS, bez grafik.

## Komponenty
- Przycisk główny: tło `edge`, biały tekst, min. wysokość 52 px, ikona telefonu, hover `edge-dark`, focus `ring-2 ring-pine ring-offset-2`.
- Przycisk drugi: obramowanie `edge`, tekst `edge`, tło przezroczyste.
- Link cichy: podkreślenie w kolorze `edge`.
- Karta: tło `stone`, ramka `line`, promień 6 px, cień jak wyżej.
- Etap procesu: „kostka” (prostokąt w układzie na mijankę) z nazwą etapu i cytatem z opinii jako dowodem. Bez numeracji.
- Miejsce na zdjęcie: przerywana ramka `line`, tekst „Czekam na zdjęcia z realizacji”.
- Nawigacja: nazwa firmy + przycisk z numerem. Stopka: NAP (nazwa, adres, telefon).

## Obrazy i ikony
- Tylko prawdziwe zdjęcia klienta (Google, Facebook). Bez stocków w realizacjach.
- Ikony: lucide-react, obrys 2 px, tylko przy akcjach i danych kontaktowych.
