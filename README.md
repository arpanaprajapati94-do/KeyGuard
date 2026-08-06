# 🛡️🔑 KeyGuard - Secure Password Generator

**KeyGuard** is a production-ready, premium-quality password generator built with **Python**, **Django**, **HTML5**, **CSS3**, and **JavaScript**. It generates cryptographically secure passwords using Python's `secrets` module and provides real-time strength analysis, entropy scoring, and crack-time estimation — all wrapped in a premium dark cybersecurity UI with a soft emerald glow.

![Tech Stack](https://img.shields.io/badge/Python-3.14-blue) ![Django](https://img.shields.io/badge/Django-6.1-green) ![License](https://img.shields.io/badge/License-MIT-emerald) ![Status](https://img.shields.io/badge/Production-Ready-brightgreen)

---

## ✨ Features

- 🔐 **Secure Password Generation** — Uses Python's cryptographically secure `secrets` module
- 📏 **Customizable Length** — Adjustable from 8 to 64 characters
- 🔠 **Character Options** — Uppercase, lowercase, numbers, and symbols toggles
- 🚫 **Exclusion Options** — Exclude similar `(Il1O0o)` and ambiguous `{}[]()` characters
- 📊 **Password Strength Meter** — Weak, Medium, Strong, Very Strong
- 🧮 **Entropy Score** — Real-time Shannon entropy calculation in bits
- ⏱️ **Estimated Crack Time** — Instant brute-force time estimation
- 📋 **Copy to Clipboard** — One-click password copying
- 👁️ **Show/Hide Password** — Toggle password visibility
- 🔄 **Regenerate** — Instantly generate a new password
- 📄 **Export to TXT** — Download passwords as a text file
- 🔢 **Multiple Passwords** — Generate up to 10 at once
- 📜 **Session History** — Track generated passwords (current session only)
- ⌨️ **Keyboard Shortcut** — Press `Enter` to generate
- 🔔 **Toast Notifications** — Elegant feedback for every action
- 🌙 **Dark/Light Mode** — Persistent theme preference with localStorage
- 📱 **Fully Responsive** — Mobile-first design for all devices
- 🎨 **Premium Emerald Glassmorphism UI** — Gradients, glows, and smooth animations
- 🔍 **Password Audit Tool** — Analyze any existing password for strength, entropy, crack time, and suggestions
- 🔑 **Passphrase Generator** — Create memorable, secure word-based passphrases (3–8 words)
- 🏦 **Generator Presets** — One-click presets for Banking, Email, Gaming, Social, Developer, and WiFi
- ✅ **Live Rules Checklist** — Real-time checklist of password security requirements
- 🚫 **Common Password Detection** — Warns if a password appears in a known-breached list
- 💡 **Random Security Tips** — Rotating cybersecurity tips in the generator panel
- 🎯 **Security Score** — 0–100 score for every generated and audited password

---

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, password generator, features, security tips, FAQ |
| About | `/about/` | Mission and values |
| Contact | `/contact/` | Contact form |
| Privacy Policy | `/privacy/` | Privacy statements |
| Terms of Service | `/terms/` | Usage terms |
| Custom 404 | *(any invalid URL)* | Friendly not-found page |

---

## 🛠️ Tech Stack

- **Backend:** Python 3.14, Django 6.1
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Security:** Python `secrets` module (cryptographically secure random)
- **No third-party UI libraries** — 100% custom CSS

---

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
│   └── utils.py               # Password generation utilities
│
├── templates/                 # HTML templates
│   ├── base.html              # Base layout (navbar, footer, toasts)
│   ├── index.html             # Home page (hero + generator)
│   ├── about.html             # About page
│   ├── contact.html           # Contact page
│   ├── privacy.html           # Privacy policy
│   ├── terms.html             # Terms of service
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

---

## 🚀 Getting Started

### Prerequisites

- Python 3.12 or higher
- pip

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/KeyGuard.git
cd KeyGuard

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
export DJANGO_ALLOWED_HOSTS='yourdomain.com,www.yourdomain.com'
export DJANGO_PRODUCTION='True'

# Collect static files
python manage.py collectstatic --noinput

# Run with a production WSGI server (e.g., gunicorn)
gunicorn keyguard.wsgi:application
```

---

## 🎨 Design System

The UI uses a premium emerald cybersecurity theme with glassmorphism effects:

| Element | Color |
|---------|-------|
| Background | `#0B0B0B` |
| Cards | `#18181B` |
| Primary | `#10B981` |
| Secondary | `#22C55E` |
| Accent | `#86EFAC` |
| Text | `#FFFFFF` |
| Muted Text | `#A1A1AA` |
| Border | `rgba(255,255,255,0.08)` |
| Hover | `#27272A` |
| Success | `#22C55E` |
| Warning | `#F59E0B` |
| Error | `#EF4444` |

---

## 🔍 How It Works

### Password Generation

Passwords are generated **server-side** using Python's `secrets` module, which provides a cryptographically secure random number generator. This ensures:

- **Unpredictability** — Results cannot be predicted or reproduced
- **Security** — Suitable for real-world security applications
- **Customization** — Full control over character set and length

### Strength Analysis

The strength meter uses **Shannon entropy** to measure password unpredictability:

```
entropy (bits) = length × log₂(charset_size)
```

- **Weak** (< 45 bits) — Easily cracked
- **Medium** (45–59 bits) — Moderate protection
- **Strong** (60–79 bits) — Good for most accounts
- **Very Strong** (≥ 80 bits) — Excellent protection

### Privacy

KeyGuard is **privacy-first**:
- **No passwords are stored** on any server
- No database models or user accounts
- Password history exists **only in browser memory** during your session
- No tracking or analytics cookies

---

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DJANGO_SECRET_KEY` | Django secret key | Development key |
| `DJANGO_DEBUG` | Enable debug mode | `True` |
| `DJANGO_ALLOWED_HOSTS` | Allowed hostnames | `*` |
| `DJANGO_PRODUCTION` | Enable production security settings | `False` |

---

## 🧪 Testing

```bash
python manage.py check           # Verify project configuration
python manage.py check --deploy  # Production security checks
python manage.py runserver       # Start development server
```

---

## 🔒 Security Best Practices

KeyGuard helps you create strong passwords, but remember:

1. **Use a unique password** for every account
2. **Never reuse passwords** across services
3. **Enable two-factor authentication** wherever possible
4. **Use a reputable password manager** to store credentials
5. **Change compromised passwords immediately**

---

## 🚧 Future Scope

- 🔑 Chrome/Browser extension
- 🧩 Password manager integration
- 📊 Advanced password analytics dashboard
- 🌍 Multi-language support
- 📱 Native mobile applications
- 🔐 User accounts with encrypted vault storage

---

## 📝 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

---

**Made with ❤️ by KeyGuard** | Your security starts here. 🛡️🔑
