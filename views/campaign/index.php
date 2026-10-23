<?php
/**
 * Template name: Campaign
 *
 * A page for one purpose, reached from a QR code or a campaign link: the logo,
 * the page's blocks, and nothing else. No menu, no footer, no link away from
 * the page; the logo is there to be seen, so it is not a link. Not for search
 * engines either.
 *
 * The page content works as in the normal template. Set a page to this template
 * in Page Attributes → Template.
 */

use Timber\Timber;

// Before wp_head, which is where WordPress prints the robots meta from this filter.
add_filter('wp_robots', 'wp_robots_no_robots');

$post   = Timber::get_post();
$logoId = (int) get_theme_mod('custom_logo');

$context = Timber::context([
    'post' => $post,
    // The custom logo as the site header draws it, but bare: get_custom_logo() wraps it in a link.
    'logo' => $logoId > 0
        ? wp_get_attachment_image($logoId, 'full', false, ['class' => 'custom-logo', 'alt' => get_bloginfo('name')])
        : '',
]);

Timber::render('campaign/view.twig', $context);
