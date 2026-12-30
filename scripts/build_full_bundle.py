import os
import shutil
import zipfile

BASE_DIR = '/app/applet'
EXPORT_HTML_DIR = os.path.join(BASE_DIR, 'public/export')
WP_THEME_DIR = os.path.join(BASE_DIR, 'wordpress-theme/dr-q-cleaning-theme')

os.makedirs(EXPORT_HTML_DIR, exist_ok=True)
os.makedirs(WP_THEME_DIR, exist_ok=True)
os.makedirs(os.path.join(WP_THEME_DIR, 'assets/css'), exist_ok=True)
os.makedirs(os.path.join(WP_THEME_DIR, 'assets/js'), exist_ok=True)
os.makedirs(os.path.join(WP_THEME_DIR, 'assets/images'), exist_ok=True)
os.makedirs(os.path.join(EXPORT_HTML_DIR, 'assets/css'), exist_ok=True)
os.makedirs(os.path.join(EXPORT_HTML_DIR, 'assets/js'), exist_ok=True)
os.makedirs(os.path.join(EXPORT_HTML_DIR, 'assets/images'), exist_ok=True)

IMAGES_SRC = os.path.join(BASE_DIR, 'public/assets/images')
for f in os.listdir(IMAGES_SRC):
    src_f = os.path.join(IMAGES_SRC, f)
    if os.path.isfile(src_f):
        shutil.copy(src_f, os.path.join(EXPORT_HTML_DIR, 'assets/images', f))
        shutil.copy(src_f, os.path.join(WP_THEME_DIR, 'assets/images', f))

if os.path.exists(os.path.join(IMAGES_SRC, 'hero_team.jpg')):
    shutil.copy(os.path.join(IMAGES_SRC, 'hero_team.jpg'), os.path.join(WP_THEME_DIR, 'screenshot.png'))

# --- WORDPRESS STYLE.CSS (with standard theme headers) ---
WP_STYLE_CSS = """/*
Theme Name: Dr. Q Cleaning & Fumigation Services
Theme URI: https://wa.me/2348137361625
Author: Dr. Q Design Team
Author URI: https://wa.me/2348137361625
Description: Premium, custom-engineered WordPress theme built specifically for Dr. Q Cleaning & Fumigation Services in Lagos, Nigeria. Features conversion-focused layouts, quote request forms, WhatsApp booking, and responsive UI.
Version: 1.0.0
Requires at least: 6.0
Tested up to: 6.7
Requires PHP: 7.4
License: GNU General Public License v2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html
Text Domain: dr-q-cleaning
Tags: custom-header, custom-menu, featured-images, full-width-template, theme-options, translation-ready
*/

@import url('assets/css/style.css');
"""

with open(os.path.join(WP_THEME_DIR, 'style.css'), 'w') as f:
    f.write(WP_STYLE_CSS)

# --- WORDPRESS FUNCTIONS.PHP ---
WP_FUNCTIONS_PHP = """<?php
/**
 * Dr. Q Cleaning & Fumigation Services Theme Functions
 *
 * @package DrQCleaning
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly
}

function dr_q_theme_setup() {
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo', array(
        'height'      => 80,
        'width'       => 260,
        'flex-height' => true,
        'flex-width'  => true,
    ));
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    add_theme_support('responsive-embeds');

    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Navigation Menu', 'dr-q-cleaning'),
        'footer'  => __('Footer Services Menu', 'dr-q-cleaning'),
    ));
}
add_action('after_setup_theme', 'dr_q_theme_setup');

function dr_q_enqueue_assets() {
    // Google Fonts - Plus Jakarta Sans
    wp_enqueue_style(
        'dr-q-google-fonts',
        'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
        array(),
        null
    );

    // Theme Main Stylesheet
    wp_enqueue_style(
        'dr-q-theme-style',
        get_stylesheet_uri(),
        array('dr-q-google-fonts'),
        '1.0.0'
    );

    // Theme Main JavaScript
    wp_enqueue_script(
        'dr-q-theme-script',
        get_template_directory_uri() . '/assets/js/main.js',
        array(),
        '1.0.0',
        true
    );
}
add_action('wp_enqueue_scripts', 'dr_q_enqueue_assets');

// Helper to get phone and whatsapp
function dr_q_phone() {
    return '0813 736 1625';
}

function dr_q_whatsapp_url() {
    return 'https://wa.me/2348137361625';
}
"""

