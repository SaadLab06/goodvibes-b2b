<?php
/**
 * WeWantWeed — "Produit" custom post type.
 *
 * Lets a non-developer add / edit CBD products (name, attributes, pricing
 * tiers, photo, optional video) straight from the WordPress admin. Products:
 *   - feed the homepage grid via ww_products_data() (injected into the
 *     client-side render engine in index.php), and
 *   - each get their own server-rendered, indexable page (single-produit.php).
 *
 * No WooCommerce — this site runs on SQLite, which WooCommerce doesn't support,
 * and there is no online checkout (B2B lead-gen). No ACF dependency either:
 * native register_post_type + a hand-rolled meta box. ponytail: smallest thing
 * that lets the writer self-serve.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/* ------------------------------------------------------------------------ *
 * 1) Register the CPT
 * ------------------------------------------------------------------------ */
add_action( 'init', function () {
	register_post_type( 'produit', array(
		'labels'        => array(
			'name'          => 'Produits',
			'singular_name' => 'Produit',
			'add_new'       => 'Ajouter un produit',
			'add_new_item'  => 'Ajouter un nouveau produit',
			'edit_item'     => 'Modifier le produit',
			'new_item'      => 'Nouveau produit',
			'view_item'     => 'Voir le produit',
			'search_items'  => 'Rechercher un produit',
			'not_found'     => 'Aucun produit',
			'all_items'     => 'Tous les produits',
			'menu_name'     => 'Produits',
		),
		'public'        => true,
		'has_archive'   => 'produits',
		'menu_icon'     => 'dashicons-carrot',
		'menu_position' => 5,
		'supports'      => array( 'title', 'editor', 'thumbnail' ),
		'rewrite'       => array( 'slug' => 'produit', 'with_front' => false ),
		'show_in_rest'  => true,
	) );
}, 10 );

/* ------------------------------------------------------------------------ *
 * 1b) Category taxonomy — groups products (Indoor, Greenhouse…) and powers
 *     the sidebar filter on the /produits/ catalog page. Native taxonomy so
 *     the writer gets a clean checkbox UI + admin column, no ACF.
 * ------------------------------------------------------------------------ */
add_action( 'init', function () {
	register_taxonomy( 'categorie_produit', 'produit', array(
		'labels'            => array(
			'name'          => 'Catégories',
			'singular_name' => 'Catégorie',
			'add_new_item'  => 'Ajouter une catégorie',
			'all_items'     => 'Toutes les catégories',
			'menu_name'     => 'Catégories',
			'search_items'  => 'Rechercher une catégorie',
		),
		'hierarchical'      => true,
		'public'            => true,
		'show_admin_column' => true,
		'show_in_rest'      => true,
		'rewrite'           => array( 'slug' => 'categorie', 'with_front' => false ),
	) );
}, 11 );

/* ------------------------------------------------------------------------ *
 * 1c) Expose the product meta to the REST API so products can be created /
 *     edited programmatically (auth required). Protected keys (leading _)
 *     need an auth_callback to be writable over REST.
 * ------------------------------------------------------------------------ */
add_action( 'init', function () {
	$args = array(
		'show_in_rest'  => true,
		'single'        => true,
		'type'          => 'string',
		'auth_callback' => function () { return current_user_can( 'edit_posts' ); },
	);
	foreach ( array( 'size', 'smell', 'color', 'status', 'review', 'tiers', 'video', 'pexels_id' ) as $k ) {
		register_post_meta( 'produit', '_ww_' . $k, $args );
	}
}, 12 );

/* ------------------------------------------------------------------------ *
 * 2) Editable fields (single source of truth for the meta box + save)
 * ------------------------------------------------------------------------ */
function ww_produit_fields() {
	return array(
		'size'   => array( 'Taille', 'text', 'ex : Têtes moyennes, denses' ),
		'smell'  => array( 'Odeur', 'text', 'ex : Terreux, pin, résine' ),
		'color'  => array( 'Couleur', 'text', 'ex : Vert foncé, trichomes blancs' ),
		'status' => array( 'Badge (optionnel)', 'text', 'ex : Nouveau, Drop — vide = aucun badge' ),
		'review' => array( 'Avis / phrase de présentation', 'textarea', 'Une phrase qui donne envie.' ),
		'tiers'  => array( 'Tarifs — une ligne par palier : quantité | prix', 'textarea', "100 g | 320 €\n250 g | 750 €\n500 g | 1 400 €\n1 kg | 2 600 €" ),
		'video'  => array( 'Vidéo (URL YouTube, Vimeo ou .mp4 — optionnel)', 'text', 'https://youtu.be/… — laisser vide si pas de vidéo' ),
	);
}

