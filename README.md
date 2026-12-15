# OUTERBULL

Boutique de matériel de fléchettes pour jouer à la maison : cibles, anneau de protection EVA, trépied, fléchettes, tapis, éclairage et packs.

- `index.html` : structure et styles de la page.
- `data.js` : catalogue (prix, catégories, délais, options) et tous les textes en 6 langues (FR, EN, DE, ES, IT, NL). Pour changer un prix ou un texte, c'est ici. `hidden:true` garde un produit prêt mais invisible.
- `app.js` : intro « fléchette dans le bull », scène 3D qui monte le coin fléchettes au scroll, rendus 3D des produits, fiches produit, panier (livraison offerte dès 50 €, 4,99 € en dessous).

Three.js, GSAP et Lenis sont chargés depuis jsDelivr. Pour le voir en local : `npx serve .` puis ouvrir l'adresse indiquée.
Le paiement n'est pas branché : il est prévu de passer sur Shopify.

## Photos
Les photos produits sont dans `img/` (WebP 1000 × 1000, nettoyées et recadrées).
Dans `data.js`, `ph` liste les photos d'un produit et `oph` donne la photo selon l'option choisie (`{o}` = id de l'option).
Les produits sans photo gardent leur rendu 3D.
