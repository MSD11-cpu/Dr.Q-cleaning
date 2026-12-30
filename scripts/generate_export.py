import os
import shutil
import zipfile

BASE_DIR = '/app/applet'
EXPORT_HTML_DIR = os.path.join(BASE_DIR, 'public/export')
WP_THEME_DIR = os.path.join(BASE_DIR, 'wordpress-theme/dr-q-cleaning-theme')
IMAGES_SRC = os.path.join(BASE_DIR, 'public/assets/images')

os.makedirs(os.path.join(EXPORT_HTML_DIR, 'assets/css'), exist_ok=True)
os.makedirs(os.path.join(EXPORT_HTML_DIR, 'assets/js'), exist_ok=True)
os.makedirs(os.path.join(EXPORT_HTML_DIR, 'assets/images'), exist_ok=True)

os.makedirs(os.path.join(WP_THEME_DIR, 'assets/css'), exist_ok=True)
os.makedirs(os.path.join(WP_THEME_DIR, 'assets/js'), exist_ok=True)
os.makedirs(os.path.join(WP_THEME_DIR, 'assets/images'), exist_ok=True)

# Copy all images
for f in os.listdir(IMAGES_SRC):
    src_f = os.path.join(IMAGES_SRC, f)
    if os.path.isfile(src_f):
        shutil.copy(src_f, os.path.join(EXPORT_HTML_DIR, 'assets/images', f))
        shutil.copy(src_f, os.path.join(WP_THEME_DIR, 'assets/images', f))

shutil.copy(os.path.join(IMAGES_SRC, 'hero_team.jpg'), os.path.join(WP_THEME_DIR, 'screenshot.png'))

