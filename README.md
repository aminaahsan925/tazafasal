# TazaFasal

Cold storage by the crate near the mandi. Farmers book by voice in Punjabi or Urdu, keep their crop fresh, and get daily sell-or-wait advice.

A student project for Aspire Pakistan National Idea Bank 2026.

**Live site:** https://tazafasal.vercel.app (English, Urdu and Punjabi: add `?lang=ur` or `?lang=pa`)  
**Team dashboard:** https://tazafasal.vercel.app/admin.html  
**Business model:** https://tazafasal.vercel.app/business-model.html (store your crop, get cash now, sell when the price is right)

Hosted on Vercel, connected to this GitHub repo: every push to `main` goes live automatically.

## What it does

- **Landing page:** the problem, how it works, the pilot plan.
- **Storage cost calculator:** crates × days × rent, and whether waiting for a better price pays.
- **Booking form:** voice input (Chrome/Edge). Saves the booking in the database, allots a cold room with free space, and gives the farmer a booking number like `TF-4B7E0D`. If the server can't be reached, it falls back to WhatsApp.
- **Cold-store owners:** a form to list spare space.
- **Team dashboard** (`admin.html`): sign in, see bookings live, change their status, add cold rooms and daily mandi prices, see sell-or-wait advice for each farmer with a WhatsApp message in Urdu, read cold-store leads, download bookings as CSV.

## Backend: how it is kept safe

The backend is [Supabase](https://supabase.com) (PostgreSQL). Everything is in `supabase/schema.sql`.

- **Row level security on every table.** The public website key can only call three functions: `create_booking`, `create_partner_lead` and `public_stats`, and read prices. It can never read farmers' names or phone numbers.
- **Server-side checks.** Names, phone numbers (Pakistani mobiles only, saved as `923001234567`), crops, crate counts and days are all checked in the database, not just in the browser.
- **Spam limits.** At most 3 bookings per phone number per day, 60 bookings per minute overall, 2 cold-store leads per number per day, plus a hidden honeypot field that catches bots.
- **No double booking.** Rooms are locked while a booking is allotted, so two farmers booking at the same moment can't overfill a room.
- **Team only.** Only signed-in users listed in `team_members` can see or change bookings, rooms and prices.

## Set up the backend (about 10 minutes)

1. Create a free project at [supabase.com](https://supabase.com). Pick the region closest to Pakistan (e.g. Mumbai or Singapore).
2. Open **SQL Editor → New query**, paste the whole of `supabase/schema.sql`, and press **Run**.
3. Open **Project Settings → API**. Copy the **Project URL** and the **anon public** key into `js/config.js`:

   ```js
   window.TAZAFASAL = {
     supabaseUrl: "https://YOUR-PROJECT.supabase.co",
     supabaseAnonKey: "YOUR-ANON-KEY",
     whatsappNumber: "923001234567"
   };
   ```

   The anon key is meant to be public. Never put the **service_role** key in this site.
4. **Add a team member:** in **Authentication → Users → Add user**, create a user with an email and password. Then run this in the SQL Editor, with their email:

   ```sql
   insert into public.team_members (user_id)
   select id from auth.users where email = 'teammate@example.com';
   ```
5. In **Authentication → Sign In / Providers**, turn off **Allow new users to sign up**, so only people you add can have accounts.
6. Open `admin.html`, sign in, add your first cold room and today's prices. Bookings from the website now show up there live.

## Set the WhatsApp number

Put the team's number in `js/config.js` (`whatsappNumber`), in international format without `+` or spaces. It is used for the WhatsApp fallback and for "Message us" links.

## Run locally

It is a static site with no build step. Open `index.html`, or serve the folder:

```
python -m http.server 8000
```

## Deploy

Hosted on GitHub Pages from the `main` branch root.

Photos from Pexels and Unsplash (free to use under their licenses).
