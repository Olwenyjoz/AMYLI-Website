# AMYLI Website

> **Educate. Grow. Connect.**

A responsive, multilingual, and modern website for the **Academic Mentorship & Youth Leadership Initiative (AMYLI)**. This platform serves as the digital hub for students, young professionals, and researchers to discover mentorship programmes, explore educational resources, and connect with a community dedicated to building socially responsible young leaders.

## 🚀 Live Demo

You can view the live version of the website here:
**[https://YOUR-USERNAME.github.io/amyli-website/](https://YOUR-USERNAME.github.io/amyli-website/)**
*(Note: Replace this link with your actual GitHub Pages URL once deployed).*

## 📂 Folder Structure

```text
amyli-website/
│
├── assets/
│   └── images/                                # Local images and visual assets
│       ├── amyli-logo.png                     # Main brand logo
│       ├── logo-removebg.png                  # Favicon / transparent logo
│       ├── who-we-are.jpg                     # About section / Hero image
│       ├── Global Learning Horizons Banner.png# Hero background
│       │
│       │   # Team member photos
│       ├── mohammed-alpha-jalloh.jpeg          # Mohammed Alpha Jalloh (CEO, Founder & Project Lead)
│       ├── deborah-n-manga.jpg                # Deborah N. Manga (Project Coordinator)
│       ├── jibrin-muhammad-usman.jpeg         # Jibrin Muhammad Usman (Project Coordinator)
│       ├── ede-maduabuchi-daniel.jpeg         # Ede Maduabuchi Daniel (Advisor)
│       ├── deogracia-olweny.jpeg              # Deogracia Olweny (Acting Secretary)
│       │
│       │   # Programme and content images
│       ├── academic_mentorship.avif           # Programme 01 — Academic mentorship
│       ├── student_adaptation.avif            # Programme 02 — Student adaptation
│       ├── health_wellbeing.avif              # Programme 03 — Health & wellbeing
│       ├── research_development.avif          # Programme 04 — Research development
│       ├── digital_platform.avif              # Explore — Digital platform
│       ├── learning_resources.avif            # Explore — Learning resources
│       └── global_goals.avif                  # Explore — Global Goals contribution
│
├── index.html                                 # Homepage (Hero, About, Team, Contact, etc.)
├── programs.html                              # Dedicated page for detailed programmes
├── explore.html                               # Dedicated page for resources & SDGs
├── styles.css                                 # All styles, variables, media queries
├── script.js                                  # Nav, i18n, modals, carousel, form logic
└── README.md                                  # Project documentation
```

> **Note:** Remote images are also pulled from Unsplash for the programmes and explore hero banners. Local team photos use `.jpg` for some members and `.jpeg` for others — keep the exact extensions shown above to match the references in `script.js`.

## ✨ Key Features

- **Fully Responsive:** Optimized layouts for desktop, tablet, and mobile screens.
- **Multilingual Support (i18n):** Dynamic translation engine supporting **English, Russian, French, Spanish, and Arabic**. Includes full Right-to-Left (RTL) layout support for Arabic.
- **Dark Mode:** A fully functional dark theme that respects user preference and saves to local storage. The tagline *"Educate. Grow. Connect."* remains readable in both light and dark modes.
- **Dedicated Pages:** Multi-page architecture including Home, Programmes, and Explore pages for better content organization.
- **Interactive UI Components:**
  - **Programmes Page:** Detailed content blocks with alternating images.
  - **Team Carousel:** A horizontally scrolling team section with manual navigation arrows.
  - **Team Profile Modal:** Clicking *"View profile"* opens a dialog showing the member's full role, summarized bio, **Competencies**, **Experience**, and verified LinkedIn/X links.
  - **Get Involved:** Interactive CTA cards that auto-select the relevant subject in the contact form.
- **Contact Form:** A compact, structured form that prepares an email draft via the visitor's default email application (`mailto:`) or sends via EmailJS when configured.
- **Accessibility:** Built with semantic HTML, skip-links, keyboard navigation for modals, and ARIA attributes.
- **Security Hardening:** Content-Security-Policy meta tags, HTML escaping, URL sanitization, form input validation, safe `localStorage` access, `rel="noopener noreferrer"` on external links, and no inline event handlers.

## 👥 Team

| Name | Role |
|---|---|
| **Mohammed Alpha Jalloh** | CEO, Founder & Project Lead |
| **Deborah N. Manga** | Project Coordinator |
| **Jibrin Muhammad Usman** | Project Coordinator |
| **Ede Maduabuchi Daniel** | Advisor |
| **Deogracia Olweny** | Acting Secretary |

Full roles, competencies, and experience are shown inside each member's profile modal.

## 🛠 Tech Stack & Tooling

This project is built using standard web technologies. No complex build tools, frameworks, or package managers are required.

- **HTML5:** Semantic structure.
- **CSS3:** Custom properties (variables), Flexbox, CSS Grid, media queries, and responsive typography.
- **Vanilla JavaScript (ES6+):** DOM manipulation, translation engine, modal logic, carousel controls, and form handling.
- **Google Fonts:** [Inter](https://fonts.google.com/specimen/Inter) typeface.
- **Images:** Unsplash (remote banners) and local assets in `assets/images/`.

## 📋 Prerequisites

To run or edit this project, you only need:
- A modern web browser (Chrome, Firefox, Safari, Edge).
- A code editor (like [Visual Studio Code](https://code.visualstudio.com/)).
- *Optional:* [Git](https://git-scm.com/) installed on your machine for version control.

## 💻 Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR-USERNAME/amyli-website.git
   cd amyli-website
   ```

2. **Open the project:**
   - Simply open `index.html` in your browser, **or**
   - Use a local server (recommended so relative paths and CSP behave correctly):
     ```bash
     # Python 3
     python -m http.server 8000

     # Node.js (if npx is available)
     npx serve .
     ```
   - Then visit `http://localhost:8000`.

3. **Edit content:**
   - Text and translations: `script.js` → `translations` object.
   - Team members and bios: `script.js` → `teamMembers` array.
   - Styles and theme variables: `styles.css`.

## ⚙️ Configuration

### EmailJS (optional)

To enable direct email sending from the contact form, open `script.js` and replace:

```javascript
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
```

If these remain as placeholders, the form gracefully falls back to a `mailto:` draft.

### Google Form link (optional)

In `index.html`, the volunteer CTA button uses:

```html
data-form-url="https://forms.gle/YOUR_GOOGLE_FORM_ID"
```

Replace with your own Google Form URL, or leave it as-is to fall back to the contact form.

## 🌐 Deployment (GitHub Pages)

1. Push your changes to the `main` branch.
2. In your repository settings, go to **Pages** → **Source** and select `main` / root.
3. Wait a minute, then visit `https://YOUR-USERNAME.github.io/amyli-website/`.

For stronger security than `<meta>` tags can provide, add response headers at your host/CDN:

```http
Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.jsdelivr.net; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://images.unsplash.com; connect-src 'self' https://api.emailjs.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
```

## 🌍 Supported Languages

| Code | Language | Direction |
|---|---|---|
| `en` | English | LTR |
| `ru` | Русский | LTR |
| `fr` | Français | LTR |
| `es` | Español | LTR |
| `ar` | العربية | RTL |

Language selection is remembered in `localStorage` under the key `amyli-language`.

## 🎨 Theme

Light and dark themes are toggled by the moon/sun button in the header. The preference is stored in `localStorage` under the key `amyli-theme`.

## 📄 License

© 2026 AMYLI. All rights reserved.

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature-name`.
3. Commit your changes: `git commit -m "feat: describe your change"`.
4. Push to the branch: `git push origin feature/your-feature-name`.
5. Open a Pull Request.

## 📬 Contact

- **Email:** [info.amyli26@gmail.com](mailto:info.amyli26@gmail.com)
- **Phone:** +7 977 590-99-60

---

**AMYLI — Educate. Grow. Connect.**