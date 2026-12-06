# Dental Clinic Website

A responsive React + Vite website for a dental clinic, with individual treatment pages, a gallery lightbox, FAQ accordions, a blog, appointment requests, contact enquiries and an optional Express/MongoDB/SMTP backend.

## 1. Requirements

- Node.js 20 or newer
- npm
- A modern browser

## 2. Install and run the frontend

Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## 3. Configure real clinic details first

Edit **`src/data/site.js`**. Update:

- Clinic name and short name
- Phone number in international format (for example `+919876543210`)
- WhatsApp number as digits with country code (for example `919876543210`)
- Email, full postal address, area, city and PIN code
- Opening hours and weekly holidays
- Google Maps embed URL, directions URL and Google Business Profile / review links
- Social media links

Keep `isDemoContent: true` while sample content remains. Set it to `false` only after the clinic reviews the whole website.

### Important sample-content checklist

- The treatment catalogue is illustrative. Remove every treatment the clinic does not actually offer and have descriptions and FAQs reviewed by a registered dental professional.
- Doctor profiles are intentionally not invented. Add only verified clinician names, qualifications, registration details, specialisations and approved photographs.
- The testimonial area does not contain fabricated patient reviews. Add genuine feedback only with permission.
- Gallery photographs are illustrative stock images, not photographs of this clinic. Replace them with actual clinic photographs and obtain permission for identifiable people.
- Add real prices only when the clinic approves them. The site does not invent fees, ratings, awards, experience or medical outcome promises.
- The privacy policy is a starter template and must be reviewed and completed before collecting real patient data.

## 4. Enable appointment requests (backend)

The frontend sends requests to `/api/appointments` and `/api/enquiries`. In development, Vite proxies `/api` to `http://localhost:5000`.

Copy `.env.example` to `.env` and configure **at least one** delivery option:

### Option A — MongoDB storage

Set `MONGODB_URI` to a MongoDB connection string. Appointment requests and contact enquiries will be saved in MongoDB. Treat this database as sensitive personal information: use a strong database user, network access restrictions, backups, least-privilege access and an appropriate retention policy.

### Option B — Email notifications

Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` and `CLINIC_EMAIL`. The server sends the request to the clinic inbox. Use an email account or transactional email provider approved by the clinic.

You can configure both MongoDB and SMTP. With both configured, requests are stored and an email notification is attempted.

Start the API in a second terminal:

```bash
npm run server
```

Then submit a test request from the website. The server exposes `GET /api/health` for a basic configuration check. When neither a database nor an email provider is configured, form submissions return a clear error and are not shown as received.

**A request is not a confirmed appointment.** The clinic must contact the patient and confirm the actual date and time.

## 5. Production build

```bash
npm run build
```

The production files are generated in `dist/`. Configure the server environment and run:

```bash
On Windows PowerShell:

```powershell
$env:NODE_ENV = 'production'
npm run server
```

On macOS/Linux:

```bash
NODE_ENV=production npm run server
```

The Express server serves `dist/` when it exists. Put the site behind HTTPS, configure a real domain and keep `.env` out of source control. If hosting the frontend and API on different origins, configure an explicit origin allowlist and CSRF protection before enabling cross-origin form submissions; this project defaults to a same-origin deployment.

## 6. SEO launch tasks

- Replace the canonical domain placeholder in `public/robots.txt` and `public/sitemap.xml`.
- Add accurate city/area-specific metadata and consistent clinic NAP (name, address, phone) details.
- Add a Google Maps embed and Google Business Profile link only after verifying the clinic listing.
- Set the production canonical URL and social preview image for the real domain.
- Publish `Dentist` / local business structured data only after the name, address, phone and other facts have been verified.
- Submit the sitemap to Google Search Console after launch.

## 7. Suggested pre-launch test list

1. Check each navigation item and all treatment/blog detail URLs.
2. Test mobile navigation at narrow screen widths.
3. Test appointment validation with valid and invalid Indian mobile numbers.
4. Test API submissions only after configuring MongoDB or SMTP.
5. Verify the received request in the database or clinic inbox.
6. Confirm the clinic—not the website—confirms appointment date and time.
7. Test contact form, phone, WhatsApp, maps, external links and footer links with real details.
8. Replace every sample stock photograph; add meaningful alt text.
9. Check privacy, consent, data retention, staff permissions and backups.
10. Test mobile, tablet and desktop layouts; keyboard navigation; accessible contrast; and browser console/network errors.

## Project structure

```text
src/
  components/     Shared layout, cards, forms and FAQ accordion
  data/site.js    Central clinic configuration and editable content
  pages/          Route-level website pages
  App.jsx         React Router setup
  index.css       Responsive design system and page styles
server/
  server.js       Express API, validation, rate limiting, MongoDB and SMTP
public/
  robots.txt
  sitemap.xml
```
