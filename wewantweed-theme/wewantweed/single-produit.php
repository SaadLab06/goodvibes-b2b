<?php
/**
 * Single "Produit" — server-rendered, indexable product page.
 *
 * The homepage renders products client-side (support.js), which crawlers weight
 * poorly. This template outputs the real product HTML in the initial response
 * plus Product JSON-LD, so each lot is genuinely indexable. Self-contained (the
 * theme has no header.php): it owns its own <head>, fonts and brand styles.
 *
 * Design brief: a clean, professional B2B product sheet — photo + optional
 * video on the left, everything a reseller needs to decide (specs, degressive
 * pricing, CTA) on the right, long SEO description below.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

while ( have_posts() ) :
	the_post();

	$pid    = get_the_ID();
	$name   = get_the_title();
	$size   = get_post_meta( $pid, '_ww_size', true );
	$smell  = get_post_meta( $pid, '_ww_smell', true );
	$color  = get_post_meta( $pid, '_ww_color', true );
	$status = get_post_meta( $pid, '_ww_status', true );
	$review = get_post_meta( $pid, '_ww_review', true );
	$tiers  = ww_parse_tiers( get_post_meta( $pid, '_ww_tiers', true ) );
	$vidraw = trim( (string) get_post_meta( $pid, '_ww_video', true ) );
	$img    = ww_product_image( $pid, 'large' );
	$video  = ww_render_video( $vidraw, $img );

	// Long description: the editor content, falling back to the presentation line.
	$content = trim( wp_strip_all_tags( get_the_content() ) );
	$review  = $review ? $review : '';
	$desc    = $review ? $review : $content;

	// First category (for specs + breadcrumb context).
	$terms = get_the_terms( $pid, 'categorie_produit' );
	$cat   = ( $terms && ! is_wp_error( $terms ) ) ? $terms[0]->name : '';

	// Pricing bounds from the tiers.
	$prices = array();
	foreach ( $tiers as $t ) {
		$n = ww_price_to_number( $t[1] );
		if ( $n > 0 ) {
			$prices[] = $n;
		}
	}
	$min = $prices ? min( $prices ) : 0;
	$max = $prices ? max( $prices ) : 0;

	$fmt = function ( $n ) {
		return number_format( (int) $n, 0, ',', ' ' ) . ' €';
	};

	$archive = get_post_type_archive_link( 'produit' );
	$wa_text = rawurlencode( 'Bonjour, je suis professionnel et intéressé par le lot ' . $name . '. Pouvez-vous m\'envoyer les disponibilités et tarifs ?' );
	$wa_url  = 'https://wa.me/33648091511?text=' . $wa_text;

	// Product JSON-LD (AggregateOffer bounded by the pricing tiers).
	$schema = array(
		'@context' => 'https://schema.org',
		'@type'    => 'Product',
		'name'     => $name,
		'brand'    => array( '@type' => 'Brand', 'name' => 'WeWantWeed' ),
	);
	if ( $desc ) {
		$schema['description'] = $desc;
	}
	if ( $img ) {
		$schema['image'] = $img;
	}
	if ( $prices ) {
		$schema['offers'] = array(
			'@type'         => 'AggregateOffer',
			'priceCurrency' => 'EUR',
			'lowPrice'      => $min,
			'highPrice'     => $max,
			'availability'  => 'https://schema.org/InStock',
		);
	}

	// No add_theme_support('title-tag') in this theme, so emit our own <title> +
	// meta description (Yoast still owns canonical / OG / schema via wp_head()).
	$seo_title = $name . ' — Fleur CBD en gros' . ( $status ? ' · ' . $status : '' ) . ' (THC < 0,3%) | WeWantWeed';
	$seo_desc  = $desc
		? mb_substr( trim( preg_replace( '/\s+/', ' ', $desc ) ), 0, 155 )
		: ( $name . ' en gros pour professionnels : fleur CBD conforme (THC < 0,3%), prix HT dégressifs, livraison 24h.' );
	?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<script>try{if(localStorage.getItem('ww-theme')!=='dark')document.documentElement.classList.add('ww-light');}catch(e){}</script>
	<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7.0' fill='%238BAD6A'/%3E%3Cline x1='16.0' y1='25.6' x2='16.0' y2='29.8' stroke='%230B0C0B' stroke-width='1.4' stroke-linecap='round'/%3E%3Cpath d='M16.0,25.6 14.1,24.5 11.7,23.4 8.7,23.6 6.5,23.9 8.5,25.0 11.2,26.2 13.8,26.0Z M16.0,25.6 14.3,23.0 12.0,20.2 8.1,18.7 5.1,17.7 7.0,20.2 9.6,23.4 13.0,24.8Z M16.0,25.6 15.6,21.7 14.6,17.4 11.2,13.5 8.4,10.8 9.0,14.6 10.1,19.6 13.1,23.0Z M16.0,25.6 17.6,21.4 18.9,16.4 17.4,10.6 16.0,6.4 14.6,10.6 13.1,16.4 14.4,21.4Z M16.0,25.6 18.9,23.0 21.9,19.6 23.0,14.6 23.6,10.8 20.8,13.5 17.4,17.4 16.4,21.7Z M16.0,25.6 19.0,24.8 22.4,23.4 25.0,20.2 26.9,17.7 23.9,18.7 20.0,20.2 17.7,23.0Z M16.0,25.6 18.2,26.0 20.8,26.2 23.5,25.0 25.5,23.9 23.3,23.6 20.3,23.4 17.9,24.5Z' fill='%230B0C0B'/%3E%3C/svg%3E">
	<link rel="icon" type="image/x-icon" href="<?php echo esc_url( get_template_directory_uri() ); ?>/favicon.ico">
	<link rel="apple-touch-icon" href="<?php echo esc_url( get_template_directory_uri() ); ?>/apple-touch-icon.png">
	<title><?php echo esc_html( $seo_title ); ?></title>
	<meta name="description" content="<?php echo esc_attr( $seo_desc ); ?>">
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
	<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" media="print" onload="this.media='all'">
	<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"></noscript>
	<script type="application/ld+json"><?php echo wp_json_encode( $schema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ); ?></script>
	<style>
	*{box-sizing:border-box}
	body{margin:0;background:#0B0C0B;color:#E8EAE4;font-family:'IBM Plex Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
	a{color:#8BAD6A}
	.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
	header.nav{position:sticky;top:0;z-index:20;background:rgba(11,12,11,0.86);backdrop-filter:blur(8px);border-bottom:1px solid rgba(255,255,255,0.07)}
	header.nav .wrap{display:flex;align-items:center;justify-content:space-between;height:62px}
	.brand{display:flex;align-items:center;gap:10px;text-decoration:none}
	span.logo{width:22px;height:22px;background:#8BAD6A;border-radius:2px;display:block}
	span.txt{font-family:'Archivo',sans-serif;font-weight:800;font-size:18px;letter-spacing:-0.02em;color:#E8EAE4}
	.cta{background:#8BAD6A;color:#0B0C0B;text-decoration:none;font-size:13.5px;font-weight:700;padding:8px 15px;border-radius:3px}

	.crumbs{font-family:'IBM Plex Mono',monospace;font-size:12.5px;color:#6E7466;padding:22px 0 4px}
	.crumbs a{color:#8BAD6A;text-decoration:none}
	.crumbs a:hover{text-decoration:underline}

	.grid{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,0.98fr);gap:44px;align-items:start;padding:14px 0 40px}

	/* gallery */
	.gallery{position:sticky;top:86px;display:flex;flex-direction:column;gap:14px}
	.frame{position:relative;aspect-ratio:1/1;border-radius:8px;overflow:hidden;background:#101310;border:1px solid rgba(255,255,255,0.08)}
	.frame img{width:100%;height:100%;object-fit:cover;display:block}
	.frame .badge{position:absolute;top:14px;left:14px;font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:600;letter-spacing:0.03em;padding:5px 10px;border-radius:3px;background:rgba(11,12,11,0.8);backdrop-filter:blur(4px);border:1px solid rgba(139,173,106,0.45);color:#8BAD6A}
	.videobox{border:1px solid rgba(255,255,255,0.08);border-radius:8px;overflow:hidden;background:#0E100E;padding:12px}
	.videobox .vlabel{font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#8BAD6A;margin:0 0 9px;display:flex;align-items:center;gap:7px}
	.videobox .vlabel:before{content:"";width:6px;height:6px;border-radius:50%;background:#8BAD6A}
	.videobox video,.videobox iframe{width:100%;display:block;border-radius:5px;background:#000}

	/* info column */
	.info .eyebrow{font-family:'IBM Plex Mono',monospace;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#8BAD6A;margin:0 0 8px}
	h1{font-family:'Archivo',sans-serif;font-weight:800;font-size:42px;line-height:1.03;letter-spacing:-0.025em;margin:0 0 12px;color:#F3F4EF}
	.thc{display:inline-block;font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:600;color:#8BAD6A;border:1px solid rgba(139,173,106,0.4);border-radius:3px;padding:4px 9px;vertical-align:middle;margin-left:2px}
	.lede{font-size:16.5px;line-height:1.62;color:#B7BCAC;margin:0 0 26px;max-width:46ch}

	.specs{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.07);border-radius:7px;overflow:hidden;margin:0 0 26px}
	.specs .cell{background:#101310;padding:13px 16px}
	.specs .k{font-family:'IBM Plex Mono',monospace;font-size:10.5px;letter-spacing:0.06em;text-transform:uppercase;color:#6E7466;margin:0 0 4px}
	.specs .v{font-size:14px;color:#E8EAE4;line-height:1.4}

	.pricing{border:1px solid rgba(255,255,255,0.09);border-radius:8px;padding:18px 20px;margin:0 0 22px;background:#0F110F}
	.pricing .ph{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 12px}
	.pricing .ph h2{font-family:'Archivo',sans-serif;font-weight:700;font-size:15px;letter-spacing:0.01em;color:#F3F4EF;margin:0}
	.pricing .ph .note{font-family:'IBM Plex Mono',monospace;font-size:11px;color:#6E7466}
	table.tiers{width:100%;border-collapse:collapse;font-family:'IBM Plex Mono',monospace}
	table.tiers td{padding:10px 2px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:14px}
	table.tiers tr:last-child td{border-bottom:0}
	table.tiers td.q{color:#9AA092}
	table.tiers td.p{text-align:right;color:#F3F4EF;font-weight:600}
	.pricing .from{margin:12px 0 0;font-size:13px;color:#8BAD6A;font-family:'IBM Plex Mono',monospace}

	.buys{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 14px}
	.buy{display:inline-flex;align-items:center;gap:9px;background:#8BAD6A;color:#0B0C0B;text-decoration:none;font-size:15px;font-weight:700;padding:14px 22px;border-radius:4px;transition:background .15s}
	.buy:hover{background:#9BBD7A}
	.buy svg{width:18px;height:18px;fill:currentColor}
	.buy.ghost{background:transparent;color:#E8EAE4;border:1px solid rgba(255,255,255,0.18)}
	.buy.ghost:hover{background:rgba(255,255,255,0.05)}
	.reassure{font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:#6E7466;line-height:1.7;margin:0}
	.reassure b{color:#8BAD6A;font-weight:600}

	/* description */
	.block{border-top:1px solid rgba(255,255,255,0.08);padding:34px 0}
	.block h2{font-family:'Archivo',sans-serif;font-weight:800;font-size:24px;letter-spacing:-0.01em;color:#F3F4EF;margin:0 0 14px}
	.prose{font-size:15.5px;line-height:1.75;color:#B7BCAC;max-width:70ch}
	.backlink{display:inline-flex;align-items:center;gap:8px;font-family:'IBM Plex Mono',monospace;font-size:13px;color:#8BAD6A;text-decoration:none;margin-top:8px}
	.backlink:hover{text-decoration:underline}

	footer.ft{border-top:1px solid rgba(255,255,255,0.07);padding:26px 0;font-family:'IBM Plex Mono',monospace;font-size:12.5px;color:#6E7466}
	footer.ft a{color:#8BAD6A;text-decoration:none}

	.ww-toggle{position:fixed;right:18px;bottom:18px;z-index:50;width:44px;height:44px;border-radius:50%;background:#121412;color:#E8EAE4;border:1px solid rgba(255,255,255,0.12);cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(0,0,0,0.18)}
	.ww-toggle svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2}
	.ww-toggle .sun{display:none}.ww-toggle .moon{display:block}

	@media(max-width:860px){
		.grid{grid-template-columns:1fr;gap:26px}
		.gallery{position:static}
		h1{font-size:32px}
	}
	@media(max-width:480px){.specs{grid-template-columns:1fr}h1{font-size:28px}}

	/* ---------- LIGHT MODE (default) ---------- */
	html.ww-light body{background:#F6F7F2;color:#1E201A}
	html.ww-light header.nav{background:rgba(246,247,242,0.86);border-bottom-color:rgba(0,0,0,0.08)}
	html.ww-light span.txt{color:#17190F}
	html.ww-light .crumbs{color:#6B7161}
	html.ww-light .frame{background:#ECEEE5;border-color:rgba(0,0,0,0.10)}
	html.ww-light .frame .badge{background:rgba(255,255,255,0.86);border-color:rgba(124,158,88,0.5);color:#4F6E36}
	html.ww-light .videobox{background:#FFFFFF;border-color:rgba(0,0,0,0.10)}
	html.ww-light .videobox .vlabel{color:#4F6E36}
	html.ww-light h1{color:#14160E}
	html.ww-light .thc{color:#4F6E36;border-color:rgba(124,158,88,0.5)}
	html.ww-light .lede{color:#4B5142}
	html.ww-light .specs{background:rgba(0,0,0,0.09);border-color:rgba(0,0,0,0.09)}
	html.ww-light .specs .cell{background:#FFFFFF}
	html.ww-light .specs .k{color:#7A8070}
	html.ww-light .specs .v{color:#1E201A}
	html.ww-light .pricing{background:#FFFFFF;border-color:rgba(0,0,0,0.10)}
	html.ww-light .pricing .ph h2{color:#17190F}
	html.ww-light .pricing .ph .note{color:#8A907E}
	html.ww-light table.tiers td{border-bottom-color:rgba(0,0,0,0.08)}
	html.ww-light table.tiers td.q{color:#5C6252}
	html.ww-light table.tiers td.p{color:#17190F}
	html.ww-light .pricing .from{color:#4F6E36}
	html.ww-light .buy.ghost{color:#17190F;border-color:rgba(0,0,0,0.18)}
	html.ww-light .buy.ghost:hover{background:rgba(0,0,0,0.04)}
	html.ww-light .reassure{color:#6B7161}
	html.ww-light .reassure b{color:#4F6E36}
	html.ww-light .block{border-top-color:rgba(0,0,0,0.08)}
	html.ww-light .block h2{color:#17190F}
	html.ww-light .prose{color:#3E4438}
	html.ww-light footer.ft{border-top-color:rgba(0,0,0,0.08);color:#6B7161}
	html.ww-light .ww-toggle{background:#FFFFFF;color:#16180F;border-color:rgba(0,0,0,0.12);box-shadow:0 8px 24px rgba(0,0,0,0.14)}
	html.ww-light .ww-toggle .sun{display:block}html.ww-light .ww-toggle .moon{display:none}
	</style>
	<?php wp_head(); ?>
</head>
<body>
<header class="nav">
	<div class="wrap">
		<a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>"><span class="logo"></span><span class="txt">WEWANTWEED</span></a>
		<a class="cta" href="<?php echo esc_url( $wa_url ); ?>" target="_blank" rel="noopener">WhatsApp</a>
	</div>
</header>

<button class="ww-toggle" id="ww-theme-toggle" aria-label="Basculer le thème clair / sombre">
	<svg class="moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>
	<svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>
</button>

<main class="wrap">
	<nav class="crumbs">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Accueil</a> &nbsp;/&nbsp;
		<a href="<?php echo esc_url( $archive ); ?>">Catalogue</a> &nbsp;/&nbsp;
		<?php echo esc_html( $name ); ?>
	</nav>

	<div class="grid">
		<div class="gallery">
			<div class="frame">
				<?php if ( $img ) : ?>
					<img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $name . ' — fleur CBD en gros' ); ?>" width="800" height="800">
				<?php endif; ?>
				<?php if ( $status ) : ?><span class="badge"><?php echo esc_html( $status ); ?></span><?php endif; ?>
			</div>
			<?php if ( $video ) : ?>
				<div class="videobox">
					<p class="vlabel">Vidéo du lot</p>
					<?php echo $video; // sanitized in ww_render_video() ?>
				</div>
			<?php endif; ?>
		</div>

		<div class="info">
			<?php if ( $cat ) : ?><p class="eyebrow"><?php echo esc_html( $cat ); ?> · Fleur CBD en gros</p><?php endif; ?>
			<h1><?php echo esc_html( $name ); ?> <span class="thc">THC &lt; 0,3%</span></h1>
			<?php if ( $review ) : ?><p class="lede"><?php echo esc_html( $review ); ?></p><?php endif; ?>

			<div class="specs">
				<?php if ( $cat ) : ?><div class="cell"><p class="k">Catégorie</p><p class="v"><?php echo esc_html( $cat ); ?></p></div><?php endif; ?>
				<?php if ( $size ) : ?><div class="cell"><p class="k">Taille</p><p class="v"><?php echo esc_html( $size ); ?></p></div><?php endif; ?>
				<?php if ( $smell ) : ?><div class="cell"><p class="k">Odeur</p><p class="v"><?php echo esc_html( $smell ); ?></p></div><?php endif; ?>
				<?php if ( $color ) : ?><div class="cell"><p class="k">Couleur</p><p class="v"><?php echo esc_html( $color ); ?></p></div><?php endif; ?>
			</div>

			<?php if ( $tiers ) : ?>
			<div class="pricing">
				<div class="ph">
					<h2>Tarifs dégressifs</h2>
					<span class="note">Prix HT · au poids</span>
				</div>
				<table class="tiers">
					<?php foreach ( $tiers as $t ) : ?>
						<tr><td class="q"><?php echo esc_html( $t[0] ); ?></td><td class="p"><?php echo esc_html( $t[1] ); ?></td></tr>
					<?php endforeach; ?>
				</table>
				<?php if ( $min ) : ?><p class="from">À partir de <?php echo esc_html( $fmt( $min ) ); ?></p><?php endif; ?>
			</div>
			<?php endif; ?>

			<div class="buys">
				<a class="buy" href="<?php echo esc_url( $wa_url ); ?>" target="_blank" rel="noopener">
					<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.1.1.3 0 .5l-.4.5-.3.3c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.6-.1 1.2z"/></svg>
					Commander sur WhatsApp
				</a>
				<a class="buy ghost" href="<?php echo esc_url( $archive ); ?>">← Voir tout le catalogue</a>
			</div>
			<p class="reassure"><b>Panachage possible</b> &nbsp;·&nbsp; Livraison 24&nbsp;h &nbsp;·&nbsp; Paiement à réception &nbsp;·&nbsp; <b>Réservé aux professionnels</b> (SIRET)</p>
		</div>
	</div>

	<?php if ( $content ) : ?>
	<section class="block">
		<h2>Description du lot</h2>
		<div class="prose"><?php the_content(); ?></div>
	</section>
	<?php elseif ( $review ) : ?>
	<section class="block">
		<h2>Le mot du grossiste</h2>
		<div class="prose"><?php echo esc_html( $review ); ?></div>
		<a class="backlink" href="<?php echo esc_url( $archive ); ?>">← Retour au catalogue</a>
	</section>
	<?php endif; ?>
</main>

<footer class="ft">
	<div class="wrap">© <?php echo esc_html( gmdate( 'Y' ) ); ?> WeWantWeed — Vente en gros réservée aux professionnels (SIRET requis). &nbsp;<a href="<?php echo esc_url( $archive ); ?>">Catalogue</a> &nbsp;·&nbsp; <a href="<?php echo esc_url( home_url( '/' ) ); ?>">Accueil</a></div>
</footer>

<script>
(function(){
	var t = document.getElementById('ww-theme-toggle');
	if (t) t.addEventListener('click', function(){
		var light = document.documentElement.classList.toggle('ww-light');
		try { localStorage.setItem('ww-theme', light ? 'light' : 'dark'); } catch(e){}
	});
})();
</script>
<?php wp_footer(); ?>
</body>
</html>
<?php
endwhile;
