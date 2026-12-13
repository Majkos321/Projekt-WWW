# Chwyt — ścianka wspinaczkowa

Projekt indywidualny z przedmiotu **Techniki WWW**. Strona fikcyjnej ścianki wspinaczkowej „Chwyt” w Krakowie.

**Uruchomienie:** otwórz `index.html` w przeglądarce (Bootstrap i czcionki ładują się z CDN, potrzebny internet).

## Technologie

- HTML5 (semantyczne znaczniki)
- CSS3 (zmienne, Flexbox, Grid, pseudoklasy, pseudoelementy, przejścia, media queries)
- Bootstrap 5.3 (navbar, modal, karuzela, zakładki, accordion, formularz z walidacją, toast, tabele)
- Odrobina JavaScriptu (obsługa formularza)

## Struktura

```
├── index.html        – strona główna (one-page: Start, O nas, Oferta, Cennik, Opinie)
├── zajecia.html      – grafik zajęć (zakładki), instruktorzy, FAQ (accordion)
├── kontakt.html      – formularz kontaktowy, dane, mapa dojazdu
├── css/style.css     – własne style (podzielone na ponumerowane sekcje)
├── js/main.js        – walidacja formularza i powiadomienie
├── img/              – grafiki SVG wykonane na potrzeby projektu
└── mockups/          – projekty stron przygotowane przed kodowaniem
```

## Realizacja wymagań

| Wymaganie | Gdzie |
|---|---|
| Mock-upy | `mockups/` — desktop i mobile strony głównej, podstrony Zajęcia i Kontakt |
| Min. 2 podstrony / zakładki do sekcji | 3 podstrony + menu z linkami do sekcji po `id` (`#o-nas`, `#oferta`, `#cennik`) |
| Spójność | wspólny nagłówek, stopka, karty, przyciski i paleta na wszystkich stronach |
| Responsywność | `style.css` sekcja 14: 3 progi (992 / 768 / 576 px), menu rozwijane na telefonie |
| Wyłączanie funkcji wg rozmiaru | na telefonie ukryte strzałki karuzeli (przesuwanie palcem) i podpisy grafik; efekt unoszenia kart tylko przy myszce (`@media (hover: none)`) |
| Flexbox | hero, sekcja O nas, statystyki, karty oferty i cennika |
| Grid | siatki oferty i cennika, instruktorzy (`auto-fit` + `minmax`), kontakt (`3fr 2fr`), stopka |
| Dostępność | link „Przejdź do treści”, `aria-label`, `aria-current`, `aria-labelledby`, `caption` i `scope` w tabelach, etykiety pól formularza, fokus na pierwsze błędne pole, `aria-live` w powiadomieniu, kontrast min. 4.5:1, `prefers-reduced-motion`, `forced-colors` |
| Hierarchia nagłówków | jedno `h1` na stronę, dalej `h2` dla sekcji i `h3` w kartach |
| Semantyczny HTML | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`/`figcaption`, `address`, `blockquote`/`cite`, `dl`, `time` |
| Dziedziczenie CSS | font i kolor ustawione na `body`, `color: inherit` w nagłówkach, linkach menu i stopki |
| Połączenia selektorów | potomek (`.nav-list a`), dziecko (`.footer-grid > section > h2`), sąsiedni (`h2 + .section-intro`), atrybut (`[aria-current="page"]`, `[data-spec="lina"]`), grupowanie, `:not()` |
| Grafiki + `alt` | wszystkie obrazy mają `alt`; dekoracyjne ikony mają pusty `alt=""` |
| Paleta kolorów | zmienne w `:root` — grafit, kreda, pomarańcz, morski, piasek |
| Pseudoklasy + transition | `:hover`, `:focus-visible`, `:active`, `:checked` — unoszenie kart, podkreślenie menu, przyciski, wiersze tabeli |
| Stylizacja tekstu | dwie czcionki (Montserrat, Open Sans), wagi 400–800, `clamp()` dla rozmiarów, kursywa, wersaliki, odstępy liter |
| Bootstrap | navbar, modal „Pierwsze wejście”, karuzela opinii, zakładki grafiku, accordion FAQ, formularz z walidacją, toast, tabele |
| Pseudoelementy | `::after` (podkreślenie menu, belka pod nagłówkami, strzałka „Więcej”, gwiazdka pól wymaganych), `::before` (etykieta „Najpopularniejszy”, ✓ w cenniku, cudzysłów opinii, specjalizacja instruktora), `::marker` |

## Paleta kolorów

| Kolor | HEX | Użycie |
|---|---|---|
| Grafit | `#1f2a33` | nagłówek, stopka, tekst przycisków |
| Kreda | `#f5f3ee` | tło strony |
| Pomarańcz | `#e8702a` | akcent, przyciski |
| Morski | `#2a9d8f` | fokus, znaczniki |
| Piasek | `#e9c46a` | wyróżnienia na ciemnym tle |

## Przebieg pracy

| Data | Zakres |
|---|---|
| 07.12 | Inicjalizacja projektu, README, mock-upy i paleta kolorów |
| 08.12 | Szkielet strony, grafiki SVG, nagłówek z nawigacją i stopka |
| 09.12 | Struktura HTML: sekcje strony głównej, podstrony Zajęcia i Kontakt |
| 10.12 | CSS bazowy: paleta, typografia, nagłówek, stopka, sekcje |
| 11.12 | Układ Flexbox i Grid, animacje i pseudoelementy |
| 12.12 | Komponenty Bootstrap: navbar, modal, karuzela, zakładki, accordion, formularz |
| 13.12 | Responsywność, dostępność, uzupełnienie README |