# --- 1. CSS FILE ---
CSS_CONTENT = """/*
 * Dr. Q Cleaning & Fumigation Services
 * Global Stylesheet - Pure CSS3
 */

:root {
  --primary-blue: #0056D2;
  --primary-hover: #0043A8;
  --navy: #0F172A;
  --light-blue-bg: #F0F6FE;
  --whatsapp-green: #25D366;
  --text-dark: #1E293B;
  --text-muted: #64748B;
  --border-color: #E2E8F0;
  --font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-family);
  color: var(--text-dark);
  background-color: #ffffff;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

/* Announcement Bar */
.top-announcement {
  background-color: var(--primary-blue);
  color: #ffffff;
  padding: 0.5rem 0;
  font-size: 0.8125rem;
}

.top-announcement .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.top-announcement a {
  color: #E0E7FF;
  font-weight: 600;
  margin-left: 1rem;
}

.top-announcement a:hover {
  color: #ffffff;
}

/* Header */
.site-header {
  background: #ffffff;
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 100;
}

.site-header .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 5rem;
}

.logo img {
  height: 3.25rem;
  width: auto;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 2rem;
  list-style: none;
}

.nav-link {
  font-weight: 600;
  font-size: 0.9375rem;
  color: #334155;
  transition: color 0.2s;
}

.nav-link:hover, .nav-link.active {
  color: var(--primary-blue);
}

.header-cta {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 700;
  border-radius: 0.375rem;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
  text-align: center;
}

.btn-primary {
  background-color: var(--primary-blue);
  color: #ffffff;
}

.btn-primary:hover {
  background-color: var(--primary-hover);
}

.btn-whatsapp {
  background-color: var(--whatsapp-green);
  color: #ffffff;
}

.btn-whatsapp:hover {
  filter: brightness(1.05);
}

.btn-outline {
  background: #ffffff;
  border: 1px solid var(--border-color);
  color: var(--text-dark);
}

.btn-outline:hover {
  background: #F8FAFC;
}

/* Mobile Menu Toggle */
.mobile-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
}

@media (max-width: 900px) {
  .nav-menu {
    display: none;
    position: absolute;
    top: 5rem;
    left: 0;
    right: 0;
    background: #ffffff;
    flex-direction: column;
    padding: 1.5rem;
    border-bottom: 1px solid var(--border-color);
    box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
  }
  .nav-menu.open {
    display: flex;
  }
  .mobile-toggle {
    display: block;
  }
  .header-cta .btn {
    display: none;
  }
}

/* Hero Section */
.hero-section {
  padding: 4rem 0 5rem 0;
  background: radial-gradient(circle at 50% 15%, rgba(0, 86, 210, 0.08) 0%, rgba(240, 246, 254, 0.6) 45%, #ffffff 100%);
  text-align: center;
}

.hero-tag {
  display: inline-block;
  padding: 0.25rem 0.875rem;
  background: #EFF6FF;
  border: 1px solid #BFDBFE;
  color: var(--primary-blue);
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  margin-bottom: 1.5rem;
}

.hero-title {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  color: var(--navy);
  line-height: 1.15;
  margin-bottom: 1.25rem;
  max-width: 850px;
  margin-left: auto;
  margin-right: auto;
}

.hero-subtitle {
  font-size: 1.125rem;
  color: #475569;
  max-width: 700px;
  margin: 0 auto 2rem auto;
}

.hero-cta {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.hero-image {
  margin-top: 3.5rem;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
  border: 4px solid #ffffff;
}

/* Services Grid */
.section {
  padding: 5rem 0;
}

.section-bg {
  background-color: #F8FAFC;
}

.section-header {
  text-align: center;
  max-width: 700px;
  margin: 0 auto 3rem auto;
}

.section-header .tag {
  color: var(--primary-blue);
  font-weight: 800;
  font-size: 0.75rem;
  text-transform: uppercase;
}

.section-header h2 {
  font-size: 2.25rem;
  font-weight: 800;
  color: var(--navy);
  margin-top: 0.25rem;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
}

.grid-4 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}

.card {
  background: #ffffff;
  border: 1px solid var(--border-color);
  border-radius: 0.75rem;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
}

.card-img {
  width: 100%;
  aspect-ratio: 16/10;
  object-fit: cover;
}

.card-body {
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-body h3 {
  font-size: 1.125rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: var(--navy);
}

.card-body p {
  font-size: 0.875rem;
  color: var(--text-muted);
  line-height: 1.6;
}

/* Before After Slider */
.slider-container {
  background: var(--navy);
  color: #ffffff;
  border-radius: 1rem;
  padding: 2.5rem;
  margin: 3rem 0;
}

.comparison-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 16/10;
  overflow: hidden;
  border-radius: 0.5rem;
  user-select: none;
}

.comparison-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.comparison-overlay {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  overflow: hidden;
  width: 50%;
}

.comparison-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 4px;
  background: #ffffff;
  cursor: ew-resize;
}

/* FAQ Accordion */
.faq-item {
  background: #ffffff;
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  margin-bottom: 0.75rem;
  overflow: hidden;
}

.faq-question {
  width: 100%;
  padding: 1.25rem;
  text-align: left;
  background: none;
  border: none;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.faq-answer {
  padding: 0 1.25rem 1.25rem 1.25rem;
  font-size: 0.875rem;
  color: #475569;
  display: none;
}

.faq-item.active .faq-answer {
  display: block;
}

/* Footer */
.site-footer {
  background: #020617;
  color: #94A3B8;
  padding: 4rem 0 2rem 0;
  font-size: 0.875rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.5fr;
  gap: 2.5rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid #1E293B;
}

.footer-col h4 {
  color: #ffffff;
  font-size: 0.875rem;
  text-transform: uppercase;
  margin-bottom: 1rem;
}

.footer-col ul {
  list-style: none;
}

.footer-col li {
  margin-bottom: 0.5rem;
}

.footer-col a:hover {
  color: #ffffff;
}

.footer-bottom {
  padding-top: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.75rem;
}

/* Floating WhatsApp */
.floating-whatsapp {
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  background: var(--whatsapp-green);
  color: #ffffff;
  padding: 0.875rem 1.25rem;
  border-radius: 9999px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 10px 15px -3px rgba(0,0,0,0.3);
  z-index: 99;
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
}
"""

