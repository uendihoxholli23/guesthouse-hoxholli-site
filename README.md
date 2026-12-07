# Guesthouse Hoxholli – website (Next.js)

Bilingual (EN/SQ), WhatsApp booking, live Google reviews carousel, availability from Airbnb/Booking calendars.

## 1. Run it on your computer
1. Install Node.js (nodejs.org, LTS).
2. In this folder: `npm install`, then `npm run dev`, open http://localhost:3000

## 2. Settings (copy `.env.example` to `.env.local`)
**Google reviews (live)**
- Google Cloud Console → create project → enable "Places API (New)" → create an API key (restrict it to Places API). Billing must be enabled; check Google's current pricing.
- Find your Place ID with Google's "Place ID Finder" (search "Guesthouse Hoxholli"). It starts with `ChIJ`.
- Put both in `GOOGLE_API_KEY` and `GOOGLE_PLACE_ID`. Google returns up to 5 reviews. Keep the "Google" label shown (it is, by default).
- Without these, the site shows reviews you write in `data/reviews.json`:
  `[{"name":"Anna","from":"Germany","src":"Booking.com","rating":5,"text":{"en":"…","sq":"…"}}]`

**Availability (no double bookings)**
- Airbnb: Calendar → Availability → Connect calendars → Export calendar → copy link → `AIRBNB_ICAL`.
- Booking.com: Extranet → Rates & Availability → Sync calendars (if offered for your property) → `BOOKING_ICAL`.
- Direct bookings: make a Google Calendar called "Hoxholli bookings". When a WhatsApp guest books, add an all-day event for their dates. Put that calendar's secret iCal address in `EXTRA_ICAL` AND import it into Airbnb and Booking (their "Import calendar" option). Then every channel blocks every other one.
- The site hides nothing, but if a guest picks taken dates it warns them and disables the WhatsApp button.

## 3. Put it online (free)
1. Create a GitHub account, upload this folder as a repository.
2. vercel.com → Import the repo → add the same settings under Environment Variables → Deploy.
3. Buy a domain (e.g. hoxholli.com) and connect it in Vercel → Settings → Domains.

## 4. Photos
Put images in `public/photos/` (e.g. `room1.jpg`) and ask Claude to add a gallery.

## Photos, price and menu (new)
- **Photos:** put your pictures in `public/photos/` with the names in `data/site.json` (exterior.jpg, bedroom1.jpg, bedroom2.jpg, living.jpg, garden.jpg, balcony.jpg). Add or rename entries there. Use JPG, ideally under 400 KB each.
- **Price:** in `data/site.json` set `"pricePerNight": 45` (a number). The site then shows "From €45 per night" and an estimated total in the booking form. With `null` it shows "Ask us for today's rates".
- **Menu:** fill `data/menu.json`, for example:
  `{"categories":[{"name":{"en":"Breakfast","sq":"Mëngjesi"},"items":[{"name":{"en":"Local breakfast","sq":"Mëngjes vendas"},"desc":{"en":"Eggs, cheese, bread, jam","sq":"Vezë, djathë, bukë, reçel"},"price":"€5"}]}]}`
  While `categories` is empty, the Menu section is hidden.
- All outside links (WhatsApp, Google Maps, reviews) open in a new tab. Links within the page (like "Book") scroll in the same tab.

## Prices, season and lek
In `data/site.json`: `prices` (per night in €; `"default"` plus months by number, e.g. `"7":60`), `openMonths` (months open, 4–10 = April–October) and `lekRate` (backup EUR→ALL rate). The lek rate is fetched daily automatically; `lekRate` is only used if that fails. Dates outside the open months show a warning and block the WhatsApp button.

**Prices per guest:** in `data/site.json`, `prices.default` is the normal season and `"7"`, `"8"` are July and August; each lists the price per night for 1, 2, 3 and 4 guests.

**Update:** prices are now the same all season: `prices` in `data/site.json` lists the price per night for 1, 2, 3 and 4 guests.

## Speed
Images are served through `next/image` (automatic resizing, AVIF/WebP, lazy loading). Still, shrink your originals to about 1600 px wide and under 400 KB before adding them to `public/photos/`. Restart `npm run dev` after updating `next.config.js`.
