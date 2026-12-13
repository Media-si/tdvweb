# TDV Calculator – Website PWA

Calculator mobil pentru datele rezultate la +1…+24 luni și +30, +60, +90, +120 zile de la data fabricației.

## Tehnologii
- React + Vite
- Tailwind CSS (configurat; stilurile UI sunt în `src/style.css`)
- PWA cu manifest și Service Worker pentru cache offline

## Rulare locală
Ai nevoie de Node.js LTS instalat.

```bash
npm install
npm run dev
```

Deschide adresa locală afișată de Vite.

## Build pentru publicare

```bash
npm run build
npm run preview
```

Fișierele pentru publicare vor fi în folderul `dist`.

## Publicare pe Vercel
1. Încarcă întregul conținut al acestui folder într-un repository GitHub.
2. În Vercel alege **Add New → Project** și importă repository-ul.
3. Framework Preset: **Vite**.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Apasă **Deploy**.

Nu sunt necesare variabile de mediu, backend sau baze de date.

## Instalare pe telefon
Deschide adresa HTTPS publicată în Chrome pe Android și folosește meniul browserului → **Install app** sau **Add to Home screen**.

## Regula de calcul
- Lunile sunt calendaristice. Dacă ziua nu există în luna-țintă, se folosește ultima zi a acelei luni (ex.: 31 ianuarie + 1 lună = 28/29 februarie).
- Zilele se adaugă calendaristic.
- Rezultatele sunt orientative; termenul oficial trebuie verificat conform informației producătorului.
