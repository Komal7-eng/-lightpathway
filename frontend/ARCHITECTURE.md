# LightPathWay: project architecture

| Folder | Purpose |
|---|---|
| `app/` | Pages (one folder per route) and global styles |
| `components/layout/` | Navbar, footer, site-wide pieces |
| `components/sections/` | Big page sections (hero, collection, testimonials) |
| `components/ui/` | Small reusable pieces (buttons, headers) |
| `content/` | Products, services and journal posts as typed data. Edit here, not in components |
| `lib/` | Site settings (`site.ts`) and helpers (`whatsapp.ts`) |
| `features/` | Reserved space for future AI, cart, booking, account and admin features |
| `public/images/` | Crystal and hero images |
| `_archive/` | Retired first-draft code, kept for reference only (not built) |

## Design system
All colours, fonts and motion tokens are defined once in `app/globals.css`.
Use the classes (`bg-ivory`, `text-botanical`, `border-gold`, `font-heading`),
never raw hex values.

## Routes
`/`, `/shop`, `/healing-services`, `/tarot-readings`, `/about`, `/journal`, `/contact`

## Rules
No fake checkout, testimonials, counts or prices. A product with no `priceInr`
shows "Enquire on WhatsApp".
