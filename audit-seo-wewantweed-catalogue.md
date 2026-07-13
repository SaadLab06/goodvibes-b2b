# Audit SEO — Catalogue & fiches produit WeWantWeed

**Date :** 2026-07-12 · **Périmètre :** les nouvelles pages server-rendered (`/index.php/produits/` + `/index.php/produit/{slug}/`) et leur impact sur le site.
**Stack :** WordPress (SQLite) + thème `wewantweed` v1.6.0 + Yoast SEO + Site Kit + LWS Optimize (cache edge « Anubis »). Permaliens **PathInfo** (`/index.php/...`).

> Tous les problèmes 🔴 listés ci-dessous ont été **corrigés et déployés en production** dans le même passage. Le tableau distingue « avant » / « après ».

---

## 1. Score global

| Catégorie | Avant | Après | Justification |
|---|---|---|---|
| Technique | 62/100 | 90/100 | `<title>` absent → corrigé ; favicon absent → corrigé ; canonical OK ; PathInfo propre |
| On-Page | 45/100 | 88/100 | Aucun `<title>` ni meta description sur catalogue/fiches → ajoutés |
| Contenu | 70/100 | 82/100 | 8 fiches avec attributs + description ; homepage produits toujours client-rendered |
| Schema | 85/100 | 90/100 | CollectionPage/ItemList + Product/AggregateOffer présents et valides |
| Maillage | 75/100 | 85/100 | Home → catalogue → fiche → home ; catégories filtrables |
| **Global** | **63/100** | **87/100** | |

---

## 2. Résumé exécutif

1. **🔴 CRITIQUE (corrigé) — Aucune balise `<title>` sur le catalogue et les fiches produit.** Le thème n'active pas `add_theme_support('title-tag')`, donc ni WordPress ni Yoast ne généraient de `<title>` sur ces gabarits auto-portants. Pages livrées à Google **sans titre**.
2. **🔴 CRITIQUE (corrigé) — Aucune meta description** sur le catalogue et les fiches.
3. **🔴 IMPORTANT (corrigé) — Favicon absent** sur toutes les nouvelles pages (0 balise `icon`).
4. **🟠 (contexte) — La homepage rend ses produits en JavaScript** (support.js) → invisibles au crawl. Les nouvelles fiches server-rendered corrigent ça pour l'indexation produit.
5. **8 produits + vidéos** créés ; catalogue, filtres, vidéos et vue Reels opérationnels.

---

## 3. Problèmes par priorité

### 🔴 P1 — `<title>` manquant (CORRIGÉ ✅ déployé)
- **Pages :** `https://wewantweed.fr/index.php/produits/` ET les 8 fiches `https://wewantweed.fr/index.php/produit/{slug}/` (gorilla-glue, amnesia-haze, purple-punch, og-kush, lemon-haze, white-widow, critical-mango, blueberry-kush).
- **Constat exact (avant) :** `grep '<title'` → **0 occurrence**. Seul `og:title` était émis par Yoast (`"Produits Archive - WeWantWeed"`, `"Gorilla Glue - WeWantWeed"`), pas la balise `<title>` (impossible sans `title-tag`).
- **Impact :** Google fabrique un titre à partir du contenu → CTR SERP dégradé, mot-clé non maîtrisé.
- **Correctif appliqué :** émission d'un `<title>` dans le gabarit.
  - Catalogue → `<title>Catalogue Fleurs CBD en Gros 2026 — Tous nos lots | WeWantWeed</title>` (✅ vérifié live)
  - Fiche → `<title>{Nom} — Fleur CBD en gros · {statut} (THC < 0,3%) | WeWantWeed</title>` — ex. live : `Lemon Haze — Fleur CBD en gros · Nouveau (THC < 0,3%) | WeWantWeed`

