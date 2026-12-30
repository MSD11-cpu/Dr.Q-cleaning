<!DOCTYPE html>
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
