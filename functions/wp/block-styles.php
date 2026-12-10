<?php

/**
 * Project block style variations.
 *
 * Each style is registered here and drawn in resources/css/wp-blocks.css, so
 * both halves sit in this theme. Registered in PHP, not in the editor script:
 * it works the same with the Vite dev server, which does not load admin.js.
 *
 * core/image · two-corners — rounds the top-left and bottom-right corners.
 */

if (!defined('ABSPATH')) {
    die();
}

add_action('init', static function (): void {
    register_block_style('core/image', [
        'name'  => 'two-corners',
        'label' => __('Two corners', 'skeleton'),
    ]);
});