with open(os.path.join(WP_THEME_DIR, 'functions.php'), 'w') as f:
    f.write(WP_FUNCTIONS_PHP)

# --- WORDPRESS HEADER.PHP ---
WP_HEADER_PHP = """<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<!-- Signature Blue Promotional Announcement Bar -->
<div class="top-announcement">
    <div class="container">
        <span>A cleaner space starts here — request your cleaning quote today.</span>
        <div>
            <span>Tel: <?php echo esc_html(dr_q_phone()); ?></span>
            <a href="<?php echo esc_url(dr_q_whatsapp_url()); ?>" target="_blank" rel="noopener">WhatsApp 24/7</a>
        </div>
    </div>
</div>

<!-- Header -->
<header class="site-header">
    <div class="container">
        <div class="logo">
            <a href="<?php echo esc_url(home_url('/')); ?>">
                <?php if (has_custom_logo()) : ?>
                    <?php the_custom_logo(); ?>
                <?php else : ?>
                    <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/drq-logo.jpg'); ?>" alt="<?php bloginfo('name'); ?>">
                <?php endif; ?>
            </a>
        </div>

        <button class="mobile-toggle" aria-label="Toggle Navigation">☰</button>

        <nav>
            <?php
            if (has_nav_menu('primary')) {
                wp_nav_menu(array(
                    'theme_location' => 'primary',
                    'container'      => false,
                    'menu_class'     => 'nav-menu',
                ));
            } else {
                echo '<ul class="nav-menu">
                    <li><a href="' . esc_url(home_url('/')) . '" class="nav-link active">Home</a></li>
                    <li><a href="' . esc_url(home_url('/about')) . '" class="nav-link">About Us</a></li>
                    <li><a href="' . esc_url(home_url('/services')) . '" class="nav-link">Services</a></li>
                    <li><a href="' . esc_url(home_url('/gallery')) . '" class="nav-link">Gallery</a></li>
                    <li><a href="' . esc_url(home_url('/contact')) . '" class="nav-link">Contact</a></li>
                </ul>';
            }
            ?>
        </nav>

        <div class="header-cta">
            <a href="<?php echo esc_url(home_url('/quote')); ?>" class="btn btn-primary">Request a Quote</a>
        </div>
    </div>
</header>
"""

with open(os.path.join(WP_THEME_DIR, 'header.php'), 'w') as f:
    f.write(WP_HEADER_PHP)

# --- WORDPRESS FOOTER.PHP ---
WP_FOOTER_PHP = """<!-- Footer -->
<footer class="site-footer">
    <div class="container">
        <div class="footer-grid">
            <div class="footer-col">
                <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/drq-logo.jpg'); ?>" alt="Dr. Q" style="height: 48px; background: #fff; padding: 4px; border-radius: 4px; margin-bottom: 1rem;">
                <p>Dr. Q Cleaning & Fumigation Services (The Cleaning Doctor’s) is Lagos’ premier residential, commercial, recurring maid, and pest eradication specialists.</p>
                <p style="margin-top: 1rem;">
                    <strong>Office:</strong> 87 Tokunbo Street, Lagos Island, Lagos 101223<br>
                    <strong>Phone / WhatsApp:</strong> <?php echo esc_html(dr_q_phone()); ?><br>
                    <strong>Email:</strong> drqcleaningservices@gmail.com
                </p>
            </div>

            <div class="footer-col">
                <h4>Quick Links</h4>
                <ul>
                    <li><a href="<?php echo esc_url(home_url('/')); ?>">Home</a></li>
                    <li><a href="<?php echo esc_url(home_url('/about')); ?>">About Dr. Q</a></li>
                    <li><a href="<?php echo esc_url(home_url('/services')); ?>">Cleaning Services</a></li>
                    <li><a href="<?php echo esc_url(home_url('/gallery')); ?>">Project Gallery</a></li>
                    <li><a href="<?php echo esc_url(home_url('/contact')); ?>">Contact Us</a></li>
                    <li><a href="<?php echo esc_url(home_url('/quote')); ?>">Request a Quote</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h4>Services</h4>
                <ul>
                    <li><a href="<?php echo esc_url(home_url('/residential-cleaning')); ?>">Residential Cleaning</a></li>
                    <li><a href="<?php echo esc_url(home_url('/commercial-cleaning')); ?>">Commercial & Offices</a></li>
                    <li><a href="<?php echo esc_url(home_url('/recurring-cleaning')); ?>">Recurring Maid Service</a></li>
                    <li><a href="<?php echo esc_url(home_url('/fumigation')); ?>">Pest Fumigation</a></li>
                    <li><a href="<?php echo esc_url(home_url('/deep-cleaning')); ?>">Deep Cleaning</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h4>Connect With Us</h4>
                <p>Follow our projects and real before/after transformations on social media:</p>
                <p style="margin-top: 0.75rem;">
                    <a href="https://www.instagram.com/drq.cleaningservices/" target="_blank" rel="noopener">Instagram: @drq.cleaningservices</a><br>
                    <a href="https://www.tiktok.com/@drq.cleaningservices" target="_blank" rel="noopener">TikTok: @drq.cleaningservices</a><br>
                    <a href="<?php echo esc_url(dr_q_whatsapp_url()); ?>" target="_blank" rel="noopener">WhatsApp Direct: 0813 736 1625</a>
                </p>
            </div>
        </div>

        <div class="footer-bottom">
            <div>&copy; <?php echo date('Y'); ?> Dr. Q Cleaning & Fumigation Services. All rights reserved.</div>
            <div>Lekki · Ikoyi · Victoria Island · Ajah · Lagos Island · Across Lagos</div>
        </div>
    </div>
</footer>

<!-- Floating WhatsApp Button -->
<a href="<?php echo esc_url(dr_q_whatsapp_url()); ?>" class="floating-whatsapp" target="_blank" rel="noopener">
    💬 Chat with us
</a>

<?php wp_footer(); ?>
</body>
</html>
"""

