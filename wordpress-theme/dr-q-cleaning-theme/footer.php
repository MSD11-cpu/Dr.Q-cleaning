<!-- Footer -->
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
