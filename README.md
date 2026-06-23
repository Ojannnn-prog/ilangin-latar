# 🎨 ilanginlatar

> Hapus background gambar secara otomatis, langsung di browser. Gratis, privat, tanpa upload ke server.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Fitur

- **🤖 AI-Powered** — Penghapusan background otomatis menggunakan model AI (ISNet)
- **🔒 100% Private** — Semua pemrosesan dilakukan di browser, gambar tidak pernah dikirim ke server
- **📸 Drag & Drop** — Upload gambar dengan drag-and-drop atau klik tombol upload
- **🎯 Before/After Slider** — Bandingkan hasil secara interaktif dengan slider geser
- **⬇️ Download PNG** — Unduh hasil dalam format PNG transparan
- **⚡ Fast** — Model AI di-cache di browser setelah download pertama
- **📱 Responsive** — Tampilan optimal di desktop, tablet, dan mobile

## 🎨 Desain

UI menggunakan gaya **Neobrutalism**:
- Border hitam tebal (3px solid)
- Hard shadow tanpa blur
- Palet warna berani: Kuning, Magenta, Biru, Hijau
- Tipografi besar dengan font [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) & [Inter](https://fonts.google.com/specimen/Inter)

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| AI Engine | [@imgly/background-removal](https://github.com/nicolo-ribaudo/background-removal-js) (WASM, client-side) |
| Deployment | [Vercel](https://vercel.com/) |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.18+ 
- npm

### Installation

```bash
# Clone repository
git clone https://github.com/Ojannnn-prog/ilangin-latar.git
cd ilangin-latar

# Install dependencies
npm install

# Run development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Production Build

```bash
npm run build
npm start
```

## 📁 Struktur Project

```
app/
├── components/
│   ├── Header.tsx              # Judul & badge fitur
│   ├── UploadZone.tsx          # Drag-and-drop & upload manual
│   ├── ProcessingOverlay.tsx   # Loading state & progress bar
│   ├── BeforeAfterSlider.tsx   # Slider interaktif before/after
│   └── ResultActions.tsx       # Tombol download & upload baru
├── hooks/
│   └── useBackgroundRemoval.ts # Custom hook AI processing
├── globals.css                 # Tema Neobrutalism (Tailwind v4)
├── layout.tsx                  # Root layout + SEO + Fonts
└── page.tsx                    # Halaman utama + state management
```

## 🔐 Security

Aplikasi ini dilengkapi security headers untuk production:

| Header | Value |
|---|---|
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Strict-Transport-Security` | HSTS 1 tahun |
| `Permissions-Policy` | Camera/mic/geo disabled |
| `X-XSS-Protection` | `1; mode=block` |
| `X-Powered-By` | Removed |

## 🔄 Cara Kerja

```
Upload Gambar → Model AI di-load (WASM) → Inferensi di Browser → Hasil PNG Transparan
```

1. User upload/drag gambar (PNG, JPG, WEBP — max 10MB)
2. Model AI (~40MB) diunduh dari CDN & di-cache di browser
3. Background dihapus 100% di client-side menggunakan ISNet neural network
4. Hasil ditampilkan dalam Before/After Slider interaktif
5. User download hasil dalam format PNG transparan

## 📝 License

MIT License — bebas digunakan dan dimodifikasi.

---

<p align="center">
  Made with ❤️ using Next.js & AI
</p>
