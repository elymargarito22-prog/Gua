# Gua

A static website for a curator of tote bags, stickers and cups, in sky blue and lavender.

## Files
- `index.html` — the page: hero, filterable collection, about, and contact form
- `styles.css` — styling (sky blue `#87CEEB`, lavender `#B497D6`)
- `script.js` — product list, category filters, "Add to bag" toast
- Bag & details section: working bag (saved in the browser) plus a customer information form. "Send order by email" opens the customer's email app with the order filled in, addressed to `SHOP_EMAIL` (top of `script.js`); a copy is also saved in Netlify Forms as "order". No online payment.
- Custom orders section: quote request form (product, quantity, colours, date, budget, artwork upload) via Netlify Forms
- `thanks.html` — shown after the contact form is sent
- `netlify.toml` — Netlify config (no build step; publishes the repo root)

## Edit products
Change the `products` array at the top of `script.js`.

## Deploy to Netlify
1. Netlify → **Add new site → Import an existing project → GitHub**, pick this repo.
2. Leave the build command empty; publish directory is `.` (read from `netlify.toml`).
3. Deploy. The contact form is picked up by Netlify Forms automatically.

Or drag and drop this folder onto https://app.netlify.com/drop.
