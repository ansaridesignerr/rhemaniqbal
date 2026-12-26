# Rehmani Electronics
## Upload to GitHub
Unzip. On github.com create a repository, choose "uploading an existing file", and drag in the *contents* of the folder (package.json must be at the top level).
## Deploy on Vercel
Add New Project, import the repository. Preset: Vite. Build: `npm run build`. Output: `dist`. Install: `npm install`. Deploy. Later commits redeploy automatically.
## Editing (in GitHub)
- Products: `src/data/products.js`, one row per product: name, category number (0 = first), price, compare-at price (or null), stock, description, specs. Add or delete rows.
- Images: add `public/images/products/<name-in-lowercase-with-dashes>.webp` and change `.svg` in the `image` line to match your file type (this applies to all products, so replace them all, or set paths per product).
- Store name, contacts, announcement, shipping, payments: `src/config/storeConfig.js`. Also update `index.html` titles.
- Categories: the `categories` list in products.js (keep the order or update row numbers; Home icons follow the same order).
- Homepage banners: `src/pages/Home.jsx`. Policies and About: `src/pages/Info.jsx`.
## Future payments
Add a Vercel function in `/api` that looks up prices server side, creates a Stripe Checkout session, and verifies webhooks. Keep secret keys in Vercel environment variables (no VITE_ prefix). Then add the option in `src/services/orderService.js`. The `onlinePayment` flag does nothing until then. Exclude `/api` from the rewrite in vercel.json.
## Limitations
- Orders and messages are sent only when the customer presses send in their email app. Very long orders may be truncated by some apps.
- No database, payment processing, stock reservation or admin panel. Browser data and prices can be altered by users: check every order.
- Product images are simple illustrations; products and prices are demos; legal pages are drafts.
- Newsletter is disabled.
- No package-lock.json is included; run `npm install` once and commit it to lock versions.
- After you have a domain, add sitemap.xml and canonical links. Page titles are set by JavaScript.
