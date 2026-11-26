# Trinity Gallery (Prototype)

A prototype by [Trinity Tech](https://trinity-tech.vercel.app) that explains **what a photographer's gallery website is** and shows **4 sample photographer websites**.

## Home page

- What a gallery website is, with a photo collage
- Instagram only vs your own gallery website
- Cards for each model, with cover and preview photos
- What every gallery website includes

## The 4 models

| Model | Made-up studio | Albums |
|---|---|---|
| Wedding photographer | Lens & Vows, Hyderabad | Bride & Groom, Ceremony, Details, Décor |
| Portrait & fashion studio (dark theme) | Frame & Light, Mumbai | Fashion, Portraits, Black & White |
| Travel & nature photographer | Wanderframe, Kochi | Kerala & tea hills, Mountains & lakes, Cities & heritage |
| Food & product photographer | Plate & Product, Bengaluru | Food, Spices, Products |

Each site has:

- Full-screen slideshow that pauses on hover
- Album filters and a masonry photo grid with lazy-loaded images
- Full-screen photo viewer: arrow keys, swipe on phones, Esc to close, photographer credit
- About the photographer, packages with sample prices, sample reviews
- Shoot enquiry form (date, package, message) and a WhatsApp button

Studios, names, prices and reviews are made up. The enquiry form saves only in the visitor's browser.

## Photos

All photos are free images from [Unsplash](https://unsplash.com/license), loaded from Unsplash's image CDN and credited to each photographer in the photo viewer and the footer. A real site uses the photographer's own work. Photos and albums are listed in `src/models.ts`.

## Run locally

```
npm install
npm run dev
```

Opens on http://127.0.0.1:3700.

## Deploy on Vercel

Import this repository as a new Vercel project (framework: Vite). Build command `npm run build`, output folder `dist`. No environment variables needed.
