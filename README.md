# 🛡️ KeyGuard — Secure Password Generator

> A modern Django-based password security toolkit for generating, analyzing, auditing, and managing strong passwords.

[![Python](https://img.shields.io/badge/Python-3.14-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![Django](https://img.shields.io/badge/Django-5.1-092E20?logo=django&logoColor=white)](https://www.djangoproject.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Deployment](https://img.shields.io/badge/Deployed-Render-46E3B7?logo=render&logoColor=black)](https://keyguard-fgwc.onrender.com)

**Live Demo:** https://keyguard-fgwc.onrender.com  
**GitHub Repository:** https://github.com/arpanaprajapati94-do/keyguard

---

## 📌 Overview

**KeyGuard** is a production-ready password security toolkit built with **Python and Django**.

It provides a complete workflow for creating and evaluating strong passwords, including cryptographically secure password generation, real-time strength analysis, entropy scoring, crack-time estimation, password auditing, password comparison, and memorable passphrase generation.

The application features a custom **dark cybersecurity interface with an emerald glassmorphism design**, responsive layouts, security-focused functionality, and production deployment on Render.

---

## ✨ Key Features

### 🔐 Secure Password Generation

- Cryptographically secure password generation using Python's `secrets` module
- Custom password length from **8–64 characters**
- Uppercase and lowercase character selection
- Numbers and symbols
- Character exclusion options
- Smart exclusion of similar and ambiguous characters

### 📊 Password Security Analysis

- Real-time password strength analysis
- Entropy calculation
- Security score from **0–100**
- Estimated password crack time
- Live security rules checklist
- Common password detection
- Security recommendations

### 🔍 Password Audit

Analyze an existing password and receive:

- Strength evaluation
- Entropy information
- Crack-time estimation
- Common-password warnings
- Improvement suggestions

### ⚔️ Password Comparison

Compare two passwords side-by-side to determine which one provides better security.

### 🔑 Passphrase Generator

Generate memorable and secure passphrases using:

- 3–8 words
- Randomized word combinations
- Easy-to-remember formats

### 🏦 Smart Password Presets

KeyGuard provides ready-to-use presets for different scenarios:

- 🏦 Banking
- 📧 Email
- 🎮 Gaming
- 📱 Social Media
- 💻 Developer
- 📶 Wi-Fi
- 💳 Bank Account
- ₿ Crypto
- 🏥 Medical
- 💼 Work

### ⚡ Productivity Features

- One-click password copying
- Show / hide password
- Password regeneration
- Batch generation of up to 10 passwords
- TXT export
- Local session history
- Local favorites
- Toast notifications
- Keyboard shortcuts
- Dark / light mode
- Responsive mobile interface

---

## 📄 Pages

| Page | Route | Description |
|---|---|---|
| 🏠 Home | `/` | Password generator, strength analysis, features and security tips |
| ℹ️ About | `/about/` | Project mission and technology information |
| ⚙️ How It Works | `/how-it-works/` | Security architecture and password concepts |
| 📩 Contact | `/contact/` | Contact form |
| 🔐 Login | `/login/` | Login interface |
| 📝 Sign Up | `/signup/` | Registration interface |
| 🔒 Privacy Policy | `/privacy/` | Privacy information |
| 📄 Terms of Service | `/terms/` | Terms and usage information |
| 🚫 404 | Any invalid URL | Custom error page |

---

## 🛠️ Tech Stack

### Backend

- **Python**
- **Django**
- **Gunicorn**
- **WhiteNoise**

### Frontend

- **HTML5**
- **CSS3**
- **Vanilla JavaScript**

### Security

- Python `secrets` module
- CSRF protection
- Rate limiting
- Secure cookies
- HTTPS
- HSTS
- Security headers

### Deployment

- **Render**
- **Gunicorn**
- **WhiteNoise**

---

## 📁 Project Structure

```text
KeyGuard/
│
├── manage.py
├── requirements.txt
├── README.md
├── LICENSE
├── .gitignore
│
├── keyguard/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
│
├── generator/
│   ├── __init__.py
│   ├── apps.py
│   ├── urls.py
│   ├── views.py
│   ├── utils.py
│   └── middleware.py
│
├── templates/
│   ├── base.html
│   ├── index.html
│   ├── about.html
│   ├── how-it-works.html
│   ├── contact.html
│   ├── privacy.html
│   ├── terms.html
│   ├── login.html
│   ├── signup.html
│   └── 404.html
│
└── static/
    ├── css/
    │   └── style.css
    │
    ├── js/
    │   ├── main.js
    │   └── password.js
    │
    └── images/
        └── favicon.svg
```

---

## 🚀 Getting Started

### Prerequisites

* Python 3.12+
* pip
* Git

### 1. Clone the Repository

```bash
git clone https://github.com/arpanaprajapati94-do/keyguard.git
cd keyguard
```

### 2. Create a Virtual Environment

#### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

#### macOS / Linux

```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run Django Checks

```bash
python manage.py check
```

### 5. Start the Development Server

```bash
python manage.py runserver
```

Open:

```text
http://127.0.0.1:8000/
```

---

## 🔐 Environment Variables

For production deployment, configure:

```env
DJANGO_SECRET_KEY=your-secure-secret-key
DJANGO_DEBUG=False
DJANGO_ALLOWED_HOSTS=your-domain.onrender.com
```

> ⚠️ Never commit real secret keys or sensitive environment variables to GitHub.

---

## 🚀 Production Deployment

KeyGuard is deployed on **Render** using Gunicorn and WhiteNoise.

### Production Configuration

```bash
python manage.py collectstatic --noinput
```

### Production Server

```bash
gunicorn keyguard.wsgi:application
```

### Live Application

```text
https://keyguard-fgwc.onrender.com
```

---

## 🧪 Testing & Verification

Run Django configuration checks:

```bash
python manage.py check
```

Run production security checks:

```bash
python manage.py check --deploy
```

Run the development server:

```bash
python manage.py runserver
```

---

## 🔒 Security & Privacy

KeyGuard follows a privacy-first approach.

### No Password Storage

Generated passwords are not stored in a database.

### Cryptographically Secure Randomness

Password generation uses Python's:

```python
secrets
```

module instead of browser-based `Math.random()`.

### CSRF Protection

Django CSRF protection is enabled for form submissions.

### Rate Limiting

Password-generation endpoints are protected against excessive requests.

### Production Security

The deployed application uses:

* HTTPS
* HSTS
* Secure cookies
* CSRF protection
* X-Frame-Options
* Security headers
* Rate limiting

> ⚠️ Avoid entering passwords that you currently use for sensitive accounts into any online password-auditing service.

---

## 📱 Responsive Design

KeyGuard is designed to work across:

* 🖥️ Desktop
* 💻 Laptop
* 📱 Mobile
* 📲 Tablet

The interface adapts to different screen sizes while maintaining usability and readability.

---

## 🎨 UI & Design

KeyGuard uses a custom cybersecurity-inspired design system featuring:

* 🌑 Dark-first interface
* 💚 Emerald accent theme
* ✨ Soft glow effects
* 🪟 Glassmorphism cards
* 📱 Responsive layouts
* 🎯 Clear visual hierarchy
* ⚡ Smooth interactions
* 🔔 Modern toast notifications

The interface is built using custom HTML, CSS, and JavaScript without relying on a major third-party UI framework.

---

## 🔮 Future Enhancements

* [ ] Advanced password health dashboard
* [ ] Additional password presets
* [ ] Enhanced accessibility
* [ ] Automated security testing
* [ ] Progressive Web App support
* [ ] Multi-language support
* [ ] Improved password analytics

---

## 🤝 Contributing

Contributions and suggestions are welcome.

### Steps

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/your-feature
```

3. Make your changes
4. Commit your changes

```bash
git add .
git commit -m "Add your feature"
```

5. Push your branch

```bash
git push origin feature/your-feature
```

6. Open a Pull Request

---

## 👩‍💻 Author

**Arpana B. Prajapati**

* GitHub: [https://github.com/arpanaprajapati94-do](https://github.com/arpanaprajapati94-do)
* LinkedIn: [https://linkedin.com/in/arpana-b-prajapati-4239a235b](https://linkedin.com/in/arpana-b-prajapati-4239a235b)

---

## 📄 License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for details.

---

## ⭐ Support

If you find KeyGuard useful or interesting, consider giving the repository a ⭐ on GitHub.

---

<div align="center">

## 🛡️ KeyGuard

**Secure • Private • Simple**

Built with ❤️ using Python & Django.

</div>
# KeyGuard
