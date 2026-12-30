<?php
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