with open(os.path.join(WP_THEME_DIR, 'footer.php'), 'w') as f:
    f.write(WP_FOOTER_PHP)

# --- WORDPRESS FRONT-PAGE.PHP ---
WP_FRONT_PAGE = """<?php
/**
 * Template Name: Homepage Template
 *
 * @package DrQCleaning
 */

get_header();
?>

<!-- Hero Section -->
<section class="hero-section">
    <div class="container">
        <span class="hero-tag">Dr. Q Cleaning & Fumigation Services · Lagos</span>
        <h1 class="hero-title">A Cleaner, Healthier Space for Your Home or Business</h1>
        <p class="hero-subtitle">
            Professional residential and commercial cleaning, recurring cleaning services and fumigation in Lagos. Let Dr. Q help you enjoy a cleaner, healthier and better-maintained space.
        </p>

        <div class="hero-cta">
            <a href="<?php echo esc_url(home_url('/quote')); ?>" class="btn btn-primary">Request a Quote</a>
            <a href="<?php echo esc_url(dr_q_whatsapp_url()); ?>" target="_blank" rel="noopener" class="btn btn-whatsapp">Chat on WhatsApp</a>
        </div>

        <div class="hero-image">
            <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/hero_team.jpg'); ?>" alt="Dr. Q Professional Cleaning Crew in Lagos">
        </div>
    </div>
</section>

<!-- Services Grid -->
<section class="section">
    <div class="container">
        <div class="section-header">
            <span class="tag">What We Can Do For You</span>
            <h2>Our Cleaning Services in Lagos</h2>
            <p>From routine apartment cleaning to commercial deep cleans, sofa steam cleaning, and post-construction cleanup.</p>
        </div>

        <div class="grid-4">
            <div class="card">
                <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/service_residential.jpg'); ?>" class="card-img" alt="Residential Cleaning">
                <div class="card-body">
                    <h3>Residential Apartment Cleaning</h3>
                    <p>Thorough cleaning of apartments, flats and duplexes covering kitchens, bathrooms, and living spaces.</p>
                    <a href="<?php echo esc_url(home_url('/residential-cleaning')); ?>" class="btn btn-outline" style="margin-top: 1rem;">Learn More</a>
                </div>
            </div>

            <div class="card">
                <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/service_deepclean.jpg'); ?>" class="card-img" alt="Deep Cleaning">
                <div class="card-body">
                    <h3>Top-to-Bottom Deep Clean</h3>
                    <p>Detailed scrubbing of homes and offices covering inside appliances, grout, skirting, and neglected spaces.</p>
                    <a href="<?php echo esc_url(home_url('/deep-cleaning')); ?>" class="btn btn-outline" style="margin-top: 1rem;">Learn More</a>
                </div>
            </div>

            <div class="card">
                <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/service_standard.jpg'); ?>" class="card-img" alt="Recurring Cleaning">
                <div class="card-body">
                    <h3>Recurring Maid Service</h3>
                    <p>Routine scheduled maintenance of your home on a weekly, bi-weekly or monthly basis.</p>
                    <a href="<?php echo esc_url(home_url('/recurring-cleaning')); ?>" class="btn btn-outline" style="margin-top: 1rem;">Learn More</a>
                </div>
            </div>

            <div class="card">
                <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/service_fumigation.jpg'); ?>" class="card-img" alt="Fumigation">
                <div class="card-body">
                    <h3>Pest Control & Fumigation</h3>
                    <p>Safe, certified eradication of pests, bed bugs, mosquitoes, and rodents with thermal fogging.</p>
                    <a href="<?php echo esc_url(home_url('/fumigation')); ?>" class="btn btn-outline" style="margin-top: 1rem;">Learn More</a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Before and After -->
<section class="section section-bg">
    <div class="container">
        <div class="section-header">
            <span class="tag">Proven Visual Evidence</span>
            <h2>Real Cleaning. Real Results.</h2>
            <p>Explore our real project transformations across Lagos.</p>
        </div>

        <div class="slider-container">
            <div class="comparison-wrapper">
                <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/after_kitchen.jpg'); ?>" class="comparison-img" alt="After Cleaning">
                <div class="comparison-overlay">
                    <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/before_kitchen.jpg'); ?>" class="comparison-img" alt="Before Cleaning" style="width: 100%; max-width: none;">
                </div>
                <div class="comparison-handle"></div>
            </div>
            <p style="text-align: center; margin-top: 1rem; font-size: 0.8125rem; color: #94A3B8;">
                ↔ Drag slider to see Before and After
            </p>
        </div>
    </div>
</section>

<!-- FAQs -->
<section class="section">
    <div class="container" style="max-width: 800px;">
        <div class="section-header">
            <span class="tag">Have Questions? We Have Answers</span>
            <h2>Frequently Asked Questions</h2>
        </div>

        <div class="faq-item">
            <button class="faq-question">How much does cleaning cost? <span>+</span></button>
            <div class="faq-answer">The cost depends on factors such as property size, type of clean, and frequency. Request an instant quote online or chat on WhatsApp.</div>
        </div>
        <div class="faq-item">
            <button class="faq-question">Do you provide both residential and commercial cleaning? <span>+</span></button>
            <div class="faq-answer">Yes, Dr. Q provides cleaning for homes, apartments, offices, Airbnb spaces, and commercial properties across Lagos.</div>
        </div>
        <div class="faq-item">
            <button class="faq-question">What areas in Lagos do you cover? <span>+</span></button>
            <div class="faq-answer">We regularly serve Lekki, Ajah, Ikoyi, Victoria Island, Banana Island, Oniru, Ikate, Chevron, Sangotedo, Ikeja, and more.</div>
        </div>
        <div class="faq-item">
            <button class="faq-question">Do I need to provide cleaning supplies? <span>+</span></button>
            <div class="faq-answer">No. Our uniformed crew arrives with all industrial machines, scrubbers, vacuums, and eco-friendly products required.</div>
        </div>
    </div>
</section>

<?php
get_footer();
?>
"""

