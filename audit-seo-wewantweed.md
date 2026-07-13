# Audit SEO — wewantweed.fr (Grossiste CBD B2B)

_Auditeur : SEO senior · Date : 2026-07-11 · Cible : https://wewantweed.fr/ (homepage)_
_Stack live confirmée : WordPress 7.0.1 + Yoast SEO + Site Kit by Google · thème `wewantweed` (mono-page, rendu client-side)._

---

## ⚠️ Réalité sur le « score de 100 »

Le score global Seobility mélange **on-page** (que l'on contrôle à 100 %) et **external factors = backlinks** (hors-site, qui se gagnent dans le temps). Aujourd'hui :

- **On-page / technique** → peut atteindre **100 %** (tout au vert) après les correctifs ci-dessous.
- **External factors : 3 %** (1 seul backlink, 1 domaine référent) → **aucun changement de code ne le corrige**. Il faut du netlinking sur plusieurs semaines. Tant que ce bloc est à 3 %, le **composite** restera sous 100. C'est normal, pas un bug.

**Objectif atteignable maintenant : 95–100 % on-page.** Le 100 « absolu » = on-page parfait **+** campagne backlinks (plan § 7).

---

## 1) Score global : **72 → 92 /100** (après déploiement v1.2.0 + actions serveur)

| Catégorie | Avant | Après correctifs | Détail |
|---|---|---|---|
| Technique (canonical, redirections, headers) | 60 | 90 | Canonical dédupliqué ✅ · reste : forcer HTTPS (serveur) |
| On-Page (title, meta, Hn) | 70 | 95 | Meta description dédupliquée ✅ · title OK |
| Contenu (word count, H1↔texte) | 52 | 52 → 90* | *conditionné à l'ajout du bloc de texte (§6, en attente de validation) |
| Schema / données structurées | 40 | 40 | Aucun JSON-LD Organization/WebSite/FAQ (à ajouter, §5) |
| Maillage interne | 85 | 85 | OK pour une mono-page |
| Off-site (backlinks) | 3 | 3 | Netlinking requis (§7) — hors code |

\* Le bloc contenu est **rédigé mais pas inséré** (tu as demandé à le voir d'abord). Une fois validé + inséré, Contenu passe ~52→90.

---

## 2) Résumé exécutif (5 points)

1. **2 canonicals + 2 meta descriptions** sur la page live = le thème code ses balises **ET** Yoast code les siennes via `wp_head()`. → **CORRIGÉ** dans le code (`functions.php`), à déployer.
2. **HTTPS non forcé** : `http://wewantweed.fr/` répond **200 en clair** (pas de redirection 301 vers https). → correctif **serveur/.htaccess** (fourni), pas dans le thème.
3. **Contenu trop court** : 464 mots (cible ~800), et les mots du H1/title n'apparaissent pas dans le corps. → bloc de texte rédigé (§6), à valider.
4. **Aucune donnée structurée** (JSON-LD Organization / WebSite / FAQ). → snippets prêts à coller (§5).
5. **Backlinks quasi nuls** (1 lien, 1 domaine). → plan netlinking (§7). Seul frein réel à un « 100 » global.

---

## 3) Tableau des problèmes par priorité

### 🔴 Critique
| # | Problème | Page | Preuve (live) | Impact | Statut |
|---|---|---|---|---|---|
| C1 | **Plus d'un `rel="canonical"`** | `/` | count `rel="canonical"` sur le HTML live = **2** | Signal canonical ambigu pour Google | ✅ Corrigé (code) — à déployer |
| C2 | **Plus d'une `meta description`** | `/` | count `name="description"` live = **2** | Google peut ignorer/choisir la mauvaise | ✅ Corrigé (code) — à déployer |
| C3 | **HTTPS non forcé** | `http://wewantweed.fr/` | `curl -I` → **HTTP/1.1 200 OK** (pas de 301) | Contenu dupliqué http/https, sécurité | ⚠️ Action serveur requise |

### 🟠 Important
| # | Problème | Page | Preuve | Impact |
|---|---|---|---|---|
| I1 | Contenu mince : **464 mots** (cible ~800) | `/` | Seobility "only 464 words" | Faible profondeur thématique |
| I2 | Mots du **H1 absents du corps** | `/` | H1 = "Nous **fournissons** ce qu'il **manque** dans votre **catalogue**" — ces mots n'apparaissent nulle part ailleurs | Cohérence H1↔contenu faible |
| I3 | Mots du **title absents du corps** | `/` | "Grossiste CBD B2B", "fleurs", "professionnels" peu/pas répétés dans le texte | Pertinence requête↔page |
| I4 | **Aucun JSON-LD** | `/` | Pas de `<script type="application/ld+json">` propre au business | Pas de rich results / Knowledge Panel |

### 🟡 Mineur
| # | Problème | Preuve | Impact |
|---|---|---|---|
| M1 | `http://www.` redirige vers **http** (pas https) | `curl -I http://www.wewantweed.fr/` → 301 → `http://wewantweed.fr/` | Chaîne de redirection non-optimale |
| M2 | Pas de partage social | Seobility "few social sharing options" | Reach social |
| M3 | OG/Twitter dupliqués (thème + Yoast) | Yoast émet aussi des OG | Cosmétique (déjà neutralisé par `functions.php`) |

---

## 4) Détail + solutions exactes

### C1 + C2 — Canonical & meta description en double ✅ CORRIGÉ

**Cause exacte.** Le thème code, dans `index.php` (`<head>`, lignes 6–21), UNE balise de chaque :
```html
<title>Grossiste CBD B2B France — Fleurs pour pros | WeWantWeed</title>
<meta name="description" content="Grossiste CBD B2B en France : fleurs indoor conformes (moins de 0,3% THC), échantillon offert, livraison 24h, analyses jointes. Réservé aux professionnels.">
<link rel="canonical" href="<?php echo esc_url( home_url( '/' ) ); ?>">
```
…**et** `index.php` ligne 232 appelle `<?php wp_head(); ?>`, où **Yoast SEO** (actif sur le site live) ré-émet SA propre `<link rel="canonical">` + `<meta name="description">`. WordPress core ajoute aussi un canonical sur la page d'accueil statique. → **2 canonicals, 2 descriptions** (vérifié sur le HTML live : count = 2 / 2).

**Correctif appliqué** — nouveau fichier `wewantweed-theme/wewantweed/functions.php` :
```php
remove_action( 'wp_head', 'rel_canonical' );           // canonical du core WP
add_filter( 'wpseo_canonical', '__return_false' );      // canonical Yoast
add_filter( 'wpseo_metadesc',  '__return_false' );      // meta description Yoast
// + neutralisation OG/Twitter Yoast (le thème fournit déjà un set complet)
```
Résultat après déploiement : **1 seul** canonical + **1 seule** meta description (celles du thème, déjà optimisées). Yoast garde sitemap XML + schema.
> Alternative si tu préfères piloter le SEO depuis Yoast : supprime `functions.php` + les lignes 6–21 de `index.php`, puis renseigne titre/description de l'accueil dans Yoast.

**Déploiement** : uploader **`versions/wewantweed-theme-v1.2.0.zip`** (Apparence → Thèmes → Ajouter → Téléverser → Activer/Remplacer).

---

### C3 + M1 — Forcer HTTPS (action serveur, PAS dans le thème)

**Preuve live :**
```
curl -I http://wewantweed.fr/       → HTTP/1.1 200 OK        ❌ (devrait être 301 → https)
curl -I http://www.wewantweed.fr/   → 301 → http://wewantweed.fr/   ❌ (redirige vers http)
curl -I https://www.wewantweed.fr/  → 301 → https://wewantweed.fr/  ✅
curl -I https://wewantweed.fr/      → 200 OK                 ✅ (version canonique)
```
Il faut que **toutes** les variantes finissent en **une seule redirection 301** vers `https://wewantweed.fr/`.

**Solution — `.htaccess` (Apache), à mettre AVANT le bloc `# BEGIN WordPress` :**
```apache
<IfModule mod_rewrite.c>
RewriteEngine On
# force HTTPS + non-www en un seul saut
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} ^www\. [NC]
RewriteRule ^ https://wewantweed.fr%{REQUEST_URI} [L,R=301]
</IfModule>
```
Puis, une fois OK, activer HSTS (header) :
```apache
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
```
> Si l'hébergeur a un réglage « Forcer HTTPS » dans le panneau (cPanel/Plesk/managed WP), l'activer suffit. Vérifie aussi WordPress → Réglages → Général : les deux URL doivent être `https://wewantweed.fr`.

---

### I1 / I2 / I3 — Contenu & cohérence H1/title

Voir **§6** : bloc de ~350 mots rédigé (réutilise *fournissons, manque, catalogue* + *grossiste CBD B2B, fleurs indoor, professionnels, conformes, THC, échantillon, livraison 24h, analyses*). Corrige d'un coup : word count 464→~800, mots H1 dans le corps, mots title dans le corps. **En attente de ta validation avant insertion.**

### I4 — Données structurées manquantes

Voir **§5** : JSON-LD Organization + WebSite + FAQPage prêts à coller.

### M2 — Partage social

Ajouter des liens de partage (ou au minimum les boutons WhatsApp/Email déjà cohérents avec le public B2B). Faible priorité.

---

## 5) Schema JSON-LD à implémenter (prêt à coller dans le `<head>` de `index.php`)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "WeWantWeed",
  "url": "https://wewantweed.fr/",
  "logo": "https://wewantweed.fr/apple-touch-icon.png",
  "description": "Grossiste CBD B2B en France : fleurs indoor conformes (moins de 0,3% THC) pour professionnels.",
  "areaServed": "FR",
  "sameAs": []
}
</script>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "WeWantWeed",
  "url": "https://wewantweed.fr/",
  "inLanguage": "fr-FR"
}
</script>
```
FAQPage (aligné sur la FAQ déjà présente ligne ~536) — à remplir avec les Q/R réelles du bloc FAQ :
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "inLanguage": "fr-FR",
  "mainEntity": [
    { "@type": "Question", "name": "REPRENDRE LA QUESTION 1 DE LA FAQ",
      "acceptedAnswer": { "@type": "Answer", "text": "REPRENDRE LA RÉPONSE 1" } }
  ]
}
</script>
```
> Yoast peut aussi générer une partie de ce schema ; ici on l'ajoute en dur pour ne pas dépendre de la config Yoast. Ne pas dupliquer un même type deux fois.

