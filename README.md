# Guesthouse Hoxholli

A bilingual (English and Albanian) website for a guesthouse in Gramsh, Albania. Guests check dates and prices, then send a booking request on WhatsApp. Dates already booked on Airbnb or Booking.com are blocked.

[Live site](https://guesthouse-hoxholli-site.vercel.app)

## Features

- **Availability check:** reads Airbnb, Booking.com and direct-booking calendars.
- **WhatsApp booking:** sends the dates and number of guests in a ready-made message.
- **Price estimate:** in euro and Albanian lek.
- **Two languages:** English and Albanian.
- **Content:** photo gallery, menu, local places and reviews.

## Tech stack

- Next.js 15 and React 19
- Node.js (LTS)
- Hosted on Vercel

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/uendihoxholli23/guesthouse-hoxholli-site.git
   cd guesthouse-hoxholli-site
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file in the project root:
   ```bash
   # Calendar links (iCal)
   AIRBNB_ICAL=
   BOOKING_ICAL=
   EXTRA_ICAL=

   # Optional: Google reviews
   GOOGLE_API_KEY=
   GOOGLE_PLACE_ID=
   ```
4. Start the app and open http://localhost:3000:
   ```bash
   npm run dev
   ```

## Usage

| To change | Edit |
|---|---|
| Prices, open months, lek rate, gallery | `data/site.json` |
| Menu | `data/menu.json` |
| Local places | `data/area.json` |
| Manual reviews | `data/reviews.json` |
| Texts in both languages | `lib/i18n.js` |
| Photos | `public/photos/` |

## Deployment

Import the repository in Vercel, add the variables above under **Settings → Environment Variables**, then deploy. Redeploy after changing a variable.

## Avoiding double bookings

1. Create a Google Calendar for direct bookings and set its secret iCal address as `EXTRA_ICAL`.
2. Import that address into Airbnb and Booking.com, and connect those two to each other.
3. For each direct booking, add an all-day event for the nights only. For check-in 4 April and check-out 6 April, enter 4–5 April.

Syncing is not instant, so also block the dates by hand on Airbnb and Booking.com.

## Contributing

Please open an issue before sending a pull request.

## License

All rights reserved. The code and photos may not be reused without permission.
