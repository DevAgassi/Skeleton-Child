<?php

if (!defined('ABSPATH')) {
    die();
}

/**
 * Keep the theme's Vite modules out of WP Rocket's "Delay JavaScript execution".
 *
 * Block modules (dist/assets/*.js) register Interactivity API stores (e.g.
 * `icon-cards` / `split-cards`). When Rocket delays them they execute after the
 * Interactivity runtime has already hydrated the page, so `data-wp-run`
 * callbacks (e.g. `callbacks.initSwiper`) never fire and Swiper sliders stay
 * uninitialised — native overflow instead of swipeable cards.
 *
 * No-op when WP Rocket is not active.
 */
add_filter('rocket_delay_js_exclusions', static function (array $exclusions): array {
    $exclusions[] = '/themes/' . get_stylesheet() . '/dist/';

    return $exclusions;
});
