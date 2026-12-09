# PlombExpress

Site vitrine monopage en React et Vite. Les coordonnées de l’entreprise ne sont pas codées en dur : les canaux disponibles s’affichent uniquement après configuration.

## Prérequis

- Node.js 18 ou ultérieur
- npm

## Installation et développement

```bash
npm install
npm run dev
```

Le serveur Vite affiche l’adresse locale dans le terminal.

## Configuration des coordonnées

Copiez `.env.example` vers `.env.local` et renseignez uniquement les coordonnées confirmées :

```dotenv
VITE_CONTACT_EMAIL=
VITE_CONTACT_PHONE=
VITE_WHATSAPP_NUMBER=
```

- `VITE_CONTACT_EMAIL` : destinataire du message préparé par le formulaire. L’envoi final se fait dans l’application e-mail du visiteur ; le site ne transmet ni ne stocke les données.
- `VITE_CONTACT_PHONE` : numéro affiché comme lien d’appel.
- `VITE_WHATSAPP_NUMBER` : numéro international avec indicatif pays, chiffres uniquement (sans `+`, espaces ni ponctuation).

Sans adresse e-mail configurée, le formulaire affiche une erreur explicite et ne prétend pas avoir envoyé de demande. Ne placez aucune clé privée ou aucun secret dans une variable `VITE_*` : ces variables sont intégrées au code envoyé au navigateur.

## Vérification et production locale

```bash
npm run build
npm run preview
```

Le dossier généré pour la production est `dist/`.

## Déploiement Vercel

1. Dans Vercel, importez le dépôt existant `mehdifardouss/casaglass` (ne créez pas de nouveau dépôt).
2. Gardez le répertoire racine `.` et le preset Vite détecté automatiquement.
3. Configurez la commande d’installation `npm install`, la commande de build `npm run build` et le répertoire de sortie `dist`.
4. Dans **Project Settings → Environment Variables**, définissez les coordonnées d’entreprise confirmées (`VITE_CONTACT_EMAIL`, et si disponibles `VITE_CONTACT_PHONE` et `VITE_WHATSAPP_NUMBER`) pour les environnements souhaités.
5. Lancez un nouveau déploiement après la configuration des variables.
6. Associez le domaine réel de l’entreprise dans **Project Settings → Domains**, puis vérifiez les liens de contact et le formulaire sur l’URL publiée.

Aucun `vercel.json` n’est nécessaire : le site ne comporte pas de routes côté client et Vite produit un site statique.

## SEO à finaliser avant publication

Le titre et les métadonnées générales sont définis dans `index.html`. Une URL canonique, un sitemap absolu et des données structurées locales nécessitent le domaine, la zone d’intervention et les coordonnées réels de PlombExpress ; ils ne sont volontairement pas inventés.
