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
  customerPortal: 'https://customer.softlogicenergy.lk/#/login',
  solarCalculator: 'https://softlogicenergy.lk/system/app/calc.php',
}
```

- `customerPortal` set: every "Customer portal" button opens it, and the portal page shows a "Sign in" button.
- `customerPortal` empty: buttons go to the portal information page, which offers "Request portal access" on WhatsApp.
- `solarCalculator` set: every "Solar calculator" and "Calculate my savings" button opens it in a new tab. The built-in quick estimate stays at `calculator.html`, reached from the home page estimate card. Empty: buttons open the built-in page.

Run `node build.mjs` after any change.

## Tariff

The estimator uses the domestic tariff in `estimator.tariff` (effective 11 May 2026). When the tariff changes, update the blocks there and rebuild; every figure on the site follows.

## Project photos

Projects show drawn roof illustrations until photos are added. Put a photo in `public/assets/img/` and add `image: 'assets/img/your-photo.jpg'` to the project in `src/site.config.mjs`.

## Area pages

`src/area.mjs` holds the eight area pages (`solar-colombo.html` and so on) and the "Where we have installed" section on the projects page. Each area is one entry in the `areas` array: its name, photo, opening lines, town list and local notes. Towns outside those areas go in `elsewhere`.

The town lists come from the company's installation records. Only town names are used: never add customer names, addresses or phone numbers. To add an area, add an entry to `areas` and a two-line file in `src/pages/` like `solar-kandy.mjs`, then translate the new strings as described under Sinhala and Tamil.

## Enquiry form

The contact form has no server. It opens WhatsApp or the visitor's email app with the message filled in, and stores nothing.

## Sinhala and Tamil

The English pages are the source. `node build.mjs` also writes a Sinhala copy of every page to `public/si/`
and a Tamil copy to `public/ta/`, by running each built page through a dictionary:

- `src/i18n/si.json` and `src/i18n/ta.json` map each piece of English text to its translation.
- Inside an entry, `<1>…</1>` and `<2/>` stand for the links, bold text and icons of the original, and
  `{n}` or `{time}` for values filled in by the scripts. Keep them; move them where the grammar needs them.
- An entry of `"="` means the text stays as it is (brand names, units).
- Text written by the scripts (`T('…')` in `public/assets/js/site.js` and `labs.js`) uses the same files.

After changing English text, run the build. Anything without a translation stays in English on the
translated pages and is listed in `src/i18n/missing-si.json` and `missing-ta.json`; add those entries to
the dictionaries and build again. To correct a translation, edit the value in the dictionary.

Messages the site sends to WhatsApp or email stay in English, so the sales team always gets the same format.

## Enquiry copy (`public/lead.php`)

When a visitor presses send on the enquiry form, the site still opens WhatsApp or their email app, and it also posts the form to `lead.php`, which emails a copy to the sales inbox. Nothing is stored on the server. The address is set at the top of `lead.php` (`LEAD_TO`). The file needs PHP with `mail()` working on the host; if it fails, the form behaves as before.

Protections: only accepts posts from the site's own pages, a hidden field traps bots, fields are length-limited, and one address can send five enquiries in ten minutes.

To also create the lead in the CRM, follow the steps in `public/lead-config.sample.php` (a Vtiger webform for Leads) and rename it to `lead-config.php`. Every new CRM lead sends the customer an automatic WhatsApp/SMS. `lead-config.php` is not in the repository, so a new upload does not overwrite it.

## Meta Pixel

`metaPixel` in `src/site.config.mjs` holds the Pixel ID. Every page sends `PageView`; a sent enquiry sends `Lead`. Set it to `''` to remove the Pixel, and update `src/pages/privacy.mjs` to match.
