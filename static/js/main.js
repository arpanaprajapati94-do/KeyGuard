/* ============================================================
   KeyGuard - Main JavaScript
   Handles theme toggle, navbar, footer year, toasts, animations
   ============================================================ */

(function () {
    'use strict';

    /* ---------- Theme Toggle ---------- */
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;
    const STORAGE_KEY = 'keyguard-theme';

// Set initial theme from localStorage or default to dark
    function initTheme() {
        const savedTheme = localStorage.getItem(STORAGE_KEY);
        const theme = savedTheme || 'dark';
        root.setAttribute('data-theme', theme);
    }

    // Apply saved theme on page load (restores persistent preference)
    initTheme();

    function toggleTheme() {
        const current = root.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem(STORAGE_KEY, next);
        showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled', 'info');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    /* ---------- Navbar Toggle (mobile) ---------- */
    const navToggle = document.getElementById('navToggle');
    const navCenter = document.getElementById('navMenu');
    const navRight = document.querySelector('.nav-right');

    function toggleMobileMenu() {
        const isOpen = navCenter.classList.toggle('open');
        navToggle.classList.toggle('active', isOpen);
        navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (navRight) {
            navRight.classList.toggle('open', isOpen);
        }
    }

    if (navToggle && navCenter) {
        navToggle.addEventListener('click', toggleMobileMenu);

        // Close menu when a nav link is clicked
        const allLinks = navCenter.querySelectorAll('a');
        if (navRight) {
            navRight.querySelectorAll('a').forEach(function (link) {
                allLinks.push(link);
            });
        }
        allLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                navCenter.classList.remove('open');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                if (navRight) {
                    navRight.classList.remove('open');
                }
            });
        });
    }

    // Close menu on outside click
    document.addEventListener('click', function (e) {
        if (navCenter && navCenter.classList.contains('open')) {
            if (!navCenter.contains(e.target) && !navToggle.contains(e.target) && (!navRight || !navRight.contains(e.target))) {
                navCenter.classList.remove('open');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                if (navRight) {
                    navRight.classList.remove('open');
                }
            }
        }
    });

    /* ---------- Navbar scroll effect ---------- */
    const navbar = document.querySelector('.navbar');
    function handleScroll() {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 20);
        }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    /* ---------- Footer year ---------- */
    const footerYear = document.getElementById('footerYear');
    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    /* ---------- Toast Notifications ---------- */
    function showToast(message, type) {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast ' + (type || 'info');
        toast.setAttribute('role', 'status');

        const icons = {
            success: '✓',
            error: '✕',
            info: 'ℹ'
        };
        const icon = document.createElement('span');
        icon.className = 'toast-icon';
        icon.textContent = icons[type] || icons.info;

        const text = document.createElement('span');
        text.textContent = message;

        toast.appendChild(icon);
        toast.appendChild(text);
        container.appendChild(toast);

        // Remove after 3.5 seconds
        setTimeout(function () {
            toast.classList.add('removing');
            toast.addEventListener('animationend', function () {
                toast.remove();
            });
        }, 3500);
    }

    // Expose showToast globally for use in other scripts
    window.showToast = showToast;

    /* ---------- Scroll Reveal Animation ---------- */
    const animateElements = document.querySelectorAll('.animate-in');

    function revealOnScroll() {
        animateElements.forEach(function (el) {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top < windowHeight - 50) {
                el.classList.add('visible');
            }
        });
    }

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        animateElements.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        // Fallback for browsers without IntersectionObserver
        window.addEventListener('scroll', revealOnScroll, { passive: true });
        revealOnScroll();
    }

    /* ---------- FAQ Accordion ---------- */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
        const question = item.querySelector('.faq-question');
        if (!question) return;
        question.addEventListener('click', function () {
            const isOpen = item.classList.contains('open');
            // Close all
            faqItems.forEach(function (other) {
                other.classList.remove('open');
                const btn = other.querySelector('.faq-question');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });
            // Toggle clicked
            if (!isOpen) {
                item.classList.add('open');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

/* ---------- Smooth anchor scrolling with offset ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId.length > 1) {
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const navbar = document.querySelector('.navbar');
                    const navbarHeight = navbar ? navbar.offsetHeight : 80;
                    const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
                    window.scrollTo({ top: top, behavior: 'smooth' });
                }
            }
        });
    });

    /* ---------- Hero Typing Effect ---------- */
    const typedText = document.getElementById('typedText');
    if (typedText) {
        const phrases = [
            'The ultimate password security toolkit.',
            'Generate unbreakable passwords in seconds.',
            'Audit your passwords for vulnerabilities.',
            'Create memorable, secure passphrases.',
            'Your digital security starts here.'
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function type() {
            const current = phrases[phraseIndex];
            if (deleting) {
                charIndex--;
            } else {
                charIndex++;
            }
            typedText.textContent = current.substring(0, charIndex);
            let delay = deleting ? 40 : 80;
            if (!deleting && charIndex === current.length) {
                delay = 2000;
                deleting = true;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                delay = 400;
            }
            setTimeout(type, delay);
        }
        type();
    }

    /* ---------- Animated Counters ---------- */
    const counters = document.querySelectorAll('.stat-value[data-count]');
    if (counters.length && 'IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-count'), 10);
                    const duration = 1500;
                    const start = performance.now();
                    function update(now) {
                        const progress = Math.min((now - start) / duration, 1);
                        const value = Math.floor(progress * target);
                        el.textContent = value + 'K+';
                        if (progress < 1) {
                            requestAnimationFrame(update);
                        }
                    }
                    requestAnimationFrame(update);
                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(function (el) {
            counterObserver.observe(el);
        });
    }

})();