with open(os.path.join(WP_THEME_DIR, 'front-page.php'), 'w') as f:
    f.write(WP_FRONT_PAGE)

# --- WORDPRESS INDEX.PHP (Fallback) ---
WP_INDEX_PHP = """<?php
/**
 * Main Template Fallback
 *
 * @package DrQCleaning
 */

get_header();
?>
<section class="section">
    <div class="container">
        <?php
        if (have_posts()) :
            while (have_posts()) : the_post();
                the_title('<h1>', '</h1>');
                the_content();
            endwhile;
        endif;
        ?>
    </div>
</section>
<?php
get_footer();
?>
"""

with open(os.path.join(WP_THEME_DIR, 'index.php'), 'w') as f:
    f.write(WP_INDEX_PHP)

# --- WORDPRESS PAGE-SERVICE-AREAS.PHP ---
WP_SERVICE_AREAS_PHP = """<?php
/**
 * Template Name: Lagos Service Areas
 *
 * @package DrQCleaning
 */

get_header();
?>
<section class="hero-section">
    <div class="container">
        <span class="hero-tag">📍 Lagos Coverage & Fast Dispatch</span>
        <h1 class="hero-title">Cleaning & Fumigation Services Across Lagos</h1>
        <p class="hero-subtitle">Same-day and scheduled mobile van dispatch across Lekki, Ikoyi, Victoria Island, Ajah, Ikeja, and Surulere.</p>
        <div class="hero-cta">
            <a href="<?php echo esc_url(home_url('/quote')); ?>" class="btn btn-primary">Request a Quote</a>
            <a href="<?php echo esc_url(dr_q_whatsapp_url()); ?>" target="_blank" rel="noopener" class="btn btn-whatsapp">WhatsApp Dispatch</a>
        </div>
    </div>
</section>

<section class="section">
    <div class="container">
        <div class="section-header">
            <span class="tag">Local Neighborhoods</span>
            <h2>Rapid On-Site Cleaning Across Lagos</h2>
            <p>Our uniformed technicians arrive with all machines and eco-friendly supplies.</p>
        </div>
        <div class="grid-3">
            <div class="card">
                <div class="card-body">
                    <span class="tag">Island Lagos · Under 45 mins</span>
                    <h3>Lekki (Phase 1, Phase 2, Chevron)</h3>
                    <p>Residential apartment cleaning, duplex scrubbing, Airbnb turnover, and pest fumigation across Lekki Phase 1 and Chevron Drive.</p>
                    <a href="<?php echo esc_url(dr_q_whatsapp_url()); ?>" target="_blank" class="btn btn-outline" style="margin-top:1rem;">Book Lekki Dispatch</a>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <span class="tag">Island Lagos · Priority Dispatch</span>
                    <h3>Ikoyi & Banana Island</h3>
                    <p>White-glove luxury residential and executive corporate office cleaning, marble floor scrubbing, and odourless fumigation.</p>
                    <a href="<?php echo esc_url(dr_q_whatsapp_url()); ?>" target="_blank" class="btn btn-outline" style="margin-top:1rem;">Book Ikoyi Dispatch</a>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <span class="tag">Island Lagos · Under 30 mins</span>
                    <h3>Victoria Island & Oniru</h3>
                    <p>Corporate office janitorial, commercial restroom sanitation, and short-let turnover across Adeola Odeku and Oniru.</p>
                    <a href="<?php echo esc_url(dr_q_whatsapp_url()); ?>" target="_blank" class="btn btn-outline" style="margin-top:1rem;">Book VI Dispatch</a>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <span class="tag">Peninsula Lagos · Under 60 mins</span>
                    <h3>Ajah & Sangotedo</h3>
                    <p>Move-in/out post-construction cleaning, family duplex deep cleaning, and termite control in Ajah, Badore, and Sangotedo.</p>
                    <a href="<?php echo esc_url(dr_q_whatsapp_url()); ?>" target="_blank" class="btn btn-outline" style="margin-top:1rem;">Book Ajah Dispatch</a>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <span class="tag">Mainland Lagos · Scheduled & Same-Day</span>
                    <h3>Ikeja GRA & Maryland</h3>
                    <p>Commercial facility cleaning, corporate headquarters janitorial, and sofa shampooing in Ikeja GRA, Allen, and Maryland.</p>
                    <a href="<?php echo esc_url(dr_q_whatsapp_url()); ?>" target="_blank" class="btn btn-outline" style="margin-top:1rem;">Book Ikeja Dispatch</a>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <span class="tag">Mainland Lagos · Scheduled & Same-Day</span>
                    <h3>Surulere, Yaba & Gbagada</h3>
                    <p>Affordable, reliable cleaning and pest control services for residences, student apartments, and tech hubs in Surulere and Yaba.</p>
                    <a href="<?php echo esc_url(dr_q_whatsapp_url()); ?>" target="_blank" class="btn btn-outline" style="margin-top:1rem;">Book Mainland Dispatch</a>
                </div>
            </div>
        </div>
    </div>
</section>
<?php
get_footer();
?>
"""