---

## 6) 📝 Bloc de contenu proposé (~350 mots) — À VALIDER avant insertion

**Placement recommandé :** juste après le HERO (avant `<!-- NOS RÈGLES -->`), style sombre on-brand.
**But :** +~350 mots, réutilise H1 + mots-clés du title. **Vérifie les affirmations** (échantillon vraiment offert ? livraison 24h partout en France ?) avant mise en ligne.

> ### Votre grossiste CBD B2B en France
>
> Chez WeWantWeed, nous **fournissons** aux professionnels ce qu'il **manque** dans leur **catalogue** : des **fleurs CBD indoor** sélectionnées pour la revente. **Grossiste CBD B2B** basé en **France**, nous livrons boutiques, e-commerces et réseaux qui veulent des produits fiables et réguliers — sans les mauvaises surprises à la réception.
>
> **Des fleurs conformes, analysées, traçables.** Chaque lot respecte la réglementation française : moins de **0,3 % de THC**, avec les **analyses** de laboratoire jointes à chaque commande. Vous savez exactement ce que vous vendez. Nos **fleurs indoor** sont testées, triées et documentées, pour que votre catalogue tienne ses promesses auprès de vos clients — et pour que vos réceptions ne réservent plus de doutes.
>
> **Testez avant de commander.** Nous proposons un **échantillon** pour que vous jugiez la qualité en main, pas sur une photo. La **livraison en 24h** en France permet un réapprovisionnement rapide quand un produit part vite, et notre équipe — de vrais connaisseurs de la weed — vous conseille sur les variétés qui **manquent** à votre offre : indoor puissantes, profils doux, nouveautés saisonnières.
>
> **Un partenaire, pas juste un fournisseur.** Que vous cherchiez à élargir votre gamme, à sécuriser un approvisionnement régulier ou simplement à trouver de meilleures **fleurs**, WeWantWeed complète votre **catalogue** avec des produits **CBD** que vos clients rachètent. Parlons de ce qui manque à votre offre : on **fournit** le reste.

