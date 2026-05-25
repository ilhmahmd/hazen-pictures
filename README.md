# Hazen Pictures — Website

React + Vite + Tailwind CSS

## Cara menjalankan

```bash
npm install
npm run dev
```

## Struktur folder

```
src/
├── components/
│   ├── Navbar.jsx          — Fixed navbar dengan smooth scroll
│   ├── Hero.jsx            — Hero section fullscreen
│   ├── About.jsx           — About section
│   ├── Works.jsx           — Selected Works (staggered layout)
│   ├── BehindTheScene.jsx  — Grid foto B&W
│   └── Footer.jsx          — Footer + live clock Batam time
├── App.jsx                 — Menyatukan semua section
├── main.jsx                — Entry point React
└── index.css               — Tailwind + Google Fonts import
```

## Cara mengganti foto

### Hero background
Di `Hero.jsx`, uncomment baris ini dan ganti path-nya:
```jsx
<img src="/your-hero-bg.jpg" className="absolute inset-0 w-full h-full object-cover opacity-60" />
```
Taruh foto di folder `public/`.

### Selected Works
Di `Works.jsx`, isi array `works` dengan path foto kamu:
```js
const works = [
  { id: 1, src: "/images/work-1.jpg", ... },
  ...
]
```

### Behind The Scene
Di `BehindTheScene.jsx`, ganti komponen `<Placeholder />` dengan:
```jsx
<img src="/images/bts-1.jpg" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
```

### "Visual" script text
Di `Hero.jsx`, teks "Visual" menggunakan Dancing Script dari Google Fonts.
Jika kamu punya SVG custom (seperti di desain asli), ganti bagian `<span>` dengan tag `<img src="/visual.svg" />`.
