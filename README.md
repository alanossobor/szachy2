# Chess (PWA)

Hosting po HTTPS (np. GitHub Pages, Netlify). Dodanie do ekranu głównego: Safari → Udostępnij → „Dodaj do ekranu początkowego”.

## Mapa plików
- `index.html` — szkielet (nagłówek, markup, zakładki, arkusz ustawień); ładuje CSS i JS
- `css/theme.css` — **paleta** · `base` (ekrany, górny pasek, home) · `board` (plansza, gracze) · `controls` (dolne paski, lista ruchów) · `a11y`
- `js/` — ładowane po kolei jako zwykłe skrypty ze wspólnym zakresem globalnym; **kolejność w `index.html` ma znaczenie**:
  `core` → `engine` → `board` → `ui` (nawigacja `show()`, ikony `IC`) → `coach` → `game` → `settings` → `start`
- `icons/` — ikony aplikacji (obecnie placeholdery: ♞ na zieleni planszy)
- `assets/sounds/` — miejsce na dźwięki
- `manifest.webmanifest` — nazwa, kolory, ikony · `sw.js` — offline i aktualizacje

## Checklisty
- **Nowy plik JS/CSS/dźwięk:** dopisz `<script>`/`<link>` w `index.html` **oraz** ścieżkę w `SHELL` w `sw.js`, podbij `VERSION`.
- **Nowa zakładka:** `<main class="view" id="v-xxx">` + przycisk `.bi[data-v]` w `#nav` + nazwa w `VW` (`js/ui.js`).
- **Zmiana palety:** `css/theme.css` + `theme-color` w `index.html` + `theme_color`/`background_color` w manifeście.
- **Zmiana logo:** podmień 4 PNG w `icons/` (180, 192, 512, 512 maskable — bez przezroczystości).
- **Zmiana samej treści plików:** podbijanie `VERSION` niepotrzebne (sieć najpierw), po zmianie uruchom apkę dwa razy.