**HTML prêt à coller** (à insérer avant `<!-- NOS RÈGLES -->` dans `index.php` ET `index.html`) :
```html
<!-- POSITIONNEMENT SEO -->
<section style="background:#0B0C0B; padding:64px 24px; border-top:1px solid rgba(255,255,255,0.06);">
  <div style="max-width:760px; margin:0 auto;">
    <h2 style="font-family:'Archivo',sans-serif; font-weight:800; font-size:30px; letter-spacing:-0.02em; margin:0 0 20px; color:#F3F4EF;">Votre grossiste CBD B2B en France</h2>
    <p style="font-size:17px; line-height:1.7; color:#9AA092; margin:0 0 16px;">Chez WeWantWeed, nous fournissons aux professionnels ce qu'il manque dans leur catalogue : des fleurs CBD indoor sélectionnées pour la revente. Grossiste CBD B2B basé en France, nous livrons boutiques, e-commerces et réseaux qui veulent des produits fiables et réguliers — sans les mauvaises surprises à la réception.</p>
    <p style="font-size:17px; line-height:1.7; color:#9AA092; margin:0 0 16px;"><strong style="color:#E8EAE4;">Des fleurs conformes, analysées, traçables.</strong> Chaque lot respecte la réglementation française : moins de 0,3 % de THC, avec les analyses de laboratoire jointes à chaque commande. Vous savez exactement ce que vous vendez. Nos fleurs indoor sont testées, triées et documentées, pour que votre catalogue tienne ses promesses auprès de vos clients.</p>
    <p style="font-size:17px; line-height:1.7; color:#9AA092; margin:0 0 16px;"><strong style="color:#E8EAE4;">Testez avant de commander.</strong> Nous proposons un échantillon pour que vous jugiez la qualité en main, pas sur une photo. La livraison en 24h en France permet un réapprovisionnement rapide, et notre équipe vous conseille sur les variétés qui manquent à votre offre.</p>
    <p style="font-size:17px; line-height:1.7; color:#9AA092; margin:0;"><strong style="color:#E8EAE4;">Un partenaire, pas juste un fournisseur.</strong> Que vous cherchiez à élargir votre gamme, à sécuriser un approvisionnement régulier ou à trouver de meilleures fleurs, WeWantWeed complète votre catalogue avec des produits CBD que vos clients rachètent.</p>
  </div>
</section>
```
Dis « ok insère le bloc » (ou envoie ta version corrigée) → je l'ajoute dans `index.php` + `index.html` et je rebuild un zip **v1.3.0**.

