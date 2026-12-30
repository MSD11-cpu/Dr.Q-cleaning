<?php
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
