================================================================================
RAZA ALI ANJUM — DEVELOPER PORTFOLIO WEBSITE
================================================================================

1. OVERVIEW
This is a static, responsive developer portfolio built with HTML5, CSS3,
Bootstrap 5, Vanilla JavaScript, Bootstrap Icons, Google Fonts, and AOS.
No Node.js, npm, PHP, or backend server is required to run the site.

2. HOW TO RUN LOCALLY
- Extract the ZIP archive.
- Double-click `index.html` (or open it in Chrome, Edge, Firefox, or Safari).
- An internet connection is only used to load Bootstrap 5, Bootstrap Icons,
  Google Fonts, and AOS from their public CDNs.

3. FOLDER STRUCTURE
portfolio/
├── index.html                          # Main portfolio page
├── README.txt                          # Setup & customization instructions
├── css/
│   └── style.css                       # Custom dark-navy & cyan design system
├── js/
│   └── script.js                       # Project data, filters, typing & form logic
├── assets/
│   ├── images/
│   │   ├── raza-professional.png       # Studio-retouched portrait photo
│   │   └── projects/                   # Custom SVG project thumbnails (8)
│   ├── icons/
│   │   └── favicon.svg                 # RA monogram favicon
│   └── cv/
│       └── Raza_Ali_Anjum_CV.pdf       # Downloadable CV PDF
└── projects/                           # 6 standalone UI concept demos
    ├── saas-landing-page/index.html
    ├── agency-website/index.html
    ├── ecommerce-demo/index.html
    ├── ai-saas-landing/index.html
    ├── developer-portfolio/index.html
    └── cybersecurity-website/index.html

4. HOW TO ADD GITHUB REPOSITORY OR LIVE DEMO URLS LATER
- Open `js/script.js` and locate the `PORTFOLIO_PROJECTS` array near the top.
- For any project, paste your public URL into `repoUrl: ""` or `liveUrl: ""`.
- The corresponding GitHub or Live Demo button will appear automatically.

5. UPDATING YOUR CV OR PORTRAIT
- Replace `assets/cv/Raza_Ali_Anjum_CV.pdf` with any updated PDF using the same
  filename, and the "Download CV" buttons will automatically serve it.
- Replace `assets/images/raza-professional.png` if you wish to swap your photo.