with open(os.path.join(WP_THEME_DIR, 'page-service-areas.php'), 'w') as f:
    f.write(WP_SERVICE_AREAS_PHP)

# --- WORDPRESS README.MD ---
WP_README_MD = """# Dr. Q Cleaning & Fumigation Services - WordPress Theme

## Installation Instructions

### Option 1: Upload via WordPress Admin
1. Download `dr-q-wordpress-theme.zip`.
2. Go to your WordPress Admin dashboard (`/wp-admin`).
3. Navigate to **Appearance → Themes → Add New → Upload Theme**.
4. Choose `dr-q-wordpress-theme.zip` and click **Install Now**.
5. Click **Activate**.

### Option 2: WordPress.com Atomic / SFTP
1. Upload the extracted `dr-q-cleaning-theme` directory into `/wp-content/themes/`.
2. Activate from **Appearance → Themes**.

### Option 3: Giving to an AI Chatbot (ChatGPT, Claude, Gemini, WordPress AI)
Attach `dr-q-wordpress-theme.zip` and prompt:
*"Here is the complete Dr. Q Cleaning & Fumigation Services WordPress theme. Please install it on my WordPress website, configure the homepage template, and link the navigation to Home, Services, Service Areas, About Us, and Contact."*
"""

with open(os.path.join(WP_THEME_DIR, 'README.md'), 'w') as f:
    f.write(WP_README_MD)

