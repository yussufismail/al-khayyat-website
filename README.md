# الخياط أبو هلال للمواد الغذائية — النسخة الرسمية للنشر

Next.js Arabic RTL storefront with Postgres orders (COD + WhatsApp), wholesale/contact forms, and password-protected admin order view. Catalog seed: 191 real products / 12 categories exported from the existing artifact. 13 products have no confirmed price and show "اسأل عن السعر"; 29 have placeholder/category imagery flagged in descriptions and need real photos (imageKey preserved).

## Deploy (free)
1. Create a free Postgres database at Neon (neon.tech) or Supabase and copy its connection string.
2. Push this folder to a GitHub repository.
3. Import the repo in Vercel (vercel.com) — framework preset: Next.js.
4. In Vercel > Settings > Environment Variables add `DATABASE_URL`, `ADMIN_PASSWORD` (strong), `NEXT_PUBLIC_WHATSAPP=201006116673`.
5. Deploy. Then seed products once: locally run `DATABASE_URL=... npm run db:init` (or any machine with Node).
6. Open `/admin`, enter ADMIN_PASSWORD to see orders/wholesale/contact messages. Orders also open WhatsApp to the shop.

Accounts Yousef needs: GitHub (already created), Vercel (sign in with GitHub), Neon or Supabase (free). No paid plan required. Custom domain optional later.

## Local
`npm install && npm run dev` — without DATABASE_URL the catalog renders from data/products.json, but order submission requires the database.