/* ------------------------------------------------------------------------ *
 * 3) Meta box
 * ------------------------------------------------------------------------ */
add_action( 'add_meta_boxes', function () {
	add_meta_box( 'ww_produit_details', 'Détails du produit', 'ww_produit_metabox', 'produit', 'normal', 'high' );
} );

function ww_produit_metabox( $post ) {
	wp_nonce_field( 'ww_produit_save', 'ww_produit_nonce' );
	echo '<style>.ww-f{margin:16px 0}.ww-f label{display:block;font-weight:600;margin-bottom:5px}.ww-f input,.ww-f textarea{width:100%;padding:8px;box-sizing:border-box}.ww-f textarea{min-height:96px;font-family:Menlo,Consolas,monospace}.ww-f .hint{color:#666;margin:4px 0 0;font-size:12px}</style>';
	foreach ( ww_produit_fields() as $key => $f ) {
		list( $label, $type, $hint ) = $f;
		$val = get_post_meta( $post->ID, '_ww_' . $key, true );
		echo '<div class="ww-f"><label for="ww_' . esc_attr( $key ) . '">' . esc_html( $label ) . '</label>';
		if ( 'textarea' === $type ) {
			echo '<textarea id="ww_' . esc_attr( $key ) . '" name="ww_' . esc_attr( $key ) . '">' . esc_textarea( $val ) . '</textarea>';
		} else {
			echo '<input type="text" id="ww_' . esc_attr( $key ) . '" name="ww_' . esc_attr( $key ) . '" value="' . esc_attr( $val ) . '">';
		}
		echo '<p class="hint">' . esc_html( $hint ) . '</p></div>';
	}
	echo '<div class="ww-f"><p class="hint"><strong>Photo du produit :</strong> utilisez « Image mise en avant » (colonne de droite). &nbsp;<strong>Description longue (SEO) :</strong> le grand éditeur au-dessus de ce bloc.</p></div>';
}

/* ------------------------------------------------------------------------ *
 * 4) Save
 * ------------------------------------------------------------------------ */
