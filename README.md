# Softlogic Energy website

Static website for Softlogic Energy. No dependencies: Node 18+ builds plain HTML, CSS and JavaScript into `public/`.

## Build and preview

```bash
node build.mjs
```

```bash
npx serve public
```

Deploy the `public/` folder to any static host (Firebase Hosting, Netlify, Vercel, cPanel, S3).

## Where things live

| What | File |
| --- | --- |
| Company facts, phone, email, links, stats, clients, projects, tariff | `src/site.config.mjs` |
| Page content | `src/pages/*.mjs` (one file per page) |
| Header, footer, page shell, sitemap | `build.mjs` |
| Shared components and icons | `src/ui.mjs` |
| Bill and savings maths (shared by build and browser) | `src/calc.mjs` |
| Questions and answers | `src/faq.mjs` |
| Styles | `public/assets/css/site.css` |
| Browser behaviour | `public/assets/js/site.js` |

Do not edit `public/*.html` or `public/assets/js/calc.js` by hand; they are generated.

## Linking the customer portal and the solar calculator

In `src/site.config.mjs`:

```js
links: {
  customerPortal: 'https://…',   // live portal sign-in address
  solarCalculator: 'https://…',  // live full calculator address
}
```

- `customerPortal` set: every "Customer portal" button opens it, and the portal page shows a "Sign in" button.
- `customerPortal` empty: buttons go to the portal information page, which offers "Request portal access" on WhatsApp.
- `solarCalculator` set: the calculator page adds an "Open the full ROI and loan calculator" button. The built-in estimator stays as a quick first look.

Run `node build.mjs` after any change.

## Tariff

The estimator uses the domestic tariff in `estimator.tariff` (effective 11 May 2026). When the tariff changes, update the blocks there and rebuild; every figure on the site follows.

## Project photos

Projects show drawn roof illustrations until photos are added. Put a photo in `public/assets/img/` and add `image: 'assets/img/your-photo.jpg'` to the project in `src/site.config.mjs`.

## Enquiry form

The contact form has no server. It opens WhatsApp or the visitor's email app with the message filled in, and stores nothing.
