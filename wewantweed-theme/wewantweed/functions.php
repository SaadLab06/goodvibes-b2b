<?php
/**
 * WeWantWeed theme functions.
 *
 * PURPOSE — kill duplicate SEO <head> tags on wewantweed.fr.
 *
 * The theme's header.php/index.php hardcodes an optimised <title>, a single
 * <meta name="description"> and a single <link rel="canonical">. The live site
 * ALSO runs Yoast SEO, which emits its OWN canonical + meta description (and
 * OG/Twitter) through wp_head(). WordPress core additionally prints a canonical
 * on the static front page. The result is what Seobility flags:
 *   - "There is more than one canonical link on this page." (Error)
 *   - "There are more than one meta descriptions on the page." (Error)
 *
 * Fix: keep the theme's hand-written tags as the SINGLE source of truth and
 * silence the duplicates from WP core + Yoast. Yoast keeps doing everything
 * else it is good at (XML sitemaps, schema/JSON-LD, redirects, admin tools).
 *
 * If you would rather let Yoast own the meta tags instead, delete this file and
 * remove lines 6-21 (title/description/canonical/OG/Twitter) from index.php,
 * then set the homepage SEO title + meta description inside Yoast.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/* Product custom post type — writer-managed products + indexable pages. */
require_once get_template_directory() . '/product-cpt.php';

/**
 * 1) Remove WordPress core's own <link rel="canonical"> (it fires on the
 *    static front page via is_singular()).
 */
remove_action( 'wp_head', 'rel_canonical' );

/**
 * 2) Silence Yoast's duplicate <head> meta output. Returning false from these
 *    public Yoast filters tells Yoast to skip printing that specific tag, so
 *    only the theme's hardcoded tag remains.
 */
add_action( 'template_redirect', function () {
	// Only silence Yoast on the homepage — the theme hardcodes its <head> there.
	// Elsewhere (e.g. single "produit" pages) Yoast must own title/meta/canonical.
	if ( ! is_front_page() ) {
		return;
	}
	// Canonical + meta description (the two flagged errors).
	add_filter( 'wpseo_canonical', '__return_false' );
	add_filter( 'wpseo_metadesc', '__return_false' );

	// Open Graph + Twitter — the theme already provides a complete set, so stop
	// Yoast emitting a second one (harmless but untidy / avoids future flags).
	add_filter( 'wpseo_opengraph_title', '__return_false' );
	add_filter( 'wpseo_opengraph_desc', '__return_false' );
	add_filter( 'wpseo_opengraph_url', '__return_false' );
	add_filter( 'wpseo_opengraph_image', '__return_false' );
	add_filter( 'wpseo_opengraph_site_name', '__return_false' );
	add_filter( 'wpseo_opengraph_type', '__return_false' );
	add_filter( 'wpseo_twitter_title', '__return_false' );
	add_filter( 'wpseo_twitter_description', '__return_false' );
	add_filter( 'wpseo_twitter_image', '__return_false' );
	add_filter( 'wpseo_twitter_card_type', '__return_false' );
} );

/* -------------------------------------------------------------------------
 * PERFORMANCE — get render-blocking JS off the critical path.
 *
 * Lighthouse (mobile) flagged jQuery + jQuery-migrate as render-blocking
 * (~1.8s of the 3.46s render-blocking total) and jQuery itself as 72% unused
 * (21.4 KiB of 29.6 KiB). This theme renders with its own vanilla-JS engine
 * (support.js / image-slot.js) and does NOT use jQuery, so jQuery never needs
 * to block the first paint or the LCP hero text.
 * ---------------------------------------------------------------------- */

/**
 * 3) Drop jQuery Migrate. It only shims deprecated APIs for legacy plugins;
 *    nothing on this static landing page uses it. Saves ~5 KiB and one
 *    render-blocking request (~600ms on mobile).
 */
add_action( 'wp_enqueue_scripts', function () {
	if ( is_admin() ) {
		return;
	}
	wp_deregister_script( 'jquery-migrate' );
}, 100 );

/**
 * 4) Defer jQuery so it downloads without blocking the first paint. `defer`
 *    preserves execution order and runs before DOMContentLoaded, so any
 *    jQuery(document).ready() handlers (analytics, LWS lazyload) still fire
 *    correctly — they just no longer gate the hero render.
 */
add_filter( 'script_loader_tag', function ( $tag, $handle ) {
	if ( is_admin() ) {
		return $tag;
	}
	$defer = array( 'jquery', 'jquery-core' );
	if ( in_array( $handle, $defer, true ) && false === strpos( $tag, ' defer' ) ) {
		$tag = str_replace( ' src=', ' defer src=', $tag );
	}
	return $tag;
}, 10, 2 );

/* -------------------------------------------------------------------------
 * 5) Pretty permalinks — drop the ugly "/index.php/" from every URL.
 *
 * The site shipped on "Plain" permalinks, so WordPress served the catalog at
 * /index.php/produits/ and each lot at /index.php/produit/{slug}/. The Apache
 * rewrite block (# BEGIN WordPress) is already in .htaccess and routes every
 * non-file request to index.php — the ONLY missing piece is the
 * permalink_structure option. Set it once to /%postname%/ and soft-flush the
 * rules (soft = don't touch the hand-crafted .htaccess HTTPS block).
 * WordPress' redirect_canonical then 301s any old /index.php/... link to the
 * clean URL, so nothing already indexed breaks.
 * ---------------------------------------------------------------------- */
add_action( 'init', function () {
	if ( get_option( 'ww_perma_v2' ) ) {
		return;
	}
	// Phase 1 — structure still Plain: persist the pretty structure and STOP.
	// We must not flush yet: on this request register_post_type() (priority 10)
	// ran while using_permalinks() was still false, so the CPT's /produits/ and
	// /produit/{slug}/ rules aren't in $wp_rewrite. Returning without setting the
	// guard lets the NEXT request rebuild them under the pretty structure.
	if ( '/%postname%/' !== get_option( 'permalink_structure' ) ) {
		update_option( 'permalink_structure', '/%postname%/' );
		return;
	}
	// Phase 2 — structure is already pretty, so $wp_rewrite booted with it and the
	// CPT rules registered correctly at priority 10. Flush now to persist them.
	flush_rewrite_rules( false ); // soft: rewrite_rules option only, .htaccess untouched
	update_option( 'ww_perma_v2', 1 );
}, 30 );