add_action( 'save_post_produit', function ( $post_id ) {
	if ( ! isset( $_POST['ww_produit_nonce'] ) || ! wp_verify_nonce( $_POST['ww_produit_nonce'], 'ww_produit_save' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	foreach ( array_keys( ww_produit_fields() ) as $key ) {
		if ( ! isset( $_POST[ 'ww_' . $key ] ) ) {
			continue;
		}
		$raw = wp_unslash( $_POST[ 'ww_' . $key ] );
		$val = in_array( $key, array( 'tiers', 'review' ), true )
			? sanitize_textarea_field( $raw )
			: sanitize_text_field( $raw );
		update_post_meta( $post_id, '_ww_' . $key, $val );
	}
} );

/* ------------------------------------------------------------------------ *
 * 5) Helpers — image, tiers, price, video
 * ------------------------------------------------------------------------ */

/** Featured image URL, falling back to the seeded Pexels shot, then ''. */
function ww_product_image( $post_id, $size = 'medium_large' ) {
	$img = get_the_post_thumbnail_url( $post_id, $size );
	if ( $img ) {
		return $img;
	}
	$pexels = get_post_meta( $post_id, '_ww_pexels_id', true );
	if ( $pexels ) {
		// Keep the grid light (450px) but give the single page a sharp shot (800px),
		// until the writer uploads a real featured image (then WP sizes it natively).
		$w = ( 'medium' === $size ) ? 450 : 800;
		return 'https://images.pexels.com/photos/' . rawurlencode( $pexels ) . '/pexels-photo-' . rawurlencode( $pexels ) . '.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=' . $w . '&h=' . $w;
	}
	return '';
}

/** "100 g | 320 €" lines -> [ ['100 g','320 €'], ... ]. */
function ww_parse_tiers( $raw ) {
	$tiers = array();
	foreach ( preg_split( '/\r\n|\r|\n/', (string) $raw ) as $line ) {
		$line = trim( $line );
		if ( '' === $line ) {
			continue;
		}
		$parts = array_map( 'trim', explode( '|', $line, 2 ) );
		$tiers[] = array( $parts[0], isset( $parts[1] ) ? $parts[1] : '' );
	}
	return $tiers;
}

/** "2 600 €" -> 2600 (int). Prices here are whole euros. */
function ww_price_to_number( $s ) {
	return (int) preg_replace( '/[^\d]/', '', (string) $s );
}

/** Render a product video from a URL (YouTube / Vimeo / self-hosted). $poster
 *  is an optional image shown for self-hosted <video> until the first frame. */
function ww_render_video( $url, $poster = '' ) {
	$url = trim( (string) $url );
	if ( '' === $url ) {
		return '';
	}
	if ( preg_match( '~(?:youtube\.com/(?:watch\?v=|embed/)|youtu\.be/)([A-Za-z0-9_-]{6,})~', $url, $m ) ) {
		return '<iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/' . esc_attr( $m[1] ) . '" title="Vidéo produit" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0;border-radius:6px"></iframe>';
	}
	if ( preg_match( '~vimeo\.com/(?:video/)?(\d+)~', $url, $m ) ) {
		return '<iframe loading="lazy" src="https://player.vimeo.com/video/' . esc_attr( $m[1] ) . '" title="Vidéo produit" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0;border-radius:6px"></iframe>';
	}
	if ( preg_match( '~\.(mp4|webm|ogv)(\?.*)?$~i', $url ) ) {
		$p = $poster ? ' poster="' . esc_url( $poster ) . '"' : '';
		return '<video controls preload="none" playsinline' . $p . ' style="width:100%;border-radius:6px" src="' . esc_url( $url ) . '"></video>';
	}
	return '<a href="' . esc_url( $url ) . '" target="_blank" rel="noopener" style="color:#8BAD6A">Voir la vidéo →</a>';
}

/* ------------------------------------------------------------------------ *
 * 6) Product data for the homepage client-side grid
 * ------------------------------------------------------------------------ */
function ww_products_data() {
	$q = new WP_Query( array(
		'post_type'      => 'produit',
		'post_status'    => 'publish',
		'posts_per_page' => 50,
		'orderby'        => array( 'menu_order' => 'ASC', 'date' => 'ASC' ),
		'no_found_rows'  => true,
	) );

	$out = array();
	foreach ( $q->posts as $p ) {
		$out[] = array(
			'id'     => $p->post_name,
			'name'   => get_the_title( $p ),
			'status' => (string) get_post_meta( $p->ID, '_ww_status', true ),
			'size'   => (string) get_post_meta( $p->ID, '_ww_size', true ),
			'smell'  => (string) get_post_meta( $p->ID, '_ww_smell', true ),
			'color'  => (string) get_post_meta( $p->ID, '_ww_color', true ),
			'review' => (string) get_post_meta( $p->ID, '_ww_review', true ),
			'tiers'  => ww_parse_tiers( get_post_meta( $p->ID, '_ww_tiers', true ) ),
			'img'    => ww_product_image( $p->ID, 'medium' ),
			'video'  => (string) get_post_meta( $p->ID, '_ww_video', true ),
			'url'    => get_permalink( $p ),
		);
	}
	wp_reset_postdata();

	return empty( $out ) ? ww_products_fallback() : $out;
}

/** The 4 launch strains, so the grid is never empty (pre-seed / query fail). */
function ww_products_fallback() {
	$px = function ( $id ) {
		return 'https://images.pexels.com/photos/' . $id . '/pexels-photo-' . $id . '.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=450&h=450';
	};
	$rows = ww_products_seed_rows();
	$out  = array();
	foreach ( $rows as $r ) {
		$out[] = array(
			'id'     => $r['slug'],
			'name'   => $r['name'],
			'status' => $r['status'],
			'size'   => $r['size'],
			'smell'  => $r['smell'],
			'color'  => $r['color'],
			'review' => $r['review'],
			'tiers'  => ww_parse_tiers( $r['tiers'] ),
			'img'    => $px( $r['pexels'] ),
			'video'  => '',
			'url'    => '#lots',
		);
	}
	return $out;
}

/* ------------------------------------------------------------------------ *
 * 7) One-time seed of the 4 launch products
 * ------------------------------------------------------------------------ */
function ww_products_seed_rows() {
	return array(
		array( 'slug' => 'gorilla-glue', 'name' => 'Gorilla Glue', 'status' => 'Drop',
			'size' => 'Têtes moyennes, denses', 'smell' => 'Terreux, pin, résine', 'color' => 'Vert foncé, trichomes blancs',
			'review' => "Du collant, du goût, une vraie indoor de tous les jours qui ne déçoit jamais en boutique.",
			'tiers' => "100 g | 320 €\n250 g | 750 €\n500 g | 1 400 €\n1 kg | 2 600 €", 'pexels' => 30682040 ),
		array( 'slug' => 'amnesia-haze', 'name' => 'Amnesia Haze', 'status' => 'Nouveau',
			'size' => 'Têtes aérées, allongées', 'smell' => 'Agrumes, citron, sativa', 'color' => 'Vert clair, pistils orangés',
			'review' => "La haze classique bien faite. Nez puissant, ça tourne vite, un must si vous manquez de sativa.",
			'tiers' => "100 g | 300 €\n250 g | 700 €\n500 g | 1 300 €\n1 kg | 2 400 €", 'pexels' => 28862111 ),
		array( 'slug' => 'purple-punch', 'name' => 'Purple Punch', 'status' => 'Drop',
			'size' => 'Compacte, petites têtes', 'smell' => 'Raisin, fruits rouges, sucré', 'color' => 'Reflets violets profonds',
			'review' => "Belle pièce visuelle, le violet fait vendre. Stock limité, je n’en aurai pas toujours.",
			'tiers' => "100 g | 350 €\n250 g | 820 €\n500 g | 1 550 €\n1 kg | 2 900 €", 'pexels' => 12300117 ),
		array( 'slug' => 'og-kush', 'name' => 'OG Kush', 'status' => '',
			'size' => 'Têtes moyennes, serrées', 'smell' => 'Pin, diesel, terreux', 'color' => 'Vert olive, trichomes nets',
			'review' => "La valeur sûre. Si vous ne deviez en prendre qu’une, ce serait celle-là. Rapport qualité/prix imbattable.",
			'tiers' => "100 g | 310 €\n250 g | 720 €\n500 g | 1 350 €\n1 kg | 2 500 €", 'pexels' => 2753946 ),
	);
}

add_action( 'init', function () {
	if ( get_option( 'ww_products_seeded' ) ) {
		return;
	}
	$existing = get_posts( array( 'post_type' => 'produit', 'post_status' => 'any', 'numberposts' => 1, 'fields' => 'ids' ) );
	if ( empty( $existing ) ) {
		$order = 0;
		foreach ( ww_products_seed_rows() as $r ) {
			$id = wp_insert_post( array(
				'post_type'   => 'produit',
				'post_status' => 'publish',
				'post_title'  => $r['name'],
				'post_name'   => $r['slug'],
				'menu_order'  => $order++,
			) );
			if ( $id && ! is_wp_error( $id ) ) {
				update_post_meta( $id, '_ww_status', $r['status'] );
				update_post_meta( $id, '_ww_size', $r['size'] );
				update_post_meta( $id, '_ww_smell', $r['smell'] );
				update_post_meta( $id, '_ww_color', $r['color'] );
				update_post_meta( $id, '_ww_review', $r['review'] );
				update_post_meta( $id, '_ww_tiers', $r['tiers'] );
				update_post_meta( $id, '_ww_pexels_id', $r['pexels'] );
			}
		}
	}
	update_option( 'ww_products_seeded', 1 );
	flush_rewrite_rules(); // register the /produit/… permalinks once
}, 20 );

/* ------------------------------------------------------------------------ *
 * 8) One-time catalog setup — seed categories + flush the /produits/ archive.
 *    Keyed on its own option so it runs on sites where products were already
 *    seeded (the archive + taxonomy rewrite rules need a fresh flush).
 * ------------------------------------------------------------------------ */
add_action( 'init', function () {
	if ( get_option( 'ww_catalog_seeded' ) ) {
		return;
	}
	$cats = array( 'Indoor', 'Greenhouse', 'Glasshouse', 'Outdoor', 'Kief', 'Small Buds', 'Trim' );
	foreach ( $cats as $c ) {
		if ( ! term_exists( $c, 'categorie_produit' ) ) {
			wp_insert_term( $c, 'categorie_produit' );
		}
	}
	// Give any uncategorised products a default category so the sidebar filter
	// shows results on first view (non-destructive: only fills empty ones).
	$indoor = get_term_by( 'name', 'Indoor', 'categorie_produit' );
	if ( $indoor && ! is_wp_error( $indoor ) ) {
		$ids = get_posts( array( 'post_type' => 'produit', 'post_status' => 'any', 'numberposts' => -1, 'fields' => 'ids' ) );
		foreach ( $ids as $pid ) {
			if ( ! wp_get_post_terms( $pid, 'categorie_produit', array( 'fields' => 'ids' ) ) ) {
				wp_set_object_terms( $pid, (int) $indoor->term_id, 'categorie_produit' );
			}
		}
	}
	flush_rewrite_rules();
	update_option( 'ww_catalog_seeded', 1 );
}, 21 );

/* ------------------------------------------------------------------------ *
 * 9) One-time demo seed v2 — attach demo videos to the launch strains and add
 *    4 more products, so the video grid + Reels view have content to show.
 *    Runs server-side (full caps) since the host strips REST auth headers.
 *    Videos are Google's public sample clips (placeholders — swap in WP admin).
 * ------------------------------------------------------------------------ */
add_action( 'init', function () {
	if ( get_option( 'ww_seed_v2' ) ) {
		return;
	}
	$vid = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/';

	$set_cat = function ( $post_id, $cat ) {
		$term = get_term_by( 'name', $cat, 'categorie_produit' );
		if ( $term && ! is_wp_error( $term ) ) {
			wp_set_object_terms( $post_id, (int) $term->term_id, 'categorie_produit' );
		}
	};
	$find = function ( $slug ) {
		$p = get_posts( array( 'post_type' => 'produit', 'name' => $slug, 'post_status' => 'any', 'numberposts' => 1 ) );
		return $p ? $p[0]->ID : 0;
	};

	// (a) videos + category spread on the 4 launch strains.
	$existing = array(
		'gorilla-glue' => array( $vid . 'BigBuckBunny.mp4',   'Indoor' ),
		'amnesia-haze' => array( $vid . 'ElephantsDream.mp4', 'Greenhouse' ),
		'purple-punch' => array( $vid . 'ForBiggerBlazes.mp4', 'Outdoor' ),
		'og-kush'      => array( $vid . 'ForBiggerFun.mp4',   'Indoor' ),
	);
	foreach ( $existing as $slug => $info ) {
		$id = $find( $slug );
		if ( $id ) {
			update_post_meta( $id, '_ww_video', $info[0] );
			$set_cat( $id, $info[1] );
		}
	}

	// (b) four more demo products.
	$new = array(
		array( 'slug' => 'lemon-haze', 'name' => 'Lemon Haze', 'status' => 'Nouveau', 'cat' => 'Greenhouse', 'pexels' => '28862111', 'vid' => 'Sintel.mp4', 'order' => 10,
			'size' => 'Têtes moyennes, résineuses', 'smell' => 'Citron, agrumes, encens', 'color' => 'Vert clair, pistils orange',
			'review' => 'Une haze citronnée hyper parfumée, parfaite pour renouveler le rayon sativa.',
			'tiers' => "100 g | 290 €\n250 g | 680 €\n500 g | 1 250 €\n1 kg | 2 300 €" ),
		array( 'slug' => 'white-widow', 'name' => 'White Widow', 'status' => '', 'cat' => 'Indoor', 'pexels' => '30682040', 'vid' => 'TearsOfSteel.mp4', 'order' => 11,
			'size' => 'Têtes compactes, givrées', 'smell' => 'Terreux, boisé, épicé', 'color' => 'Vert clair, trichomes denses',
			'review' => 'La classique blindée de résine. Une valeur sûre qui tourne toute l’année.',
			'tiers' => "100 g | 330 €\n250 g | 770 €\n500 g | 1 450 €\n1 kg | 2 700 €" ),
		array( 'slug' => 'critical-mango', 'name' => 'Critical Mango', 'status' => 'Drop', 'cat' => 'Outdoor', 'pexels' => '2753946', 'vid' => 'ForBiggerJoyrides.mp4', 'order' => 12,
			'size' => 'Grosses têtes aérées', 'smell' => 'Mangue, fruits tropicaux, sucré', 'color' => 'Vert tendre, pistils ambrés',
			'review' => 'Le nez fruité qui fait vendre. Outdoor de qualité à prix agressif.',
			'tiers' => "100 g | 260 €\n250 g | 600 €\n500 g | 1 100 €\n1 kg | 2 000 €" ),
		array( 'slug' => 'blueberry-kush', 'name' => 'Blueberry Kush', 'status' => 'Nouveau', 'cat' => 'Greenhouse', 'pexels' => '12300117', 'vid' => 'ForBiggerMeltdowns.mp4', 'order' => 13,
			'size' => 'Têtes denses, violacées', 'smell' => 'Myrtille, fruits rouges, sucré', 'color' => 'Reflets bleu-violet',
			'review' => 'Le violet qui accroche l’œil en vitrine, avec un vrai goût de myrtille.',
			'tiers' => "100 g | 340 €\n250 g | 800 €\n500 g | 1 500 €\n1 kg | 2 800 €" ),
	);
	foreach ( $new as $n ) {
		if ( $find( $n['slug'] ) ) {
			continue;
		}
		$id = wp_insert_post( array(
			'post_type'   => 'produit',
			'post_status' => 'publish',
			'post_title'  => $n['name'],
			'post_name'   => $n['slug'],
			'menu_order'  => $n['order'],
		) );
		if ( $id && ! is_wp_error( $id ) ) {
			update_post_meta( $id, '_ww_status', $n['status'] );
			update_post_meta( $id, '_ww_size', $n['size'] );
			update_post_meta( $id, '_ww_smell', $n['smell'] );
			update_post_meta( $id, '_ww_color', $n['color'] );
			update_post_meta( $id, '_ww_review', $n['review'] );
			update_post_meta( $id, '_ww_tiers', $n['tiers'] );
			update_post_meta( $id, '_ww_pexels_id', $n['pexels'] );
			update_post_meta( $id, '_ww_video', $vid . $n['vid'] );
			$set_cat( $id, $n['cat'] );
		}
	}
	update_option( 'ww_seed_v2', 1 );
}, 22 );

/* ------------------------------------------------------------------------ *
 * 10) Seed v3 — the Google sample-video bucket now returns HTTP 403 (dead),
 *     which showed "No video with supported format" in the player. Re-point
 *     every demo product at stable, range-serving sample clips (W3C +
 *     test-videos.co.uk). Placeholders still — swap for real footage in WP
 *     admin. Keyed on its own option so it re-runs where v2 already ran.
 * ------------------------------------------------------------------------ */
add_action( 'init', function () {
	if ( get_option( 'ww_seed_v3' ) ) {
		return;
	}
	$videos = array(
		'gorilla-glue'   => 'https://media.w3.org/2010/05/sintel/trailer.mp4',
		'amnesia-haze'   => 'https://media.w3.org/2010/05/bunny/trailer.mp4',
		'purple-punch'   => 'https://media.w3.org/2010/05/video/movie_300.mp4',
		'og-kush'        => 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
		'lemon-haze'     => 'https://test-videos.co.uk/vids/jellyfish/mp4/h264/360/Jellyfish_360_10s_1MB.mp4',
		'white-widow'    => 'https://test-videos.co.uk/vids/sintel/mp4/h264/360/Sintel_360_10s_1MB.mp4',
		'critical-mango' => 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
		'blueberry-kush' => 'https://media.w3.org/2010/05/sintel/trailer.mp4',
	);
	foreach ( $videos as $slug => $url ) {
		$p = get_posts( array( 'post_type' => 'produit', 'name' => $slug, 'post_status' => 'any', 'numberposts' => 1 ) );
		if ( $p ) {
			update_post_meta( $p[0]->ID, '_ww_video', $url );
		}
	}
	update_option( 'ww_seed_v3', 1 );
}, 23 );