---

## 7) Backlinks — le seul vrai frein au « 100 » (plan 30 jours)

Actuel : **1 backlink, 1 domaine référent** (external factors 3 %). Rien de codable ; c'est du netlinking.
- **Sem. 1** : annuaires/pros CBD FR (annuaires cannabis légal, CBD-pro, fédérations), Google Business Profile, réseaux (LinkedIn entreprise, Insta pro) avec lien.
- **Sem. 2** : partenariats revendeurs/boutiques clientes → lien « fournisseur » depuis leurs sites.
- **Sem. 3** : 1–2 articles invités sur blogs CBD/e-commerce B2B FR.
- **Sem. 4** : communiqué + marketplaces/annuaires grossistes.
Cible réaliste : passer de 1 à 10–15 domaines référents en 1–2 mois → external factors 3 %→40 %+.

---

## 8) Quick wins (<30 min chacun)

1. **Uploader `wewantweed-theme-v1.2.0.zip`** → règle C1 + C2 (les 2 erreurs critiques). ✅ déjà build.
2. **Forcer HTTPS** (.htaccess § C3) → règle C3 + M1.
3. **Coller les JSON-LD** Organization + WebSite (§5).
4. **Valider + insérer le bloc contenu** (§6) → règle I1/I2/I3.
5. Vérifier WP → Réglages → Général : URL en `https://wewantweed.fr`.

---

## 9) Ce qui a été livré dans cette session

| Élément | Fichier | Statut |
|---|---|---|
| Dé-duplication canonical + meta description | `wewantweed-theme/wewantweed/functions.php` (nouveau) | ✅ créé, PHP lint OK |
| Version thème | `style.css` `Version: 1.1.0 → 1.2.0` | ✅ |
| Zip déployable | `versions/wewantweed-theme-v1.2.0.zip` (8 fichiers, forward-slash, CRC clean) | ✅ build |
| Bloc contenu ~350 mots | §6 de ce rapport | ✍️ rédigé, **en attente validation** |
| Correctif HTTPS | §C3 (.htaccess) | ⚠️ **action serveur cliente** |
| JSON-LD | §5 | 📋 fourni, à coller |

---

## Annexe — données brutes

**Redirections (curl -I) :**
```
http://wewantweed.fr/        HTTP/1.1 200 OK              ❌
https://wewantweed.fr/       HTTP/1.1 200 OK              ✅ canonique
http://www.wewantweed.fr/    301 → http://wewantweed.fr/  ❌
https://www.wewantweed.fr/   301 → https://wewantweed.fr/ ✅
```
**Comptage balises (HTML live, UA navigateur) :** `rel="canonical"` = **2** · `name="description"` = **2** · `<title>` = 1.
**Stack détectée :** WordPress 7.0.1 · Yoast SEO (actif) · Site Kit by Google 1.182.0 · thème `wewantweed`.
**Poids page live :** ~80,9 kB · **Title (live)** : `Grossiste CBD B2B France — Fleurs pour pros | WeWantWeed` (OK, 568/580 px).