# Now generate the standalone HTML pages in public/export/
PAGES = [
    ('index.html', 'Home', 'A Cleaner, Healthier Space for Your Home or Business', 'Professional residential and commercial cleaning, recurring cleaning services and fumigation in Lagos.'),
    ('services.html', 'Cleaning Services', 'Our Cleaning & Fumigation Services in Lagos', 'Explore all residential, commercial, deep cleaning, and pest control packages.'),
    ('service-areas.html', 'Lagos Service Areas', 'Cleaning & Fumigation Coverage Across Lagos', 'Heavy local targeting across Lekki, Ikoyi, Victoria Island, Ajah, Ikeja, Banana Island, Surulere, and Sangotedo.'),
    ('about.html', 'About Us', 'Professional People. Professional Service.', 'Learn about Dr. Q Cleaning Teams AKA The Cleaning Doctor’s, our standards, and hospital-grade equipment.'),
    ('contact.html', 'Contact Us', '24/7 Lagos Customer Support & Enquiries', 'Call 0813 736 1625 or message us on WhatsApp. Our office is located at 87 Tokunbo Street, Lagos Island.'),
    ('residential-cleaning.html', 'Residential Cleaning', 'Residential Apartment & Home Cleaning', 'Thorough cleaning of apartments, flats and duplexes covering kitchens, bathrooms, and living spaces.'),
    ('commercial-cleaning.html', 'Commercial Cleaning', 'Office & Workplace Commercial Cleaning', 'Routine and periodic cleaning for corporate offices, clinics, retail spaces, and commercial facilities.'),
    ('recurring-cleaning.html', 'Recurring Maid Service', 'Recurring Cleaning & Personal Maid Service', 'Flexible weekly, bi-weekly or monthly scheduled maintenance to keep your home continuously spotless.'),
    ('fumigation.html', 'Fumigation & Pest Control', 'Certified Fumigation & Pest Control in Lagos', 'Safe, certified eradication of pests, mosquitoes, bed bugs, cockroaches, and termites in Lagos.'),
    ('deep-cleaning.html', 'Deep Cleaning', 'Top-to-Bottom Restorative Deep Cleaning', 'Comprehensive detailed cleaning targeting neglected corners, grout, inside appliances, and upholstery.'),
    ('gallery.html', 'Project Gallery', 'Our Cleaning Work Across Lagos', 'Real project photographs from apartments, executive offices, outdoor spaces, gyms, and fumigation.'),
    ('quote.html', 'Request a Quote', 'Instant Quote Calculator & Booking', 'Select your property type and space size for an immediate calculated estimate.'),
]

for filename, title, heading, desc in PAGES:
    html_page = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title} | Dr. Q Cleaning & Fumigation Services Lagos</title>
    <meta name="description" content="{desc}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>

