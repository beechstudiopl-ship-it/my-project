<?php
/**
 * Template Name: Noclegi – osobna strona
 * Strona noclegów bez nagłówka i stopki motywu.
 */
if (!defined('ABSPATH')) {
    exit;
}
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
<style>html,body{margin:0;padding:0;background:#fff}body.bnr-osobna{padding:0}</style>
</head>
<body <?php body_class('bnr-osobna'); ?>>
<?php wp_body_open(); ?>
<main><?php
$bnr_content = '';
while (have_posts()) {
    the_post();
    $bnr_content = get_the_content();
}
echo has_shortcode($bnr_content, 'bogdanka_noclegi') ? apply_filters('the_content', $bnr_content) : do_shortcode('[bogdanka_noclegi]');
?></main>
<?php wp_footer(); ?>
</body>
</html>
