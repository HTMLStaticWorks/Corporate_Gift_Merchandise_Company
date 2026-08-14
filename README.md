# GiftHub - B2B Corporate Gifting Master HTML Template

## Overview
GiftHub is a premium, production-ready HTML template tailored for B2B corporate gifting, branded merchandise, and bulk promotional items. It features a sophisticated "luxury-refined" aesthetic using a Lora + Plus Jakarta Sans typography pairing and a professional color palette.

## Key Features
- **Fully Responsive:** Adapts from large desktop to small mobile (360px).
- **Dark Mode Support:** Managed via `data-theme="dark"` and persistent `localStorage`.
- **RTL Support:** Toggleable via the `dir="rtl"` attribute with complete logical CSS properties.
- **Client Dashboard:** A custom B2B portal for order tracking, artwork uploads, and KPI monitoring.
- **Semantic & Accessible:** WCAG 2.1 AA compliant, semantic HTML5 structure.

## File Structure
```
gifthub/
├── index.html
├── home2.html
├── products.html
├── customization.html
├── our-work.html
├── blog.html
├── blog-single.html
├── contact.html
├── login.html
├── register.html
├── dashboard.html
├── 404.html
├── coming-soon.html
├── assets/
│   ├── css/
│   │   ├── style.css    (Core design system, variables, layouts)
│   │   ├── rtl.css      (RTL-specific overrides)
│   ├── js/
│   │   ├── main.js      (Interactivity, theming, RTL toggles)
│   │   └── dashboard.js (Client dashboard logic)
└── README.md
```

## Customization Instructions
### 1. Colors
Open `assets/css/style.css` and locate the `:root` block to modify the CSS variables.
- `--color-primary`: Navy/Charcoal
- `--color-accent`: Terracotta/Amber

### 2. Dark Mode
Dark mode colors are controlled via the `[data-theme="dark"]` selector in `style.css`.

### 3. Integrations
- **Contact Form:** Add your Formspree/Netlify endpoint to the `<form action="...">` attribute in `contact.html`.
- **Newsletter:** Replace the placeholder in `coming-soon.html` with your Mailchimp embed code.

## Code Quality
- Built using vanilla HTML/CSS/JS (No bulky frameworks).
- Icons provided by Phosphor Icons via CDN.
- Images sourced from Unsplash.
