# Professional Full Stack Developer Portfolio

A production-ready personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **EmailJS**. Designed with a refined dark/light theme system, floating sticky navigation, smooth scroll-progress tracking, responsive layout, and an interactive experience timeline featuring bounded logo tracking.

---

## 🌟 Features & Highlights

- **Aesthetic Design System**: Curated color palettes with dynamic dark and light mode support, ambient radial glows, and subtle noise textures.
- **Floating Sticky Pill Navigation**: Sleek desktop pill navbar with backdrop blur, active section indicator powered by `IntersectionObserver`, and mobile menu drawer.
- **Interactive Experience Timeline**: Vertical timeline accurately highlighting real **Techcess Infotech Solutions** roles with a bounded scroll-moving company logo marker that tracks natural page scrolling without layout shifts or flickering.
- **Real EmailJS Gmail Delivery**: Contact form integrated with `@emailjs/browser`, featuring client-side format validation, spam honeypot trap, duplicate-submission protection, and loading/success/warning states.
- **Responsive Layout**: Mobile-first design tested across 320px, 375px, 430px, 768px, 1024px, and 1440px viewports with zero horizontal overflow.
- **Performance & Accessibility (a11y)**: Semantic HTML5 landmarks, visible focus rings, ARIA labels, lightweight SVG assets, and full `prefers-reduced-motion` compliance.
- **Zero Heavy Backends**: 100% static React frontend suitable for instant deployment on Vercel or Netlify without Node.js backend servers, PHP, or database maintenance.

---

## 🛠️ Technology Stack

- **Frontend Core**: React 18 (`react`, `react-dom`)
- **Build System**: Vite 6 (`vite`, `@vitejs/plugin-react`)
- **Styling**: Tailwind CSS 3 (`tailwindcss`, `postcss`, `autoprefixer`) + Global CSS custom properties
- **Icons**: Lucide React (`lucide-react`)
- **Email Delivery**: EmailJS Browser SDK (`@emailjs/browser`)
- **Typography**: Google Fonts (`Inter`, `Instrument Serif`, `JetBrains Mono`)

---

## 📁 Project Structure

```text
Portfolio/
├── public/
│   └── favicon.svg               # Vector SVG gradient favicon
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   └── RightScrollControls.jsx # Circular scroll progress & back-to-top button
│   │   └── layout/
│   │       ├── Header.jsx        # Floating pill navbar & mobile drawer
│   │       ├── Footer.jsx        # Bottom links & copyright
│   │       └── ScrollProgress.jsx # Top reading progress bar
│   ├── config/
│   │   └── site.js               # Centralized content (bio, skills, experience, projects)
│   ├── hooks/
│   │   └── useTheme.jsx          # Dark/light theme provider & persistent storage
│   ├── sections/
│   │   ├── Hero.jsx              # Hero introduction, status badge, action buttons
│   │   ├── About.jsx             # Professional narrative and key highlights
│   │   ├── Impact.jsx            # Engineering impact & deliverable metrics
│   │   ├── Projects.jsx          # Project showcase with tech pills and links
│   │   ├── Skills.jsx            # Categorized toolbox with dashed borders
│   │   ├── Experience.jsx        # Timeline with scroll-moving TS emblem
│   │   ├── Publications.jsx      # Research, documentation & articles
│   │   └── Contact.jsx           # EmailJS Gmail contact form with validation
│   ├── services/
│   │   └── emailService.js       # Isolated EmailJS client-side service
│   ├── styles/
│   │   └── globals.css           # Design tokens, themes, glow and typography
│   ├── App.jsx                   # Main layout integration
│   └── main.jsx                  # React DOM entry point
├── .env.example                  # EmailJS credentials template
├── .gitignore                    # Git exclusion rules
├── index.html                    # HTML5 entry with SEO tags & font preloads
├── package.json                  # Dependencies & npm scripts
├── postcss.config.js             # PostCSS plugins
├── tailwind.config.js            # Tailwind theme tokens & fonts
├── vite.config.js                # Vite build configuration
└── README.md                     # Documentation
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or later (v24.13.0 verified)
- **npm**: v9.0.0 or later

### Installation
1. Clone or navigate to the repository directory:
   ```bash
   cd d:\Projects\Portfolio
   ```
2. Install dependencies:
   ```bash
   npm install
   # Or on Windows PowerShell if execution policies apply:
   npm.cmd install
   ```

### Development
Start the local development server:
```bash
npm run dev
# Or: npm.cmd run dev
```
Open your browser at `http://localhost:3000`.

