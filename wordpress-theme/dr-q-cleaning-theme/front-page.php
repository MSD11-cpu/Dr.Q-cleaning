<?php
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