### 🔴 P2 — Meta description manquante (CORRIGÉ ✅ déployé)
- **Pages :** identiques à P1.
- **Constat (avant) :** `<meta name="description">` absent (Yoast ne génère pas de description pour l'archive CPT ni les fiches sans template configuré).
- **Correctif :** description injectée dans le `<head>`.
  - Catalogue → `Catalogue de fleurs CBD en gros pour professionnels : 8 lots indoor conformes (THC < 0,3%), prix HT dégressifs, panachage possible, livraison 24h.`
  - Fiche → dérivée du champ « avis/description » (155 car. max), ex. `Une haze citronnée hyper parfumée, parfaite pour renouveler le rayon sativa.`

### 🔴 P3 — Favicon absent (CORRIGÉ ✅ déployé)
- **Pages :** catalogue + toutes les fiches. **Constat (avant) :** 0 balise `rel="...icon..."`.
- **Cause :** gabarits auto-portants (pas de `header.php`) ne reprenaient pas les 3 `<link>` icônes de `index.php`.
- **Correctif :** ajout des 3 liens (SVG data-URI + `favicon.ico` + `apple-touch-icon.png`). **Vérifié live : 3 liens présents.**

### 🟠 P4 — Produits homepage invisibles au crawl (atténué)
- **Page :** `https://wewantweed.fr/` — la grille « Lots disponibles » est rendue par `support.js` (JSON injecté). Le HTML brut ne contient pas les prix/attributs produit.
- **Atténuation :** chaque produit dispose maintenant d'une **fiche server-rendered indexable** (`/index.php/produit/{slug}/`) avec `Product` + `AggregateOffer` JSON-LD, liée depuis le catalogue lui-même server-rendered. Google indexe les produits via ces pages.
- **Reste (optionnel) :** ajouter un `<noscript>` listant les lots sur la home si l'on veut aussi indexer la grille d'accueil.

### 🟡 P5 — Mineurs
- `og:image` absent sur catalogue/fiches (Yoast n'a pas d'image par défaut). Impact partage social. *Fix suggéré : ajouter `og:image` = photo produit sur la fiche.*
- Fiches : pas de fil d'Ariane visible HTML (le `BreadcrumbList` JSON-LD est présent, lui). *Nice-to-have.*

---

## 4. Schema markup (état)

- **Catalogue** — présents & valides : `CollectionPage`, `ItemList` (8 `ListItem` → URLs fiches), + `WebSite`/`SearchAction` (Yoast). ✅
- **Fiche produit** — présents & valides : `Product` + `Brand` + `AggregateOffer` (`priceCurrency:EUR`, `lowPrice`/`highPrice` dérivés des paliers, `availability:InStock`), `BreadcrumbList`, `WebPage` (Yoast). ✅
- **Cohérence prix :** `AggregateOffer.lowPrice` = plus bas palier (ex. Lemon Haze 290 €) — cohérent avec « À partir de 290 € » affiché. ✅

---

## 5. Quick wins restants (< 30 min)

1. **Purger le cache LWS** pour que la home mise à jour (bouton catalogue + défaut clair) soit servie aux visiteurs — WP admin → LWS Optimize → « Désactiver temporairement » (off 2 min, reload, on) OU LwsPanel → « Vider le cache serveur ». *(Le catalogue et les fiches, URLs neuves, sont déjà servis frais.)*
2. **Ajouter `og:image` fiche** = photo du lot (améliore partages WhatsApp — canal de vente principal).
3. **Sitemap :** vérifier que Yoast inclut le CPT `produit` (Réglages Yoast → Types de publication → Produits → « Afficher dans les résultats »). Les 8 fiches doivent apparaître dans `sitemap_index.xml`.

---

## 6. Opportunités mots-clés (prioritaires)

| Mot-clé | Intention | Volume | Page cible | Action |
|---|---|---|---|---|
| grossiste cbd | transactionnel | élevé | home | optimiser (déjà titré) |
| fleur cbd en gros | transactionnel | élevé | **/produits/** | ✅ ciblée (nouveau title) |
| cbd gros professionnel | transactionnel | moyen | /produits/ | enrichir texte intro |
| {variété} cbd gros (gorilla glue, amnesia…) | transactionnel | moyen | fiches | ✅ ciblées (title par variété) |
| cbd indoor gros | transactionnel | moyen | filtre Indoor | créer page/ancre catégorie |
| prix cbd gros kg | transactionnel | moyen | /produits/ | table de prix visible |
| cbd moins de 0,3 thc | info/trans | moyen | fiches | déjà présent (badge) |
| acheter cbd revendeur | transactionnel | moyen | home | CTA |

**Articles à créer (10) :** « Indoor vs Greenhouse vs Outdoor CBD », « Comment choisir un grossiste CBD », « Réglementation CBD < 0,3% THC pro », « Marges revendeur CBD », « Conservation fleurs CBD stock », « Panachage : optimiser sa commande », « Analyses CBD : lire un COA », « Kief / Small Buds / Trim : usages », « Calendrier des drops », « FAQ revendeurs (SIRET, paiement, livraison) ».

---

## 7. Annexe — vérifications live (2026-07-12)

```
/index.php/produits/          200 · <title> OK · meta desc OK · 3 favicon · 8 cartes · 8 vidéos · Vue Reels
/index.php/produit/lemon-haze 200 · <title> OK · meta desc OK · 3 favicon · <video> OK
/ (home)                      200 · init défaut clair OK · bouton « Voir tout le catalogue » OK
Catégories                    Indoor 3 · Greenhouse 3 · Outdoor 2
Thème                         light = défaut ; toggle clair/sombre partagé (localStorage ww-theme)
```
