# Sara Girls PG — Website

Next.js marketing site for Sara Girls PG (Aliganj, Lucknow): branches, rooms, enquiry flow, and WhatsApp-first conversion.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Content configuration

| File | Purpose |
|------|---------|
| `src/config/site.ts` | Phone, WhatsApp, site URL, feature flags |
| `src/data/branches.ts` | Four branches — update names, addresses, photos |
| `src/data/facilities.ts` | Set `verified: true` after owner confirmation |
| `src/data/rooms.ts` | Room categories, pricing when confirmed |
| `src/data/faqs.ts` | Owner-approved FAQ answers |

## Enquiry form

By default, submit opens WhatsApp with a prefilled message. Enable `siteConfig.features.enquiryBackendEnabled` and wire `/api/enquiry` to Supabase when ready.

## Deploy

Optimized for [Vercel](https://vercel.com). Set `NEXT_PUBLIC_SITE_URL` in project environment variables.