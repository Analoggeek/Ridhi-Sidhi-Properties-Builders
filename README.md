# 🏗️ Ridhi Sidhi Properties & Builders — Official Website

**Plots · Loans · Turnkey Construction — Sri Ganganagar, Rajasthan**

Ek fully 3D, motion-graphic, PWA-enabled website jo ek professional animator + graphics
designer + web developer team ne milke design ki hai. Laptop par premium desktop
experience, mobile par fully responsive UI — aur 1-click mein install hone wala PWA app.

---

## ✨ Features

| Feature | Detail |
|---|---|
| 🎨 **3D Motion Hero** | Live Three.js scene — Stone Farmhouse (40×125) with swimming pool, garden, covered parking, stone elevation, birds, golden-hour lighting. Drag-to-rotate, auto-rotate. |
| 📱 **Fully Responsive** | Desktop → wide cinematic layout, Mobile → touch-optimized UI with animated drawer menu. |
| 📲 **PWA (1-Click Install)** | `Download our App` floating button with **live download count**. Android: 1-click install. iOS: guided "Add to Home Screen". |
| 📖 **Stories / Reels Page** | YouTube + Instagram reels **seedhi website par** — custom player, like ❤️ (with count + heart animation), share, filters. |
| 📞 **Contact Page** | 2 options — **Mail** (opens mail app with builder's email pre-filled) and **WhatsApp** (opens chat with the builder). |
| 👥 **About Page** | Founders **Sudhir Goswami** (7454077778) & **Kuldeep Godara** (8239000098), firm info, GSTIN `08APRPG2966F1ZK`, full address, journey timeline, values. |
| 🏭 **Brands Section** | UltraTech Cement, Tata Steel, Astral Pipes, Jaquar, Finolex Pipes — real logos ke saath. |
| 🗺️ **Projects + Map** | Project portfolio + **Google Map** — "Meri Location" button par click karein to user ki location map par aa jati hai + office ka distance dikhta hai. |
| 🔐 **Admin Panel** | `/admin` — login karke stories ka link paste karein, projects update karein, contact info/settings change karein. |
| 🔍 **Full SEO** | Meta tags, OpenGraph, Twitter cards, JSON-LD (GeneralContractor + founders), sitemap.xml, robots.txt, HTML sitemap page, semantic HTML. |
| ✍️ **Custom Design** | Grain texture, custom SVG logo, brass/forest/cream palette, Fraunces + Manrope fonts, tilt-cards, marquees, magnetic buttons, smooth scroll (Lenis). |

---

## 🚀 Run Locally

```bash
npm install
npm run dev        # http://localhost:3000

# production
npm run build
npm start
```

> Brand logos/icons/OG-image regenerate karne ke liye: `npm run icons`
> (source images `image-search/` folder mein hain)

## ▲ Deploy on Vercel

Repo connect karte hi Vercel auto-detect karta hai (Next.js). Build out-of-the-box
chalta hai.

**Vercel dashboard mein 2 cheezein zaroor check karein:**
1. **Settings → Git → Production Branch = `main`** (warna sirf preview banti rahegi)
2. **Settings → Deployment Protection → Vercel Authentication OFF** (warna site
   par Vercel login page dikhega — "site chal nahi rahi" wahi hai)

**Data persistence (stories/projects/admin edits):**
- Default: built-in seed + in-memory — site chalti hai, admin demo ke liye best.
- **Recommended:** free [Upstash Redis](https://upstash.com) (ya Vercel KV) bana kar
  2 env vars add karein — phir admin ke saare edits permanently save honge:
  - `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`
  - (ya `KV_REST_API_URL` + `KV_REST_API_TOKEN`)
- Admin credentials env vars se bhi override kar sakte hain: `ADMIN_USERNAME` + `ADMIN_PASSWORD`

---

## 🔐 Admin Panel

- **URL:** `/admin/login`
- **Username:** `sudhir`
- **Password:** owner-set credential (database me hashed store hota hai)
- Settings tab se username/password change karein ✅ (password blank rakho to current password same rahega)

### Admin se kya kar sakte hain:
1. **Stories tab** — YouTube/Instagram reel ka link paste karo → website `/stories` par turant dikhne lagegi (title, pin option, delete, likes count).
2. **Projects tab** — naya project add karo (title, status, size, location, description, features, map coordinates) ya delete karo.
3. **Settings tab** — email, WhatsApp numbers, phone numbers, GSTIN, address, **app download count** (jo floating button par dikhta hai), admin password.

> Data `data/db.json` mein store hota hai — zero database setup, fully functional.

---

## 📲 PWA

- Manifest: `public/manifest.webmanifest`
- Service Worker: `public/sw.js` (offline shell caching + network-first API)
- App icons: `public/icons/` (192, 512, maskable, SVG)
- Install button bottom-left par — download count live `/api/downloads` se.

---

## 🗺️ Maps & Location

- Footer aur Contact page par Google Maps embed (no API key needed).
- **"Meri Location Par Click Karein"** → browser geolocation → user ki location map par +
  office se distance (km) + Google Maps directions link.

---

## 🎬 Stories Player — Supported Links

| Platform | Example link | Player |
|---|---|---|
| YouTube video | `youtube.com/watch?v=ID` | Inline embed |
| YouTube Shorts | `youtube.com/shorts/ID` | Inline embed |
| youtu.be | `youtu.be/ID` | Inline embed |
| Instagram Reel | `instagram.com/reel/ID` | Inline embed + "Open on Instagram" fallback |

---

## 📁 Project Structure

```
app/                  # Next.js App Router pages
  page.jsx            # Home (3D hero, stats, services, farmhouse, brands, projects, testimonials)
  about/              # Founders + firm info + timeline + values
  services/           # 6 services + process + brands + SEO content
  projects/           # Portfolio + live map
  stories/            # Reels feed + player
  contact/            # Mail + WhatsApp + office details + map
  sitemap/            # HTML sitemap (SEO)
  admin/              # Login + dashboard (stories/projects/settings)
  api/                # auth, stories, projects, downloads, settings
components/           # Hero3D (Three.js), Navbar, Footer, StoriesFeed, MapSection...
data/db.json          # App data (stories, projects, settings, download count)
public/               # manifest, sw.js, icons, brand logos, og-image
scripts/              # generate-icons.mjs (logos + PWA icons + OG)
```

---

## 📌 Client TODO (baad mein)

- [ ] Founder photos add karni hain (`app/about/page.jsx` mein "Photo coming soon" frames)
- [ ] Real YouTube/Instagram reel links admin panel se paste karein
- [ ] Google Maps par exact project pins (admin → projects → lat/lng already supported)
- [ ] Domain set karein (metadata mein `ridhisidhiproperties.com` placeholder hai →
      `app/layout.jsx` + `app/sitemap.js` + `app/robots.js` mein update karein)
- [ ] Email id confirm karein (currently `ridhisidhiproperties@gmail.com` — admin se change ho sakta hai)

---

**GSTIN:** 08APRPG2966F1ZK · **Office:** C-12, Ridhi Sidhi 2nd, near Pari Chowk, Sri Ganganagar, Rajasthan 335001
**Sudhir Goswami:** +91 7454077778 · **Kuldeep Godara:** +91 8239000098
