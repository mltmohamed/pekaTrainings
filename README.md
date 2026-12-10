# PEKA TRAINING CENTER — site vitrine

Site officiel de PEKA TRAINING CENTER, centre de formation en santé à Bamako (Mali) :
premiers secours, réanimation et prise en charge préhospitalière.

**Se former • Sauver • Servir**

## Stack

- React 19 + TypeScript, React Router 8 (mode *framework*) avec **pré-rendu statique** :
  chaque page est générée en HTML complet au build, ce qui est idéal pour Google et pour un hébergement simple.
- Vite 8, Tailwind CSS 4, variantes de boutons à la façon shadcn/ui, icônes Lucide.
- Polices auto-hébergées (Plus Jakarta Sans, Inter, Instrument Serif), sans appel à Google Fonts.
- Aucun backend : le formulaire rédige la demande et l'ouvre dans WhatsApp ou dans la messagerie du visiteur.

## Démarrage

```bash
npm install
cp .env.example .env      # puis renseigner VITE_SITE_URL
npm run dev               # http://localhost:5173
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production + pré-rendu → `build/client/` |
| `npm run preview` | Sert `build/client/` comme Nginx (pages, 404) sur http://localhost:4173 |
| `npm run typecheck` | Vérification TypeScript |
| `npm run images` | Régénère les images optimisées depuis `ressources/` |

## Variables d'environnement (`.env`)

| Variable | Obligatoire | Rôle |
|---|---|---|
| `VITE_SITE_URL` | **Oui, avant la mise en ligne** | URL publique sans `/` final (ex. `https://www.pekatraining.ml`). Utilisée par les balises canonical, `sitemap.xml`, `robots.txt`, Open Graph et les données structurées. |
| `VITE_GOOGLE_SITE_VERIFICATION` | Non | Code de vérification Google Search Console (méthode « balise HTML »). |
| `VITE_GA4_ID` | Non | Identifiant Google Analytics 4. Le suivi ne se charge **qu'après consentement** (bandeau affiché seulement si l'identifiant est renseigné). |

Ces valeurs sont intégrées **au moment du build** : après modification, relancer `npm run build`.

## Organisation du code

```
src/
  data/        Contenu centralisé : coordonnées (site.ts), formations, photos, navigation, engagements
  pages/       Une route = une page (meta SEO + composition des sections)
  sections/    Blocs de page : home/, trainings/, contact/
  components/  Composants réutilisables : layout/, brand/, gallery/, media/, common/, ui/, icons/, consent/
  layouts/     Gabarit commun (en-tête, pied de page, WhatsApp flottant)
  hooks/       Hooks (apparition au défilement, verrouillage du défilement, etc.)
  lib/         Utilitaires (liens WhatsApp/tel/mailto, formulaire, analytics, env)
  seo/         Balises meta, Schema.org, sitemap.xml, robots.txt
  styles/      Thème Tailwind (couleurs du logo, typographie, animations)
scripts/       Optimisation des images, prévisualisation statique
deploy/        Configuration Nginx pour le VPS
ressources/    Photos originales (non publiées telles quelles)
```

### Modifier le contenu

- **Coordonnées, téléphones, e-mail, lien du groupe WhatsApp** : `src/data/site.ts`.
  Pour activer le bouton WhatsApp d'un numéro, passer `whatsapp: true`.
- **Réseaux sociaux** (Facebook, Instagram) : tableau `socials` dans `src/data/site.ts`.
  `isProfile: true` ajoute le lien aux données structurées `sameAs` (à réserver aux URL de profil/page,
  pas aux liens de publication).
- **Ajouter une formation** : ajouter une entrée dans `src/data/trainings.ts`. La carte, la page
  `/formations/<slug>`, le menu du pied de page, le formulaire et le sitemap se mettent à jour seuls.
- **Ajouter une photo** : déposer l'original dans `ressources/`, l'ajouter à `PHOTOS` dans
  `scripts/optimize-images.mjs`, lancer `npm run images`, puis la déclarer dans `src/data/photos.ts`
  (texte alternatif + légende) et l'ajouter à `galleryPhotos`.

Les données sont séparées des composants : un futur espace d'administration (formations, actualités, photos)
pourra remplacer les fichiers de `src/data/` par une API ou un CMS sans toucher à l'interface.

### Ce qui n'est volontairement pas publié

Durées, tarifs, prérequis, dates de sessions, certifications délivrées, avis et statistiques : ces informations
n'ont pas été fournies par le centre. Le site invite à les demander. Pour les ajouter, compléter `trainings.ts`.

## Version de test sur le VPS (proxy Caddy commun)

Le VPS héberge plusieurs applications derrière un proxy Caddy (`/opt/proxy`, réseau Docker `web`).
Le site y tourne dans un conteneur `nginx:alpine` (`/opt/peka-web`), sans port publié :

```bash
bash deploy/vps/deploy.sh                      # build + envoi + bascule + rechargement de Caddy
# en ligne sur https://peka.baarasoftbymoh.com (noindex : non référencé par Google)
```

Le script garde la version précédente (`/opt/peka-web/dist.precedent`) et valide la configuration Caddy
avant de la recharger (restauration automatique en cas d'erreur). Pour revenir en arrière :
`ssh mohvps "cd /opt/peka-web && mv dist dist.casse && mv dist.precedent dist && docker compose restart"`.

Lors du passage au domaine définitif : modifier le domaine dans `deploy/vps/peka-web.caddy`, retirer la ligne
`X-Robots-Tag "noindex"`, puis `bash deploy/vps/deploy.sh mohvps https://www.domaine-definitif.com`.

## Déploiement sur un VPS dédié (Nginx)

1. **Build** (en local ou sur le serveur, avec Node ≥ 20) :

   ```bash
   npm ci
   VITE_SITE_URL=https://www.votre-domaine.com npm run build
   ```

2. **Envoyer les fichiers** de `build/client/` sur le serveur :

   ```bash
   rsync -avz --delete build/client/ utilisateur@IP_DU_VPS:/var/www/peka-training-center/
   ```

3. **Configurer Nginx** (une seule fois) :

   ```bash
   sudo cp deploy/security-headers.conf /etc/nginx/snippets/peka-security-headers.conf
   sudo cp deploy/nginx.conf /etc/nginx/sites-available/peka-training-center
   # remplacer « votre-domaine.com » dans le fichier, puis :
   sudo ln -s /etc/nginx/sites-available/peka-training-center /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```

4. **HTTPS** avec Let's Encrypt (pointer d'abord les enregistrements DNS A du domaine et de `www` vers l'IP du VPS) :

   ```bash
   sudo certbot --nginx -d votre-domaine.com -d www.votre-domaine.com --redirect
   ```

5. **Google Search Console** : ajouter la propriété, renseigner `VITE_GOOGLE_SITE_VERIFICATION`,
   rebuild/redéployer, valider, puis soumettre `https://www.votre-domaine.com/sitemap.xml`.
   Penser aussi à créer une fiche **Google Business Profile** pour le référencement local à Bamako.

Les mises à jour suivantes se limitent aux étapes 1 et 2.

> Hébergement mutualisé (Apache) : le contenu de `build/client/` fonctionne tel quel ; ajouter
> `ErrorDocument 404 /404/index.html` dans un `.htaccess`.
