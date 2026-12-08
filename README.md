# Reliable Fire Services

Modern React + TypeScript + Vite web application for **Reliable Fire Services** (`https://thereliablefireservices.com/`), rebuilt from scratch with an architectural industrial UI, interactive React Three Fiber hero extinguisher, structured service divisions, verified project portfolio, and direct WhatsApp/phone quote flows.

## Local Development & Preview

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

## Optional Contact Form Integration

By default, quote enquiries prepare a structured brief and open a pre-filled WhatsApp enquiry to `9762629002` (with clipboard copy and direct `tel:+919762629002` calling), because no form backend endpoint was published on the reference site. To connect an authorized JSON POST endpoint:

```bash
VITE_CONTACT_FORM_ENDPOINT=https://your-authorized-endpoint.example/submit npm run build
```

## Legacy Snapshot Checkpoint

The original WordPress scrape and viewer remain recoverable in Git via branch `archive/legacy-wp` and tag `legacy-wp-checkpoint`.

