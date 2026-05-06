# Ameh Allen EV Authority Website
**Live Domain:** amehallen.online

## 📁 File Structure
```
ameh-allen-ev/
├── index.html       ← Main website file
├── styles.css       ← All styling & responsive layout
├── script.js        ← Interactions, animations, form
├── founder.jpg      ← ⚠️ ADD YOUR PHOTO HERE (rename to founder.jpg)
├── netlify.toml     ← Netlify deployment config
└── README.md        ← This file
```

## 🚀 Deploying to Netlify

### Option A: Drag & Drop (Easiest)
1. Go to [netlify.com](https://netlify.com) → Log in
2. Click **"Add new site" → "Deploy manually"**
3. Drag and drop the entire `ameh-allen-ev` folder into the dropzone
4. Your site will be live instantly at a Netlify URL
5. Then go to **Domain settings** → Add custom domain: `amehallen.online`

### Option B: Netlify CLI
```bash
npm install -g netlify-cli
cd ameh-allen-ev
netlify deploy --prod
```

## 📸 Adding Your Photo
1. Name your photo file exactly: `founder.jpg`
2. Place it in the `ameh-allen-ev` folder (same folder as index.html)
3. For best results: portrait orientation, minimum 800×1000px, professional attire

## ✏️ Customising Content
- **Services text** → Edit in `index.html`, find each `<div class="service-card">`
- **About bio** → Find `<section id="about">` in `index.html`
- **Partner logos** → Replace `partner-fallback` spans with actual logo images
- **LinkedIn URL** → Search for `linkedin.com/in/amehallen` and replace with your actual LinkedIn URL
- **Colors** → Change CSS variables at top of `styles.css` under `:root {}`

## 📞 Contact Info Embedded
- **Email:** amehallenowoicho@gmail.com
- **Phone:** +234 816 612 6966
- **WhatsApp:** +234 902 919 9992
- **Address:** Abuja, FCT, Nigeria
- **Website:** amehallen.online

## 🌐 Domain Setup on Netlify
1. After deploying, go to **Site settings → Domain management**
2. Click **"Add custom domain"**
3. Enter: `amehallen.online`
4. Update your DNS at your domain registrar:
   - Add an **A record** pointing to Netlify's IP: `75.2.60.5`
   - Or add a **CNAME** pointing `www` to your Netlify subdomain

## ⚡ Features
- Animated preloader
- Sticky responsive navbar with dropdown menus
- Hero section with parallax background
- 7 detailed service sections with images
- Founder profile page
- OEM partners section (BYD, Geely, Mikano, Changan, GAC, Carwin)
- Contact form (opens email client directly)
- WhatsApp link button
- LinkedIn link button
- Booking consultation form
- Scroll reveal animations
- Mobile responsive (all screen sizes)
- Ticker tape scroll
- Back-to-top button
