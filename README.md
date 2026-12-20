# Stephy Mobile

A responsive single-page website for **Stephy Mobile** — smartphones, accessories and phone repairs.

## Files
- `index.html` — page structure and content
- `styles.css` — styling (responsive, mobile menu)
- `script.js` — product list, filters, repair-booking form

## Customise
- **Address / phone:** replace the `[...]` placeholders in the Contact section of `index.html`.
- **Phones & prices:** edit the `products` array at the top of `script.js`.
- **Map:** replace the map placeholder with a Google Maps embed `<iframe>`.
- **Repair form:** currently front-end only; hook it up to WhatsApp, email or a form service to receive bookings.

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploy
Enable **GitHub Pages** (Settings → Pages → Deploy from branch `main`, folder `/root`).