### Production Build
Generate an optimized static production bundle in `dist/`:
```bash
npm run build
# Or: npm.cmd run build
```

Preview the production build locally:
```bash
npm run preview
# Or: npm.cmd run preview
```

---

## ✉️ EmailJS & Gmail Configuration Guide

The contact form is wired to the official `@emailjs/browser` SDK. To receive messages in your Gmail inbox:

### Step 1: Create an EmailJS Account
1. Visit [EmailJS](https://www.emailjs.com/) and register for a free account (includes 200 free emails/month).

### Step 2: Add an Email Service
1. Go to **Email Services** > **Add New Service**.
2. Select **Gmail**.
3. Connect your Gmail account and grant EmailJS sending authorization.
4. Note your **Service ID** (e.g., `service_gmail`).

### Step 3: Create an Email Template
1. Go to **Email Templates** > **Create New Template**.
2. Configure the template fields matching the frontend parameters:
   - **Subject**: `New Portfolio Message: {{subject}} [{{purpose}}]`
   - **Content**:
     ```text
     You received a new message from your portfolio:

     Name: {{from_name}}
     Email: {{from_email}}
     Topic: {{purpose}}
     Subject: {{subject}}

     Message:
     {{message}}
     ```
   - **To Email**: Your designated Gmail address.
   - **Reply-To**: `{{reply_to}}` (allows direct replies from Gmail back to the sender).
3. Save and note your **Template ID** (e.g., `template_portfolio`).

### Step 4: Retrieve your Public Key
1. Go to **Account** > **General**.
2. Copy your **Public Key** (e.g., `user_xxxxxxxxxxxxxxxxxxxx`).

### Step 5: Configure Environment Variables
1. Create a local `.env` file in the project root:
   ```bash
   cp .env.example .env
   ```
2. Populate the keys:
   ```env
   VITE_EMAILJS_SERVICE_ID=service_gmail
   VITE_EMAILJS_TEMPLATE_ID=template_portfolio
   VITE_EMAILJS_PUBLIC_KEY=user_xxxxxxxxxxxxxxxxxxxx
   ```
3. Restart the Vite development server (`npm run dev`).
4. Test with a test submission to confirm delivery in your Gmail inbox.

> **Security Note:** Vite variables prefixed with `VITE_` are bundled into the client application. They are public keys, not private API secrets. Never commit `.env` or paste personal passwords into source code.

---

## 🌐 Deployment Instructions

### Deploying to Vercel
1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your portfolio repository.
4. Framework Preset will be automatically detected as **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. In **Environment Variables**, add:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
6. Click **Deploy**.

### Deploying to Netlify
1. Sign in to [Netlify](https://www.netlify.com/) and click **Add new site** > **Import an existing project**.
2. Connect your GitHub repository.
3. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. In **Site configuration** > **Environment variables**, define your `VITE_EMAILJS_*` variables.
5. Click **Deploy site**.

---

## 🛡️ Anti-Spam & Security

- **Honeypot Protection**: An invisible input trap is present in the form. Automated bots that fill this field are silently ignored without triggering an API call.
- **Client Validation**: All inputs are checked for length bounds and email format validity before dispatch.
- **Rate Limit & Duplicate Prevention**: The submit button is disabled while an API dispatch is pending.

---

## 📝 Customization

All portfolio content is centralized in **`src/config/site.js`**. You can modify your name, bio, social links, project entries, skills, and experience in one single file.
