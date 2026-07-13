<?php
/**
 * Archive "Produit" — full wholesale catalog page (/produits/).
 *
 * Server-rendered & indexable (unlike the client-rendered homepage): every
 * product ships as real HTML + ItemList JSON-LD so crawlers see the whole
 * range. Sidebar search + category filter + video lightbox are progressive
 * client-side enhancements over that static list. Self-contained — the theme
 * has no header.php, so this owns its <head>, fonts and brand styles.
 *
 * Design brief: the Good Vibes B2B catalog (sidebar + video cards) restyled in
 * the WeWantWeed dark-green theme. No "reels" view.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$q = new WP_Query( array(
	'post_type'      => 'produit',
	'post_status'    => 'publish',
	'posts_per_page' => -1,
	'orderby'        => array( 'menu_order' => 'ASC', 'date' => 'ASC' ),
	'no_found_rows'  => true,
) );

// Build product rows + tally the categories that actually have products.
$rows       = array();
$cat_counts = array(); // slug => array( name, count )
foreach ( $q->posts as $p ) {
	$pid   = $p->ID;
	$tiers = ww_parse_tiers( get_post_meta( $pid, '_ww_tiers', true ) );
	$prices = array();
	foreach ( $tiers as $t ) {
		$n = ww_price_to_number( $t[1] );
		if ( $n > 0 ) {
			$prices[] = $n;
		}
	}
	$slugs = array();
	foreach ( wp_get_post_terms( $pid, 'categorie_produit' ) as $tm ) {
		$slugs[] = $tm->slug;
		if ( ! isset( $cat_counts[ $tm->slug ] ) ) {
			$cat_counts[ $tm->slug ] = array( 'name' => $tm->name, 'count' => 0 );
		}
		$cat_counts[ $tm->slug ]['count']++;
	}
	$img = ww_product_image( $pid, 'medium' );
	$rows[] = array(
		'name'   => get_the_title( $p ),
		'status' => (string) get_post_meta( $pid, '_ww_status', true ),
		'size'   => (string) get_post_meta( $pid, '_ww_size', true ),
		'smell'  => (string) get_post_meta( $pid, '_ww_smell', true ),
		'color'  => (string) get_post_meta( $pid, '_ww_color', true ),
		'min'    => $prices ? min( $prices ) : 0,
		'img'    => $img,
		'video'  => ww_render_video( get_post_meta( $pid, '_ww_video', true ), $img ),
		'cats'   => $slugs,
		'slug'   => $p->post_name,
		'url'    => get_permalink( $p ),
	);
}
wp_reset_postdata();

$total = count( $rows );
$home  = home_url( '/' );

// Reels feed = the products that actually have a video (reels are video-first).
$reel_rows = array_values( array_filter( $rows, function ( $r ) { return '' !== $r['video']; } ) );
$has_reels = ! empty( $reel_rows );

// ItemList JSON-LD — the catalog as a crawlable list of product links.
$items = array();
$pos   = 0;
foreach ( $rows as $r ) {
	$items[] = array(
		'@type'    => 'ListItem',
		'position' => ++$pos,
		'url'      => $r['url'],
		'name'     => $r['name'],
	);
}
$schema = array(
	'@context'   => 'https://schema.org',
	'@type'      => 'CollectionPage',
	'name'       => 'Catalogue — Fleurs CBD en gros',
	'mainEntity' => array(
		'@type'           => 'ItemList',
		'numberOfItems'   => $total,
		'itemListElement' => $items,
	),
);

$fmt = function ( $n ) {
	return number_format( (int) $n, 0, ',', ' ' ) . ' €';
};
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
<?php
// The theme has no add_theme_support('title-tag'), so WP/Yoast never render a
// <title> here — emit our own <title> + meta description (Yoast still owns
// canonical / OG / schema via wp_head). ponytail: self-contained, mirrors the
// homepage's hardcoded-title pattern; revisit if title-tag support is added.
$seo_title = 'Catalogue Fleurs CBD en Gros 2026 — Tous nos lots | WeWantWeed';
$seo_desc  = 'Catalogue de fleurs CBD en gros pour professionnels : ' . (int) $total . ' lots indoor conformes (THC < 0,3%), prix HT dégressifs, panachage possible, livraison 24h.';
?>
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
  .wrap{max-width:1320px;margin:0 auto;padding:0 24px}
  /* nav */
  header.nav{position:sticky;top:0;z-index:20;background:rgba(11,12,11,0.86);backdrop-filter:blur(8px);border-bottom:1px solid rgba(255,255,255,0.07)}
  header.nav .wrap{display:flex;align-items:center;justify-content:space-between;height:62px}
  .brand{display:flex;align-items:center;gap:10px;text-decoration:none}
  .brand span.logo{width:22px;height:22px;background:#8BAD6A;border-radius:2px;display:block}
  .brand span.txt{font-family:'Archivo',sans-serif;font-weight:800;font-size:18px;letter-spacing:-0.02em;color:#E8EAE4}
  .cta{background:#8BAD6A;color:#0B0C0B;text-decoration:none;font-size:13.5px;font-weight:700;padding:8px 15px;border-radius:3px}
  /* layout */
  .catalog{display:grid;grid-template-columns:250px 1fr;gap:36px;padding:30px 0 64px;align-items:start}
  /* sidebar */
  .side{position:sticky;top:86px;display:flex;flex-direction:column;gap:22px}
  .side .lbl{font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.09em;text-transform:uppercase;color:#8BAD6A;margin:0 0 10px;display:flex;align-items:center;gap:8px}
  .side .lbl:before{content:"";width:6px;height:6px;border-radius:50%;background:#8BAD6A}
  .search{position:relative}
  .search input{width:100%;background:#121412;border:1px solid rgba(255,255,255,0.1);border-radius:4px;color:#E8EAE4;font-size:13.5px;padding:11px 12px 11px 34px;font-family:inherit}
  .search input::placeholder{color:#6E7466}
  .search input:focus{outline:none;border-color:rgba(139,173,106,0.55)}
  .search svg{position:absolute;left:11px;top:50%;transform:translateY(-50%);width:15px;height:15px;stroke:#6E7466;fill:none;stroke-width:2}
  .cats{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}
  .cats button{width:100%;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:10px;background:transparent;border:0;cursor:pointer;color:#9AA092;font-family:inherit;font-size:14px;padding:9px 11px;border-radius:4px;transition:background .15s,color .15s}
  .cats button:hover{background:rgba(255,255,255,0.03);color:#E8EAE4}
  .cats button.on{background:rgba(139,173,106,0.12);color:#F3F4EF;font-weight:600}
  .cats button .n{font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:#6E7466}
  .cats button .dot{width:7px;height:7px;border-radius:50%;background:#3A3F36;flex:0 0 auto;margin-right:8px}
  .cats button.on .dot{background:#8BAD6A}
  .cats button span.name{display:flex;align-items:center;flex:1;min-width:0}
  .vidtoggle{display:flex;align-items:center;gap:10px;cursor:pointer;font-size:13.5px;color:#9AA092;padding:2px 2px}
  .vidtoggle input{accent-color:#8BAD6A;width:15px;height:15px}
  /* main */
  .head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:0 0 22px}
  .head h1{font-family:'Archivo',sans-serif;font-weight:800;font-size:32px;letter-spacing:-0.025em;margin:6px 0 0;color:#F3F4EF}
  .head h1 .sub{color:#6E7466;font-size:19px;font-weight:600}
  .eyebrow{font-family:'IBM Plex Mono',monospace;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#8BAD6A}
  .meta{font-family:'IBM Plex Mono',monospace;font-size:12.5px;color:#6E7466;margin-top:6px}
  .meta b{color:#8BAD6A;font-weight:600}
  .reset{background:transparent;border:1px solid rgba(255,255,255,0.14);color:#C8CDBE;font-family:'IBM Plex Mono',monospace;font-size:12.5px;cursor:pointer;padding:8px 14px;border-radius:4px;display:inline-flex;align-items:center;gap:7px}
  .reset:hover{border-color:rgba(139,173,106,0.5);color:#F3F4EF}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
  .card{background:#121412;border:1px solid rgba(255,255,255,0.08);border-radius:5px;overflow:hidden;display:flex;flex-direction:column}
  .card .media{position:relative;width:100%;aspect-ratio:1/1;background:#101310;overflow:hidden}
  .card .media img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s cubic-bezier(.22,1,.36,1)}
  .card:hover .media img{transform:scale(1.04)}
  .card .badge{position:absolute;top:12px;left:12px;z-index:2;font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:600;letter-spacing:0.03em;padding:5px 9px;border-radius:3px;background:rgba(11,12,11,0.82);backdrop-filter:blur(4px);border:1px solid rgba(139,173,106,0.45);color:#8BAD6A}
  .mlink{position:absolute;inset:0;z-index:1;display:block}
  .play{position:absolute;right:11px;bottom:11px;z-index:3;width:40px;height:40px;border-radius:50%;background:rgba(11,12,11,0.6);backdrop-filter:blur(4px);border:1px solid rgba(255,255,255,0.4);display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff;transition:transform .15s,background .15s,border-color .15s}
  .play:hover{transform:scale(1.09);background:rgba(139,173,106,0.92);border-color:transparent}
  .play svg{width:15px;height:15px;fill:#fff;margin-left:2px}
  .card .body{padding:16px 16px 18px;display:flex;flex-direction:column;flex:1}
  .card .row1{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
  .card .name{font-family:'Archivo',sans-serif;font-weight:700;font-size:18px;letter-spacing:-0.01em;color:#F3F4EF;text-decoration:none}
  .card .thc{flex:0 0 auto;font-family:'IBM Plex Mono',monospace;font-size:10.5px;font-weight:600;color:#8BAD6A;border:1px solid rgba(139,173,106,0.4);border-radius:3px;padding:3px 7px}
  .card .attrs{font-size:12.5px;line-height:1.5;color:#9AA092;margin:0 0 14px;min-height:19px}
  .card .attrs span{color:#6E7466}
  .card .foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;padding-top:12px;border-top:1px solid rgba(255,255,255,0.07)}
  .card .price{font-family:'IBM Plex Mono',monospace;font-size:13.5px;color:#C8CDBE}
  .card .price b{color:#F3F4EF;font-weight:600}
  .card .go{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,0.14);color:#8BAD6A;text-decoration:none;transition:background .15s,border-color .15s}
  .card .go:hover{background:#8BAD6A;color:#0B0C0B;border-color:#8BAD6A}
  .empty{display:none;text-align:center;color:#6E7466;font-family:'IBM Plex Mono',monospace;font-size:14px;padding:60px 0}
  /* video modal */
  .modal{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(6,7,6,0.8);backdrop-filter:blur(6px);padding:24px}
  .modal.open{display:flex}
  .modal .box{width:min(880px,100%);background:#101310;border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:14px}
  .modal .close{float:right;background:transparent;border:0;color:#9AA092;font-size:22px;line-height:1;cursor:pointer;padding:4px 8px}
  .modal .box .vbody{clear:both}
  /* head actions + reels trigger */
  .head-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .reelbtn{display:inline-flex;align-items:center;gap:7px;background:#8BAD6A;color:#0B0C0B;border:0;cursor:pointer;font-family:'IBM Plex Sans',sans-serif;font-size:13px;font-weight:700;padding:9px 16px;border-radius:3px}
  .reelbtn:hover{background:#9BBD7A}
  .reelbtn svg{display:block}
  /* reels view — full-screen vertical video feed */
  .reels{position:fixed;inset:0;z-index:80;background:#000;display:none}
  .reels.open{display:block}
  .reels-track{height:100%;overflow-y:scroll;scroll-snap-type:y mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none}
  .reels-track::-webkit-scrollbar{display:none}
  .reel{height:100%;scroll-snap-align:start;display:flex;align-items:center;justify-content:center}
  .reel-stage{position:relative;height:100%;width:min(460px,100%);background:#000;overflow:hidden}
  .reel-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.7)}
  .reel-video{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#000}
  .reel-video video{width:100%;height:100%;object-fit:cover}
  .reel-video iframe{width:100%;aspect-ratio:16/9;max-height:100%;border:0}
  .reel-badge{position:absolute;top:18px;left:18px;z-index:3;font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:600;letter-spacing:0.03em;padding:5px 9px;border-radius:3px;background:rgba(11,12,11,0.7);backdrop-filter:blur(4px);border:1px solid rgba(139,173,106,0.45);color:#8BAD6A}
  .reel-info{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:26px 22px 32px;background:linear-gradient(to top,rgba(0,0,0,0.9),rgba(0,0,0,0.35) 62%,transparent);pointer-events:none}
  .reel-info .rname{font-family:'Archivo',sans-serif;font-weight:800;font-size:23px;letter-spacing:-0.01em;color:#fff;margin:0 0 6px}
  .reel-info .rmeta{font-size:13px;color:#C8CDBE;line-height:1.5}
  .reel-info .rfoot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;pointer-events:auto}
  .reel-info .rprice{font-family:'IBM Plex Mono',monospace;font-size:13.5px;color:#fff}
  .reel-info .rbtn{background:#8BAD6A;color:#0B0C0B;text-decoration:none;font-weight:700;font-size:13.5px;padding:11px 18px;border-radius:3px;white-space:nowrap}
  .reels-close{position:fixed;top:16px;right:18px;z-index:90;width:42px;height:42px;border-radius:50%;background:rgba(20,22,20,0.7);backdrop-filter:blur(4px);border:1px solid rgba(255,255,255,0.18);color:#fff;font-size:18px;cursor:pointer;line-height:1}
  .reels-hint{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:85;font-family:'IBM Plex Mono',monospace;font-size:11.5px;letter-spacing:0.06em;color:rgba(255,255,255,0.6);pointer-events:none;animation:wwfade 2.6s ease-in-out infinite}
  @keyframes wwfade{0%,100%{opacity:.35}50%{opacity:.85}}
  footer.ft{border-top:1px solid rgba(255,255,255,0.07);padding:26px 0;font-family:'IBM Plex Mono',monospace;font-size:12.5px;color:#6E7466}
  @media(max-width:980px){
    .catalog{grid-template-columns:1fr;gap:24px}
    .side{position:static}
    .cats{flex-direction:row;flex-wrap:wrap}
    .cats button{width:auto}
    .grid{grid-template-columns:repeat(2,1fr)}
  }
  @media(max-width:560px){.grid{grid-template-columns:1fr}.head h1{font-size:26px}}
  /* theme toggle button (shared with the rest of the site via localStorage 'ww-theme') */
  .ww-toggle{position:fixed;right:18px;bottom:18px;z-index:50;width:44px;height:44px;border-radius:50%;background:#121412;color:#E8EAE4;border:1px solid rgba(255,255,255,0.12);cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,0.18)}
  .ww-toggle svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2}
  .ww-toggle .sun{display:none}.ww-toggle .moon{display:block}
  /* ===== LIGHT MODE (default) — overrides the dark base above ===== */
  html.ww-light body{background:#F4F5F0;color:#1E201A}
  html.ww-light a{color:#4F6E36}
  html.ww-light header.nav{background:rgba(255,255,255,0.85);border-bottom-color:rgba(0,0,0,0.08)}
  html.ww-light .brand span.txt{color:#17190F}
  html.ww-light .side .lbl{color:#4F6E36}
  html.ww-light .search input{background:#FFFFFF;border-color:rgba(0,0,0,0.14);color:#1E201A}
  html.ww-light .search input::placeholder{color:#6B7161}
  html.ww-light .search svg{stroke:#6B7161}
  html.ww-light .cats button{color:#5C6252}
  html.ww-light .cats button:hover{background:rgba(0,0,0,0.04);color:#17190F}
  html.ww-light .cats button.on{background:rgba(124,158,88,0.16);color:#17190F}
  html.ww-light .cats button .n{color:#6B7161}
  html.ww-light .cats button .dot{background:#C2C8B8}
  html.ww-light .cats button.on .dot{background:#7C9E58}
  html.ww-light .vidtoggle{color:#5C6252}
  html.ww-light .head h1{color:#17190F}
  html.ww-light .head h1 .sub{color:#6B7161}
  html.ww-light .eyebrow{color:#4F6E36}
  html.ww-light .meta{color:#6B7161}
  html.ww-light .meta b{color:#4F6E36}
  html.ww-light .reset{border-color:rgba(0,0,0,0.16);color:#3B3F33}
  html.ww-light .reset:hover{border-color:rgba(124,158,88,0.6);color:#17190F}
  html.ww-light .card{background:#FFFFFF;border-color:rgba(0,0,0,0.10)}
  html.ww-light .card .media{background:#ECEEE5}
  html.ww-light .card .badge{background:rgba(255,255,255,0.86);border-color:rgba(124,158,88,0.5);color:#4F6E36}
  html.ww-light .card .name{color:#17190F}
  html.ww-light .card .thc{color:#4F6E36;border-color:rgba(124,158,88,0.5)}
  html.ww-light .card .attrs{color:#5C6252}
  html.ww-light .card .attrs span{color:#6B7161}
  html.ww-light .card .foot{border-top-color:rgba(0,0,0,0.08)}
  html.ww-light .card .price{color:#3B3F33}
  html.ww-light .card .price b{color:#17190F}
  html.ww-light .card .go{border-color:rgba(0,0,0,0.16);color:#4F6E36}
  html.ww-light .card .go:hover{background:#7C9E58;color:#0B0C0B;border-color:#7C9E58}
  html.ww-light .empty{color:#6B7161}
  html.ww-light footer.ft{border-top-color:rgba(0,0,0,0.08);color:#6B7161}
  html.ww-light .ww-toggle{background:#FFFFFF;color:#16180F;border-color:rgba(0,0,0,0.12);box-shadow:0 8px 24px rgba(0,0,0,0.14)}
  html.ww-light .ww-toggle .sun{display:block}html.ww-light .ww-toggle .moon{display:none}
  /* .cta / .brand logo / .reelbtn keep the brand green; modal + reels stay dark (media viewers) */
</style>
<?php wp_head(); ?>
</head>
<body>
<header class="nav">
  <div class="wrap">
    <a class="brand" href="<?php echo esc_url( $home ); ?>"><span class="logo"></span><span class="txt">WEWANTWEED</span></a>
    <a class="cta" href="https://wa.me/33648091511" target="_blank" rel="noopener">WhatsApp</a>
  </div>
</header>

<button class="ww-toggle" id="ww-theme-toggle" aria-label="Basculer le thème clair / sombre">
  <svg class="moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>
  <svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>
</button>

<main class="wrap">
  <div class="catalog">

    <!-- SIDEBAR -->
    <aside class="side">
      <div>
        <p class="lbl">Parcourir</p>
        <div class="search">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>
          <input type="search" id="ww-search" placeholder="Rechercher un lot, une génétique…" autocomplete="off">
        </div>
      </div>

      <div>
        <p class="lbl">Catégories</p>
        <ul class="cats" id="ww-cats">
          <li><button class="on" data-cat="all"><span class="name"><i class="dot"></i>Tous les lots</span><span class="n"><?php echo (int) $total; ?></span></button></li>
          <?php foreach ( $cat_counts as $slug => $c ) : ?>
            <li><button data-cat="<?php echo esc_attr( $slug ); ?>"><span class="name"><i class="dot"></i><?php echo esc_html( $c['name'] ); ?></span><span class="n"><?php echo (int) $c['count']; ?></span></button></li>
          <?php endforeach; ?>
        </ul>
      </div>

      <div>
        <label class="vidtoggle"><input type="checkbox" id="ww-vid"> Avec vidéo uniquement</label>
      </div>
    </aside>

    <!-- MAIN -->
    <section>
      <div class="head">
        <div>
          <span class="eyebrow">Catalogue en gros</span>
          <h1>Tous nos lots <span class="sub">· <?php echo esc_html( gmdate( 'Y' ) ); ?></span></h1>
          <div class="meta"><b id="ww-count"><?php echo (int) $total; ?></b> lots · Prix HT · FDP 20€ · Panachage possible</div>
        </div>
        <div class="head-actions">
          <?php if ( $has_reels ) : ?><button class="reelbtn" id="ww-reels-open"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M8 5v14l11-7z"/></svg> Vue Reels</button><?php endif; ?>
          <button class="reset" id="ww-reset">↺ Réinitialiser</button>
        </div>

      <div class="grid" id="ww-grid">
        <?php foreach ( $rows as $r ) :
          $has_video = '' !== $r['video'];
          $attrs = array_filter( array( $r['size'], $r['smell'] ) );
        ?>
        <article class="card" data-name="<?php echo esc_attr( mb_strtolower( $r['name'] . ' ' . $r['size'] . ' ' . $r['smell'] . ' ' . $r['color'] ) ); ?>" data-cats="<?php echo esc_attr( implode( ' ', $r['cats'] ) ); ?>" data-video="<?php echo $has_video ? '1' : '0'; ?>">
          <div class="media">
            <a class="mlink" href="<?php echo esc_url( $r['url'] ); ?>" aria-label="Voir la fiche <?php echo esc_attr( $r['name'] ); ?>">
              <?php if ( $r['img'] ) : ?>
                <img src="<?php echo esc_url( $r['img'] ); ?>" alt="<?php echo esc_attr( $r['name'] . ' — fleur CBD en gros' ); ?>" loading="lazy" width="450" height="450">
              <?php endif; ?>
            </a>
            <?php if ( $r['status'] ) : ?><div class="badge"><?php echo esc_html( $r['status'] ); ?></div><?php endif; ?>
            <?php if ( $has_video ) : ?>
              <button class="play" data-vid="ww-vid-<?php echo esc_attr( $r['slug'] ); ?>" aria-label="Voir la vidéo de <?php echo esc_attr( $r['name'] ); ?>"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>
              <div class="vsrc" id="ww-vid-<?php echo esc_attr( $r['slug'] ); ?>" hidden><?php echo $r['video']; // sanitized in ww_render_video() ?></div>
            <?php endif; ?>
          </div>
          <div class="body">
            <div class="row1">
              <a class="name" href="<?php echo esc_url( $r['url'] ); ?>"><?php echo esc_html( $r['name'] ); ?></a>
              <span class="thc">THC &lt; 0,3%</span>
            </div>
            <p class="attrs"><?php echo $attrs ? esc_html( implode( ' · ', $attrs ) ) : ''; ?></p>
            <div class="foot">
              <span class="price"><?php echo $r['min'] ? 'À partir de <b>' . esc_html( $fmt( $r['min'] ) ) . '</b>' : 'Sur demande'; ?></span>
              <a class="go" href="<?php echo esc_url( $r['url'] ); ?>" aria-label="Voir le lot <?php echo esc_attr( $r['name'] ); ?>">→</a>
            </div>
          </div>
        </article>
        <?php endforeach; ?>
      </div>
      <p class="empty" id="ww-empty">Aucun lot ne correspond à ce filtre.</p>
    </section>
  </div>
</main>

<div class="modal" id="ww-modal">
  <div class="box">
    <button class="close" id="ww-modal-close" aria-label="Fermer">✕</button>
    <div class="vbody" id="ww-modal-body"></div>
  </div>
</div>

<?php if ( $has_reels ) : ?>
<!-- REELS VIEW — full-screen vertical video feed -->
<div class="reels" id="ww-reels" aria-hidden="true">
  <button class="reels-close" id="ww-reels-close" aria-label="Fermer la vue Reels">✕</button>
  <div class="reels-track">
    <?php foreach ( $reel_rows as $r ) :
      $rattrs = array_filter( array( $r['size'], $r['smell'] ) ); ?>
    <section class="reel" data-embed="ww-vid-<?php echo esc_attr( $r['slug'] ); ?>">
      <div class="reel-stage">
        <?php if ( $r['status'] ) : ?><div class="reel-badge"><?php echo esc_html( $r['status'] ); ?></div><?php endif; ?>
        <?php if ( $r['img'] ) : ?><img class="reel-poster" src="<?php echo esc_url( $r['img'] ); ?>" alt="" loading="lazy"><?php endif; ?>
        <div class="reel-video"></div>
        <div class="reel-info">
          <div class="rname"><?php echo esc_html( $r['name'] ); ?> — THC &lt; 0,3%</div>
          <div class="rmeta"><?php echo $rattrs ? esc_html( implode( ' · ', $rattrs ) ) : ''; ?></div>
          <div class="rfoot">
            <span class="rprice"><?php echo $r['min'] ? 'À partir de ' . esc_html( $fmt( $r['min'] ) ) : 'Sur demande'; ?></span>
            <a class="rbtn" href="<?php echo esc_url( $r['url'] ); ?>">Voir le lot →</a>
          </div>
        </div>
      </div>
    </section>
    <?php endforeach; ?>
  </div>
  <div class="reels-hint">Défilez&nbsp; ↑ ↓</div>
</div>
<?php endif; ?>

<footer class="ft">
  <div class="wrap">© <?php echo esc_html( gmdate( 'Y' ) ); ?> WeWantWeed — Vente en gros réservée aux professionnels (SIRET requis). &nbsp;<a href="<?php echo esc_url( $home ); ?>">Retour à l'accueil</a></div>
</footer>

<script>
(function(){
  var grid = document.getElementById('ww-grid');
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
  var search = document.getElementById('ww-search');
  var vidOnly = document.getElementById('ww-vid');
  var countEl = document.getElementById('ww-count');
  var emptyEl = document.getElementById('ww-empty');
  var catBtns = Array.prototype.slice.call(document.querySelectorAll('#ww-cats button'));
  var cat = 'all';

  function apply(){
    var q = (search.value || '').trim().toLowerCase();
    var onlyVid = vidOnly.checked;
    var shown = 0;
    cards.forEach(function(c){
      var okCat = cat === 'all' || (' ' + c.dataset.cats + ' ').indexOf(' ' + cat + ' ') > -1;
      var okSearch = !q || c.dataset.name.indexOf(q) > -1;
      var okVid = !onlyVid || c.dataset.video === '1';
      var show = okCat && okSearch && okVid;
      c.style.display = show ? '' : 'none';
      if (show) shown++;
    });
    countEl.textContent = shown;
    emptyEl.style.display = shown ? 'none' : 'block';
  }

  catBtns.forEach(function(b){
    b.addEventListener('click', function(){
      catBtns.forEach(function(x){ x.classList.remove('on'); });
      b.classList.add('on');
      cat = b.dataset.cat;
      apply();
    });
  });
  search.addEventListener('input', apply);
  vidOnly.addEventListener('change', apply);
  document.getElementById('ww-reset').addEventListener('click', function(){
    search.value = ''; vidOnly.checked = false; cat = 'all';
    catBtns.forEach(function(x){ x.classList.toggle('on', x.dataset.cat === 'all'); });
    apply();
  });

  // video lightbox — clone the server-rendered embed node (no innerHTML).
  var modal = document.getElementById('ww-modal');
  var body = document.getElementById('ww-modal-body');
  function openVid(id){
    var src = document.getElementById(id);
    if (!src || !src.firstElementChild) return;
    var node = src.firstElementChild.cloneNode(true);
    body.replaceChildren(node);
    if (node.tagName === 'IFRAME') {
      node.src = node.src + (node.src.indexOf('?') > -1 ? '&' : '?') + 'autoplay=1';
    } else if (node.tagName === 'VIDEO') {
      try { node.play(); } catch (e) {}
    }
    modal.classList.add('open');
  }
  function closeVid(){ modal.classList.remove('open'); body.replaceChildren(); }
  grid.addEventListener('click', function(e){
    var btn = e.target.closest('.play');
    if (btn) { e.preventDefault(); openVid(btn.dataset.vid); }
  });
  document.getElementById('ww-modal-close').addEventListener('click', closeVid);
  modal.addEventListener('click', function(e){ if (e.target === modal) closeVid(); });

  // reels view — vertical video feed; only the reel in view plays (muted).
  var reels = document.getElementById('ww-reels');
  var openBtn = document.getElementById('ww-reels-open');
  function closeReels(){}
  if (reels && openBtn) {
    var track = reels.querySelector('.reels-track');
    var secs = Array.prototype.slice.call(reels.querySelectorAll('.reel'));
    function activate(sec){
      if (sec.classList.contains('playing')) return;
      var src = document.getElementById(sec.dataset.embed);
      if (src && src.firstElementChild) {
        var node = src.firstElementChild.cloneNode(true);
        if (node.tagName === 'IFRAME') {
          node.src = node.src + (node.src.indexOf('?') > -1 ? '&' : '?') + 'autoplay=1&mute=1&muted=1';
        } else if (node.tagName === 'VIDEO') {
          node.muted = true; node.loop = true; node.setAttribute('playsinline', '');
        }
        sec.querySelector('.reel-video').replaceChildren(node);
        if (node.tagName === 'VIDEO') { try { node.play(); } catch (e) {} }
      }
      sec.classList.add('playing');
    }
    function deactivate(sec){
      if (!sec.classList.contains('playing')) return;
      sec.querySelector('.reel-video').replaceChildren();
      sec.classList.remove('playing');
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting && e.intersectionRatio >= 0.6) activate(e.target);
        else deactivate(e.target);
      });
    }, { root: track, threshold: [0, 0.6, 1] });
    function openReels(){
      reels.classList.add('open'); reels.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; track.scrollTop = 0;
      secs.forEach(function(s){ io.observe(s); });
    }
    closeReels = function(){
      reels.classList.remove('open'); reels.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      secs.forEach(function(s){ io.unobserve(s); deactivate(s); });
    };
    openBtn.addEventListener('click', openReels);
    document.getElementById('ww-reels-close').addEventListener('click', closeReels);
  }

  // theme toggle — shares localStorage 'ww-theme' with the homepage.
  var themeBtn = document.getElementById('ww-theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', function(){
    var light = document.documentElement.classList.toggle('ww-light');
    try { localStorage.setItem('ww-theme', light ? 'light' : 'dark'); } catch(e){}
  });

  document.addEventListener('keydown', function(e){
    if (e.key !== 'Escape') return;
    if (reels && reels.classList.contains('open')) closeReels();
    else closeVid();
  });
})();
</script>
<?php wp_footer(); ?>
</body>
</html>
