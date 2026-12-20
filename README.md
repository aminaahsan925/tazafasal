# TazaFasal

Cold storage by the crate near the mandi. Farmers book by voice in Punjabi or Urdu, keep their crop fresh, and get daily sell-or-wait advice.

A student project for Aspire Pakistan National Idea Bank 2026.

## What the site does

- **Landing page:** the problem, how it works, the pilot plan.
- **Storage cost calculator:** crates × days × rent, and whether waiting for a better price pays.
- **Booking form:** with voice input (Chrome/Edge). Sends the booking to the team on WhatsApp.
- **Cold-store owners:** list spare space on WhatsApp.

## Set the WhatsApp number

Edit `js/config.js` and put the team's number in international format, without `+` or spaces:

```js
window.TAZAFASAL = { whatsappNumber: "923001234567" };
```

Until it is set, bookings are shown on screen for the farmer to copy.

## Run locally

It is a static site with no build step. Open `index.html`, or serve the folder:

```
python -m http.server 8000
```

## Deploy

Hosted on GitHub Pages from the `main` branch root.

Photos from Pexels and Unsplash (free to use under their licenses).
