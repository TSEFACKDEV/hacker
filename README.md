# Engager Hacker — site vitrine

Site vitrine bilingue (français / anglais) pour un cabinet de cybersécurité et
d'intervention numérique. Construit avec **Next.js 16 (App Router)**, **React
19**, **Tailwind CSS 4** et **TypeScript**.

## Démarrage

```bash
npm install
npm run dev       # http://localhost:3000
npm run typecheck # vérification TypeScript
npm run build     # build de production
npm run start     # serveur de production après build
```

Les chemins sans préfixe de langue sont redirigés automatiquement : `/` devient
`/fr` ou `/en` selon l'en-tête `Accept-Language` du navigateur, avec le français
par défaut.

## Internationalisation

- Langues disponibles : **français** (`fr`, langue par défaut) et **anglais**
  (`en`).
- Toutes les pages existent sous `/fr/...` et `/en/...`, avec les mêmes slugs
  dans les deux langues (par exemple `/fr/services` et `/en/services`).
- La redirection des chemins non préfixés est assurée par `proxy.ts`
  (l'équivalent de `middleware.ts` dans Next.js 16).
- Chaque page est rendue statiquement pour les deux langues.

### Organisation des traductions

| Fichier | Rôle |
| --- | --- |
| `lib/i18n/config.ts` | Liste des langues, langue par défaut, helpers `localePath` et `stripLocale`. |
| `lib/i18n/fr.ts` | Dictionnaire français. Il définit le type `Dictionary`, source de vérité de la structure. |
| `lib/i18n/en.ts` | Dictionnaire anglais, typé `Dictionary` : toute clé manquante casse la compilation. |
| `lib/i18n/index.ts` | `getDictionary(locale)` : résolution du dictionnaire. |
| `lib/services.ts` | Contenu détaillé des huit prestations, traduit par langue. |
| `lib/site.ts` | Marque, destinataire interne du formulaire, navigation et liens de pied de page localisés. |

### Ajouter une troisième langue

L'architecture est prévue pour accueillir une langue supplémentaire :

1. Ajouter le code de langue dans `locales` (`lib/i18n/config.ts`) et son
   libellé dans `localeLabels`.
2. Créer `lib/i18n/<code>.ts` en exportant un objet typé `Dictionary`, puis
   l'enregistrer dans `lib/i18n/index.ts`.
3. Compléter les objets `navigation`, `footerServices` et `servicesByLocale`
   (fichiers `lib/site.ts` et `lib/services.ts`). Le typage `Record<Locale, …>`
   signale les traductions manquantes.
4. Mettre à jour le contenu bilingue de `app/global-not-found.tsx`, qui sert de
   page 404 globale.
5. Vérifier que le sélecteur de langue du header et du footer pointe vers la
   bonne langue (il conserve le chemin courant).

Le sitemap, les balises `hreflang` et les liens de pied de page s'adaptent
automatiquement à partir de `locales`.

## Structure

```
app/
  [locale]/
    layout.tsx            Layout racine localisé (html lang, police, header, footer, JSON-LD)
    page.tsx              Accueil
    services/page.tsx     Les 8 prestations
    methode/page.tsx      Déroulement, engagements, délais, cadre juridique
    a-propos/page.tsx     Mission, approche, organisation, déontologie
    faq/page.tsx          Questions fréquentes
    contact/page.tsx      Formulaire de contact et conseils de préparation
    mentions-legales/     Mentions légales
    confidentialite/      Politique de confidentialité
    not-found.tsx         Page 404 localisée
  globals.css             Thème Tailwind, logo et composants de style
  global-not-found.tsx    Page 404 globale bilingue
  sitemap.ts, robots.ts   SEO multilingue
  fonts/inter-latin.woff2 Police auto-hébergée
components/               En-tête, pied de page, logo, cartes, formulaires, icônes
lib/i18n/                 Configuration et dictionnaires fr/en
lib/site.ts               Marque, navigation, destinataire du formulaire
lib/services.ts           Contenu détaillé des prestations, par langue
lib/metadata.ts           Métadonnées par page (canonical, hreflang, Open Graph)
proxy.ts                  Redirection de langue et détection Accept-Language
public/images/            Photographies (Unsplash)
```

Le logo est entièrement réalisé en HTML et CSS (`components/Logo.tsx` et styles
`.brand` dans `app/globals.css`). Aucune image ni SVG externe n'est nécessaire,
et aucun favicon image n'est fourni : le navigateur utilise le favicon par
défaut.

## À personnaliser avant mise en ligne

Les données de la société restent à compléter dans les pages légales. Une
recherche des marqueurs `Engager Hacker`, `engager-hacker.fr` et `SAS` permet de
retrouver les éléments concernés.

### Identité

- **Nom commercial et nom légal** : `lib/site.ts` (`site.name`,
  `site.legalName`).
- **Adresse du site** : `site.url` — actuellement
  `https://www.engager-hacker.fr`.
- **Destinataire interne du formulaire** : `site.contactRecipient`
  (actuellement `tsefackcalvinklein@gmail.com`). Cette adresse sert uniquement
  au service d'envoi et n'est pas affichée dans l'interface.
- **Slogan et description** : `dict.meta` dans les deux dictionnaires.

### Informations légales (obligatoires)

Dans les dictionnaires `lib/i18n/fr.ts` et `lib/i18n/en.ts` :

- `legalPage` : forme juridique, capital social, RCS, SIRET, numéro de TVA
  intracommunautaire, directeur de la publication, hébergeur et médiateur de la
  consommation. Les coordonnées publiques ont été volontairement retirées : le
  formulaire de contact est le canal indiqué.
- `privacyPage` : responsable de traitement, sous-traitant d'envoi (FormSubmit),
  durées de conservation réellement appliquées et hébergement effectif.

Les mentions légales doivent néanmoins comporter les informations exigées par la
loi (identité de l'éditeur, hébergeur, etc.) avant une mise en ligne réelle. En
cas de doute, faites valider les textes par un conseil compétent.

### Contenus commerciaux

- **Délais** : `dict.methodPage.delays` et `lib/services.ts`. Aucun tarif,
  aucune coordonnée et aucun horaire d'ouverture ne figure sur le site.
- **Témoignages** : `dict.home.testimonials`. Ils sont anonymisés ; remplacez-les
  par des retours réels avec l'accord écrit des clients.
- **Certifications, assurances, agréments** : à ajouter uniquement si les
  justificatifs existent.
- **Partenaires** : la mention d'un réseau d'avocats et d'experts-comptables
  doit correspondre à des relations réelles.

### Formulaire de contact

Le formulaire envoie les demandes sans backend via **FormSubmit**
(`https://formsubmit.co/ajax/<destinataire>`). Le destinataire est défini dans
`lib/site.ts` (`site.contactRecipient`). À la première soumission, FormSubmit
envoie un e-mail d'activation à cette adresse : il faut cliquer sur le lien
« Activate Form » pour que les messages suivants soient délivrés. Le composant
`components/ContactForm.tsx` gère l'état d'envoi, le succès, l'erreur et un
piège anti-robot.

## Choix techniques

- **Police Inter auto-hébergée** via `next/font/local` : aucun appel à un
  service tiers, donc aucune transmission d'adresse IP à un fournisseur de
  polices.
- **Images locales** dans `public/images/` et servies par `next/image`.
- **Aucun cookie** ni outil de mesure d'audience. Le seul appel tiers est celui
  du formulaire vers FormSubmit, au moment de l'envoi.
- **Logo sans image** : tuile et wordmark dessinés en CSS, pour rester net à
  toutes les tailles et éviter les requêtes supplémentaires.
- **Accessibilité** : lien d'évitement, navigation au clavier, libellés de
  formulaire bilingues, contrastes vérifiés, structure de titres cohérente.
- **SEO multilingue** : balises `canonical` et `hreflang` par page, Open Graph
  localisé, `sitemap.xml` avec les deux langues, `robots.txt`, données
  structurées `ProfessionalService`.
- **Pages légales** : `noindex` et exclusion dans `robots.txt`.

## Avertissement juridique

Le contenu proposé présente des prestations de cybersécurité dans un cadre
strictement légal : intervention sur des comptes et appareils dont le client
est titulaire, ou pour lesquels il détient une autorisation écrite. Les textes
ne promettent aucune récupération garantie de fonds ou d'accès et ne
constituent ni une consultation juridique ni une expertise judiciaire.

Avant publication, faites relire les mentions légales, la politique de
confidentialité et les conditions de vente par un conseil compétent. Vérifiez
également les obligations propres à votre statut (assurance RC
professionnelle, médiation de la consommation, TVA, etc.).

## Crédits

Photographies : [Unsplash](https://unsplash.com), utilisées conformément à la
licence Unsplash. Elles ne représentent pas nécessairement les locaux, les
équipes ou les clients de la société. Les illustrations des pages Services et
Contact sont des SVG originaux (`components/Illustration.tsx`).
