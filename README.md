# 🛡️🔑 KeyGuard - Secure Password Generator

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge)](https://keyguard-fgwc.onrender.com)
[![Python](https://img.shields.io/badge/Python-3.14-blue?style=for-the-badge&logo=python)](https://www.python.org/)
[![Django](https://img.shields.io/badge/Django-6.1-green?style=for-the-badge&logo=django)](https://www.djangoproject.com/)
[![License](https://img.shields.io/badge/License-MIT-emerald?style=for-the-badge)](LICENSE)

**KeyGuard** is a production-ready, full-stack password security toolkit built with **Python**, **Django**, **HTML5**, **CSS3**, and **JavaScript**. It generates cryptographically secure passwords server-side using Python's `secrets` module and provides real-time strength analysis, entropy scoring, crack-time estimation, password auditing, and passphrase generation — all wrapped in a premium dark cybersecurity UI with a soft emerald glow.

## 🎯 Why KeyGuard?

- **End-to-end security workflow** — Generate, audit, compare, and export passwords in one place
- **Privacy-first architecture** — No database, no user accounts, no password storage. Everything stays in the browser except the ephemeral server-side generation
- **Production deployed** — Live on Render with HTTPS, security headers, and rate limiting
- **Responsive by design** — Works seamlessly on phone, tablet, laptop, and desktop
- **100% custom UI** — No third-party UI libraries. Hand-crafted emerald glassmorphism design system

## ✨ Key Features

- 🔐 **Cryptographically Secure Generation** — Server-side `secrets` module, not browser `Math.random()`
- 📏 **Fully Customizable** — Length 8–64, uppercase, lowercase, numbers, symbols, exclusions
- 🚫 **Smart Exclusions** — Remove similar `(Il1O0o)` and ambiguous `{}[]()` characters
- 📊 **Real-time Strength Analysis** — Entropy bits, crack time estimate, 0–100 security score
- 🔍 **Password Audit Tool** — Paste any password to analyze strength, common-password detection, and suggestions
- ⚔️ **Password Compare** — Side-by-side comparison of two passwords
- 🔑 **Passphrase Generator** — Memorable word-based passphrases (3–8 words)
- 🏦 **10 Smart Presets** — Banking, Email, Gaming, Social, Developer, WiFi, Bank Account, Crypto, Medical, Work
- 📋 **One-click Copy / Show-Hide / Regenerate**
- 📄 **TXT Export** — Download generated passwords
- 🔢 **Batch Generation** — Generate up to 10 passwords at once
- 📜 **Session History + Favorites** — Track and save passwords locally
- ✅ **Live Rules Checklist** — Real-time security requirement validation
- 🚫 **Common Password Detection** — Warns against known-breached passwords
- 💡 **Security Tips** — Rotating best-practice tips
- 🌙 **Dark/Light Mode** — Persistent theme preference
- 📱 **Fully Responsive** — Mobile-first design for all screen sizes
- 🔔 **Toast Notifications** — Elegant feedback for every action
- ⌨️ **Keyboard Shortcuts** — Press `Enter` to generate
- 🚀 **Live on Render** — Production-ready with HTTPS, HSTS, secure cookies, and rate limiting

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, password generator, features, security tips, FAQ |
| About | `/about/` | Mission, values, and technology stack |
| How It Works | `/how-it-works/` | Security architecture, entropy, privacy details |
| Contact | `/contact/` | Contact form |
| Privacy Policy | `/privacy/` | Privacy statements |
| Terms of Service | `/terms/` | Usage terms |
| Custom 404 | *(any invalid URL)* | Friendly not-found page |

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Backend** | Python 3.14, Django 6.1 |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Security** | Python `secrets` module (CSPRNG), CSRF protection, rate limiting |
| **Deployment** | Render, WhiteNoise, Gunicorn |
| **No external UI frameworks** | 100% custom CSS with CSS variables and glassmorphism |

## 📁 Project Structure

```
KeyGuard/
│
├── manage.py                  # Django management script
├── requirements.txt           # Project dependencies
├── README.md                  # This file
├── LICENSE                    # MIT License
├── .gitignore                 # Git ignore rules
│
├── keyguard/                  # Project configuration
│   ├── __init__.py
│   ├── settings.py            # Django settings (production security)
│   ├── urls.py                # Root URL configuration
│   ├── asgi.py                # ASGI entry point
│   └── wsgi.py                # WSGI entry point
│
├── generator/                 # Main application
│   ├── __init__.py
│   ├── apps.py                # App configuration
│   ├── urls.py                # App URL routes
│   ├── views.py               # View functions
│   ├── utils.py               # Password generation utilities
│   └── middleware.py          # Rate limiting middleware
│
├── templates/                 # HTML templates
│   ├── base.html              # Base layout (navbar, footer, toasts)
│   ├── index.html             # Home page (hero + generator)
│   ├── about.html             # About page
│   ├── how-it-works.html      # Security/how it works page
│   ├── contact.html           # Contact page
│   ├── privacy.html           # Privacy policy
│   ├── terms.html             # Terms of service
│   ├── login.html             # Login UI
│   ├── signup.html            # Signup UI
│   └── 404.html               # Custom 404 page
│
└── static/                    # Static assets
    ├── css/
    │   └── style.css          # Main stylesheet (emerald theme)
    ├── js/
    │   ├── main.js            # Shared functionality
    │   └── password.js        # Generator logic
    └── images/
        └── favicon.svg        # Emerald shield + key favicon
```

## 🚀 Getting Started

### 🎮 Live Demo

**Try it now:** [https://keyguard-fgwc.onrender.com](https://keyguard-fgwc.onrender.com)
- **Repository:** https://github.com/arpanaprajapati94-do/keyguard

### Prerequisites

- Python 3.12 or higher
- pip

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/arpanaprajapati94-do/keyguard.git
cd keyguard

# 2. Create and activate a virtual environment
python -m venv venv

# On Windows
venv\Scripts\activate
# On macOS/Linux
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Run the development server
python manage.py runserver

# 5. Open your browser
# Visit http://127.0.0.1:8000/
```

### Production Deployment

```bash
# Set environment variables
export DJANGO_SECRET_KEY='your-long-random-secret-key'
export DJANGO_DEBUG='False'
export DJANGO_ALLOWED_HOSTS='keyguard.onrender.com,.onrender.com'

# Collect static files
python manage.py collectstatic --noinput

# Run with a production WSGI server
gunicorn keyguard.wsgi:application
```

## 🧪 Testing & Verification

```bash
python manage.py check           # Verify project configuration
python manage.py check --deploy  # Production security checks
python manage.py runserver       # Start development server
```

## 🔒 Security & Privacy

- **No passwords stored** — Generated passwords exist only in your browser session
- **No database** — No user accounts, no password tables, no data persistence
- **Server-side randomness** — Uses Python's `secrets` module (OS-level CSPRNG)
- **CSRF protected** — All form submissions include CSRF tokens
- **Rate limiting** — API endpoints limited to 20 requests/minute per IP
- **Production headers** — HSTS, secure cookies, HTTPS redirect, X-Frame-Options

## 📝 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

---

**Made with ❤️ by KeyGuard** | Your security starts here. 🛡️🔑