<!-- Signature Blue Promotional Announcement Bar -->
<div class="top-announcement">
    <div class="container">
        <span>A cleaner space starts here — request your cleaning quote today.</span>
        <div>
            <span>Tel: 0813 736 1625</span>
            <a href="https://wa.me/2348137361625" target="_blank" rel="noopener">WhatsApp 24/7</a>
        </div>
    </div>
</div>

<!-- Header -->
<header class="site-header">
    <div class="container">
        <div class="logo">
            <a href="index.html">
                <img src="assets/images/drq-logo.jpg" alt="Dr. Q Cleaning and Fumigation Services">
            </a>
        </div>
        <button class="mobile-toggle" aria-label="Toggle Menu">☰</button>
        <ul class="nav-menu">
            <li><a href="index.html" class="nav-link {'active' if filename == 'index.html' else ''}">Home</a></li>
            <li><a href="services.html" class="nav-link {'active' if filename == 'services.html' else ''}">Services</a></li>
            <li><a href="service-areas.html" class="nav-link {'active' if filename == 'service-areas.html' else ''}">Service Areas</a></li>
            <li><a href="about.html" class="nav-link {'active' if filename == 'about.html' else ''}">About Us</a></li>
            <li><a href="contact.html" class="nav-link {'active' if filename == 'contact.html' else ''}">Contact</a></li>
        </ul>
        <div class="header-cta">
            <a href="quote.html" class="btn btn-primary">Request a Quote</a>
        </div>
    </div>
</header>

<main>
    <section class="hero-section">
        <div class="container">
            <span class="hero-tag">Dr. Q Cleaning · Lagos</span>
            <h1 class="hero-title">{heading}</h1>
            <p class="hero-subtitle">{desc}</p>
            <div class="hero-cta">
                <a href="quote.html" class="btn btn-primary">Request a Quote</a>
                <a href="https://wa.me/2348137361625" target="_blank" rel="noopener" class="btn btn-whatsapp">Chat on WhatsApp</a>
            </div>
            {f'<div class="hero-image"><img src="assets/images/hero_team.jpg" alt="Dr. Q Technicians in Lagos"></div>' if filename == 'index.html' else ''}
        </div>
    </section>

    <!-- Services Grid snippet -->
    <section class="section">
        <div class="container">
            <div class="section-header">
                <span class="tag">Verified Standards</span>
                <h2>Clean. Spotless. Well-Maintained.</h2>
                <p>We serve Lekki, Ikoyi, Victoria Island, Ajah, Banana Island, and all areas across Lagos.</p>
            </div>
            <div class="grid-3">
                <div class="card">
                    <img src="assets/images/service_residential.jpg" class="card-img" alt="Residential">
                    <div class="card-body">
                        <h3>Residential Cleaning</h3>
                        <p>Kitchens, bathrooms, bedrooms, and living spaces sanitised with eco-friendly products.</p>
                        <a href="residential-cleaning.html" class="btn btn-outline" style="margin-top:1rem;">Details</a>
                    </div>
                </div>
                <div class="card">
                    <img src="assets/images/service_deepclean.jpg" class="card-img" alt="Deep Clean">
                    <div class="card-body">
                        <h3>Top-to-Bottom Deep Clean</h3>
                        <p>Floor scrubbers and high extraction machines targeting built-up dirt and grout.</p>
                        <a href="deep-cleaning.html" class="btn btn-outline" style="margin-top:1rem;">Details</a>
                    </div>
                </div>
                <div class="card">
                    <img src="assets/images/service_fumigation.jpg" class="card-img" alt="Fumigation">
                    <div class="card-body">
                        <h3>Pest Fumigation</h3>
                        <p>Safe eradication of mosquitoes, bed bugs, termites, and cockroaches.</p>
                        <a href="fumigation.html" class="btn btn-outline" style="margin-top:1rem;">Details</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
</main>

