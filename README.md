# Satuk - Akilli Ev Kontrol Sitesi

Satuk, evdeki isiklari ve akilli prizleri tek ekrandan acip kapatmak icin tasarlanmis bir akilli ev sitesidir. Akdeniz Universitesi "Web Tasariminin Temelleri" dersi final projesidir. Site iki bolumden olusur: tanitim sayfalari ve bir kontrol paneli. Tasarim once Photoshop'ta (mobil oncelikli) hazirlandi, site bu tasarima gore yapildi.

Canli site: https://BURAYA-CANLI-ADRES-YAZILACAK

## Ozellikler

- Turkce ve Ingilizce, dil degistirme menusu (`/` ve `/en/`)
- Koyu ve acik tema, sistem tercihini izler, secim tarayicida saklanir
- 3B kesit ev maketi: odaya tikla, isigi yansin; surukleyerek dondur
- Kontrol paneli: oda isiklari ve parlaklik, prizler, sahneler, etkinlik gecmisi
- Iletisim formu (dogrulama, hata ozeti, klavye ve ekran okuyucu uyumlu)
- Ozel 404 sayfasi
- Mobil oncelikli yerlesim (390 / 768 / 1440), yatay kaydirma yok
- `prefers-reduced-motion` destegi
- SEO: sayfa basina title, description, Open Graph, canonical, hreflang, JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt`

## Teknoloji

- Next.js 16 (App Router), React 19, TypeScript, statik export
- three.js (3B sahne, yalnizca etkilesimde yuklenir)
- Elle yazilmis CSS, tum renk/olcu degerleri `src/styles/tokens.css` icinde
- Yazi tipleri: Space Grotesk, Inter (`@fontsource-variable`), ikonlar: lucide-react

## Kurulum

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # statik site -> out/
npm run typecheck
```

`out/` klasoru herhangi bir statik barindirmada (Vercel, Netlify, GitHub Pages, Cloudflare Pages) yayinlanabilir.

## Ortam degiskenleri

| Degisken | Anlami |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Sitenin gercek adresi (canonical, sitemap, Open Graph icin). Ornek: `https://satuk.vercel.app` |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Iletisim formunun POST edilecegi adres (Formspree vb.). Bos ise gonderim simule edilir. |

## Demo modu

Henuz gercek cihaz baglanmadigi icin panel demo modunda calisir. Cihaz durumu tarayicinin `localStorage` alaninda (`satuk-home-v1`) tutulur. Cihaz katmani `DeviceAdapter` arayuzunun arkasindadir (`src/lib/devices.tsx`); gercek donanim geldiginde yalnizca yeni bir adapter yazilir, arayuz degismez.

## Klasor yapisi

```
src/app        sayfalar (TR: (tr), EN: (en)/en), sitemap, robots, 404
src/components Header, Footer, House (poster + three.js), kartlar
src/views      sayfa govdeleri
src/lib        i18n sozlukleri, cihaz durumu, SEO, tema
src/styles     tokens, base, components, layout, pages
public         logo, 3B poster gorselleri, og-image, llms.txt
```

## Notlar

- Logo yazi tipi (Segoe Script) lisansli oldugu icin sitede ve depoda yazi tipi dosyasi yoktur; logo yalnizca SVG/PNG gorsel olarak kullanilir.
- `/sss` ve `/gizlilik` sayfalari alt bilgideki baglantilar icin eklendi.