with open(os.path.join(EXPORT_HTML_DIR, 'assets/css/style.css'), 'w') as f:
    f.write(CSS_CONTENT)

with open(os.path.join(WP_THEME_DIR, 'assets/css/style.css'), 'w') as f:
    f.write(CSS_CONTENT)

# --- 2. JAVASCRIPT FILE ---
JS_CONTENT = """/*
 * Dr. Q Cleaning & Fumigation Services
 * Vanilla JavaScript interactions
 */

document.addEventListener('DOMContentLoaded', function () {
  // Mobile Menu Toggle
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', function () {
      navMenu.classList.toggle('open');
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    const btn = item.querySelector('.faq-question');
    if (btn) {
      btn.addEventListener('click', function () {
        item.classList.toggle('active');
      });
    }
  });

  // Before After Slider
  const compWrapper = document.querySelector('.comparison-wrapper');
  const compOverlay = document.querySelector('.comparison-overlay');
  const compHandle = document.querySelector('.comparison-handle');

  if (compWrapper && compOverlay && compHandle) {
    let isDown = false;

    function move(clientX) {
      const rect = compWrapper.getBoundingClientRect();
      const x = clientX - rect.left;
      let percent = (x / rect.width) * 100;
      percent = Math.min(Math.max(percent, 0), 100);
      compOverlay.style.width = percent + '%';
      compHandle.style.left = percent + '%';
    }

    compHandle.addEventListener('mousedown', () => isDown = true);
    window.addEventListener('mouseup', () => isDown = false);
    window.addEventListener('mousemove', (e) => {
      if (isDown) move(e.clientX);
    });

    compHandle.addEventListener('touchstart', () => isDown = true);
    window.addEventListener('touchend', () => isDown = false);
    window.addEventListener('touchmove', (e) => {
      if (isDown) move(e.touches[0].clientX);
    });
  }

  // Quote Calculator Logic
  const quoteForm = document.getElementById('quoteForm');
  const estimateDisplay = document.getElementById('estimateDisplay');

  const basePricing = {
    residential: { studio: 25000, '1-2-bed': 38000, '3-4-bed': 55000, '5plus-bed': 80000 },
    'deep-cleaning': { studio: 40000, '1-2-bed': 65000, '3-4-bed': 95000, '5plus-bed': 140000 },
    recurring: { studio: 20000, '1-2-bed': 32000, '3-4-bed': 48000, '5plus-bed': 70000 },
    fumigation: { studio: 30000, '1-2-bed': 45000, '3-4-bed': 65000, '5plus-bed': 95000 },
    commercial: { studio: 35000, '1-2-bed': 50000, '3-4-bed': 75000, '5plus-bed': 110000 },
  };

  function updateEstimate() {
    if (!quoteForm || !estimateDisplay) return;
    const service = quoteForm.service ? quoteForm.service.value : 'residential';
    const size = quoteForm.propertySize ? quoteForm.propertySize.value : '1-2-bed';
    const freq = quoteForm.frequency ? quoteForm.frequency.value : 'one-time';

    const serviceRates = basePricing[service] || basePricing.residential;
    let base = serviceRates[size] || 45000;

    let discount = 0;
    if (freq === 'weekly') discount = 0.20;
    else if (freq === 'bi-weekly') discount = 0.15;
    else if (freq === 'monthly') discount = 0.10;

    let total = Math.round(base * (1 - discount));
    estimateDisplay.textContent = '₦' + total.toLocaleString();
  }

  if (quoteForm) {
    quoteForm.addEventListener('change', updateEstimate);
    updateEstimate();
  }
});
"""

with open(os.path.join(EXPORT_HTML_DIR, 'assets/js/main.js'), 'w') as f:
    f.write(JS_CONTENT)

with open(os.path.join(WP_THEME_DIR, 'assets/js/main.js'), 'w') as f:
    f.write(JS_CONTENT)

print("CSS & JS written successfully.")