<footer class="site-footer">
    <div class="container">
        <div class="footer-grid">
            <div class="footer-col">
                <img src="assets/images/drq-logo.jpg" alt="Dr. Q" style="height: 48px; background: #fff; padding: 4px; border-radius: 4px; margin-bottom: 1rem;">
                <p>Dr. Q Cleaning & Fumigation Services (The Cleaning Doctor’s) is Lagos’ premier cleaning and pest eradication company.</p>
                <p style="margin-top: 1rem;">
                    <strong>Office:</strong> 87 Tokunbo Street, Lagos Island, Lagos 101223<br>
                    <strong>Phone / WhatsApp:</strong> 0813 736 1625<br>
                    <strong>Email:</strong> drqcleaningservices@gmail.com
                </p>
            </div>
            <div class="footer-col">
                <h4>Pages</h4>
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="services.html">Cleaning Services</a></li>
                    <li><a href="service-areas.html">Service Areas (Lagos)</a></li>
                    <li><a href="about.html">About Dr. Q</a></li>
                    <li><a href="gallery.html">Project Gallery</a></li>
                    <li><a href="contact.html">Contact Us</a></li>
                    <li><a href="quote.html">Request a Quote</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Specialities</h4>
                <ul>
                    <li><a href="residential-cleaning.html">Residential Cleaning</a></li>
                    <li><a href="commercial-cleaning.html">Commercial Cleaning</a></li>
                    <li><a href="recurring-cleaning.html">Recurring Maid Service</a></li>
                    <li><a href="fumigation.html">Fumigation & Pest Control</a></li>
                    <li><a href="deep-cleaning.html">Deep Cleaning</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Social Media</h4>
                <p>
                    <a href="https://www.instagram.com/drq.cleaningservices/" target="_blank" rel="noopener">Instagram: @drq.cleaningservices</a><br>
                    <a href="https://www.tiktok.com/@drq.cleaningservices" target="_blank" rel="noopener">TikTok: @drq.cleaningservices</a><br>
                    <a href="https://wa.me/2348137361625" target="_blank" rel="noopener">WhatsApp: 0813 736 1625</a>
                </p>
            </div>
        </div>
        <div class="footer-bottom">
            <div>&copy; 2026 Dr. Q Cleaning & Fumigation Services. All rights reserved.</div>
            <div>Lekki · Ikoyi · Victoria Island · Ajah · Lagos Island</div>
        </div>
    </div>
</footer>

<a href="https://wa.me/2348137361625" class="floating-whatsapp" target="_blank" rel="noopener">💬 Chat with us</a>

<script src="assets/js/main.js"></script>
</body>
</html>
"""
    with open(os.path.join(EXPORT_HTML_DIR, filename), 'w') as f:
        f.write(html_page)

# Also create README in public/export/
with open(os.path.join(EXPORT_HTML_DIR, 'README.md'), 'w') as f:
    f.write("""# Dr. Q Cleaning & Fumigation Services - HTML5 Multi-Page Site

This package contains the complete, standalone HTML5, CSS3, and JavaScript website for Dr. Q Cleaning & Fumigation Services in Lagos, Nigeria.

## Structure:
- `index.html` (Homepage)
- `about.html` (About Us)
- `services.html` (Services Hub)
- `residential-cleaning.html`
- `commercial-cleaning.html`
- `recurring-cleaning.html`
- `fumigation.html`
- `deep-cleaning.html`
- `gallery.html`
- `contact.html`
- `quote.html`
- `assets/css/style.css`
- `assets/js/main.js`
- `assets/images/` (Real client photos & Dr. Q logo)

## How to Run:
Double-click `index.html` in any web browser, or host on any web server (Apache, Nginx, Netlify, Vercel, cPanel, or convert to WordPress).
""")

# --- 3. CREATE ZIP FILES ---
# 1. dr-q-cleaning-website.zip
zip_html_path = os.path.join(BASE_DIR, 'public/dr-q-cleaning-website.zip')
with zipfile.ZipFile(zip_html_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk(EXPORT_HTML_DIR):
        for file in files:
            file_path = os.path.join(root, file)
            arcname = os.path.relpath(file_path, EXPORT_HTML_DIR)
            zipf.write(file_path, arcname)

# 2. dr-q-wordpress-theme.zip
zip_wp_path = os.path.join(BASE_DIR, 'public/dr-q-wordpress-theme.zip')
theme_parent = os.path.join(BASE_DIR, 'wordpress-theme')
with zipfile.ZipFile(zip_wp_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk(theme_parent):
        for file in files:
            file_path = os.path.join(root, file)
            arcname = os.path.relpath(file_path, theme_parent)
            zipf.write(file_path, arcname)

print("Both ZIP files generated successfully!")
print(f"HTML bundle size: {os.path.getsize(zip_html_path)} bytes")
print(f"WP Theme size: {os.path.getsize(zip_wp_path)} bytes")
