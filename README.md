# VDP CT — site du club

Site statique du **VDP Club de jeux électroniques et technologies (VDP CT)**.
Trois pages : accueil du club, présentation de la Liga CODM, formulaire d'inscription.

Aucun serveur, aucune base de données, aucune dépendance à installer. Le site
s'héberge gratuitement sur GitHub Pages.

---

## Contenu du dépôt

```
index.html              Accueil du club
liga.html               Format, barème et calendrier de la Liga CODM
inscription.html        Formulaire d'inscription des équipes
reglement-liga-codm.pdf Règlement officiel, 15 pages
404.html                Page affichée pour une adresse inconnue
.nojekyll               Empêche GitHub de retraiter les fichiers
assets/css/style.css    Toute la mise en forme
assets/js/inscription.js Bouton WhatsApp pré-rempli
assets/img/             Images du site et logo
```

---

## À remplacer avant la mise en ligne

Quatre valeurs sont des marqueurs à remplacer. Cherchez-les dans les fichiers.

| Marqueur | Fichier | À remplacer par |
| --- | --- | --- |
| `REMPLACEZ_PAR_VOTRE_ID` | `inscription.html` | L'identifiant du formulaire Formspree (étape 4) |
| `22600000000` | `assets/js/inscription.js` | Le numéro WhatsApp du club, format international sans `+` ni espaces |
| `VOTRE-EMAIL@exemple.com` | les trois pages HTML | L'adresse email du club |
| `VOTRE-COMPTE` dans `og:image` | les trois pages HTML | Votre identifiant GitHub, pour l'aperçu WhatsApp et Facebook |

Pour le numéro WhatsApp, un numéro burkinabè `70 00 00 00` s'écrit `22670000000`.

### Le règlement

`reglement-liga-codm.pdf` est déjà dans le dépôt, à la racine. Il est relié
depuis la navigation des trois pages, le bouton de la page Liga, la case
d'engagement du formulaire et les pieds de page. Pour publier une nouvelle
version du règlement, remplacez simplement ce fichier en gardant le même nom :
tous les liens continuent de fonctionner.

---

## Étape 1 — Créer le dépôt GitHub

1. Connectez-vous sur [github.com](https://github.com) et cliquez sur **New repository**.
2. Nommez-le `vdpct-site` (ou `pubfct.github.io` si vous voulez l'adresse courte,
   voir l'étape 3).
3. Choisissez **Public**. GitHub Pages est gratuit uniquement sur un dépôt public.
4. Ne cochez rien d'autre, puis **Create repository**.

---

## Étape 2 — Déposer les fichiers

### Méthode simple, sans ligne de commande

1. Sur la page du dépôt, cliquez sur **uploading an existing file**.
2. Glissez tout le contenu de ce dossier, en gardant le dossier `assets` tel quel.
3. En bas, écrivez un message comme `Mise en ligne du site` puis **Commit changes**.

Attention : déposez le **contenu** du dossier, pas le dossier lui-même.
`index.html` doit se trouver à la racine du dépôt.

### Méthode en ligne de commande

```bash
cd vdpct-site
git init
git add .
git commit -m "Mise en ligne du site"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/vdpct-site.git
git push -u origin main
```

---

## Étape 3 — Activer GitHub Pages

1. Dans le dépôt, ouvrez l'onglet **Settings**.
2. Dans la barre latérale gauche, section *Code and automation*, cliquez sur **Pages**.
3. Sous **Build and deployment**, pour **Source**, choisissez **Deploy from a branch**.
4. Sous **Branch**, choisissez `main` et le dossier `/ (root)`, puis **Save**.
5. Patientez de 30 secondes à 2 minutes, puis rechargez la page. Un bandeau vert
   affiche l'adresse du site.

L'adresse sera `https://VOTRE-COMPTE.github.io/vdpct-site/`.
Si vous avez nommé le dépôt `VOTRE-COMPTE.github.io`, l'adresse est simplement
`https://VOTRE-COMPTE.github.io/`.

Le fichier `.nojekyll` est déjà présent : il évite que GitHub ignore certains
fichiers, notamment ceux dont le nom commence par un tiret bas.

---

## Étape 4 — Brancher le formulaire sur Formspree

Le formulaire a besoin d'un service externe pour envoyer les réponses, puisque
GitHub Pages ne fait tourner aucun code côté serveur.

1. Créez un compte gratuit sur [formspree.io](https://formspree.io).
2. Créez un nouveau formulaire, nommez-le `Inscriptions Liga CODM`.
3. Indiquez l'adresse email qui recevra les inscriptions.
4. Formspree affiche une adresse du type `https://formspree.io/f/abcdwxyz`.
   Copiez la partie finale, `abcdwxyz` : c'est votre identifiant.
5. Dans `inscription.html`, remplacez `REMPLACEZ_PAR_VOTRE_ID` par cet identifiant.
6. Envoyez le fichier modifié sur GitHub. Le site se met à jour tout seul.
7. Faites un envoi de test : Formspree demande de confirmer l'adresse email au
   premier envoi. Tant que ce n'est pas fait, les inscriptions n'arrivent pas.

**Limite à connaître.** Le palier gratuit de Formspree accepte 50 envois par mois
et conserve 30 jours d'historique. Pour 8 à 16 équipes, c'est suffisant. Si vous
attendez beaucoup plus de dossiers, Web3Forms propose 250 envois par mois sur son
palier gratuit et s'installe de la même manière.

**Exporter les inscriptions.** Dans le tableau de bord Formspree, chaque
formulaire a une boîte de réception avec un export CSV, que vous ouvrez dans
Excel ou Google Sheets pour constituer votre tableau d'effectifs.

---

## Étape 5 — Configurer le bouton WhatsApp

1. Ouvrez `assets/js/inscription.js`.
2. Remplacez `22600000000` par le numéro du club, sans `+` ni espaces.
3. Envoyez le fichier sur GitHub.

Le bouton reprend les champs déjà remplis et ouvre WhatsApp avec le message tout
écrit. C'est la solution de secours pour les capitaines qui n'aboutissent pas
avec le formulaire.

---

## Étape 6 — Nom de domaine personnalisé, facultatif

Si vous achetez un domaine, par exemple `pubfct.bf` :

1. Chez votre fournisseur de domaine, créez quatre enregistrements `A` pointant
   vers `185.199.108.153`, `185.199.109.153`, `185.199.110.153` et
   `185.199.111.153`.
2. Pour un sous-domaine comme `www`, créez plutôt un enregistrement `CNAME`
   pointant vers `VOTRE-COMPTE.github.io`.
3. Dans **Settings → Pages → Custom domain**, saisissez votre domaine et
   enregistrez. GitHub crée un fichier `CNAME` dans le dépôt.
4. Une fois le domaine vérifié, cochez **Enforce HTTPS**.

La propagation DNS peut prendre jusqu'à 24 heures.

---

## Mettre le site à jour ensuite

Chaque modification envoyée sur la branche `main` est publiée automatiquement,
en général en moins d'une minute.

- Changer un texte : ouvrez le fichier sur GitHub, cliquez sur le crayon,
  modifiez, puis **Commit changes**.
- Ajouter une page : créez un fichier `.html` sur le même modèle que `liga.html`
  et ajoutez son lien dans la barre de navigation des trois pages.
- Clôturer les inscriptions : dans `inscription.html`, remplacez le formulaire
  par un message d'annonce, et retirez les boutons d'inscription de `index.html`.

Si une modification n'apparaît pas, videz le cache du navigateur ou ouvrez le
site en navigation privée : GitHub Pages met les fichiers en cache quelques
minutes.

---

## Vérifications avant d'annoncer le site

- [ ] Les quatre marqueurs du tableau ci-dessus sont remplacés.
- [ ] Un envoi de test est bien arrivé dans la boîte email de Formspree.
- [ ] L'adresse email de Formspree est confirmée.
- [ ] Le bouton WhatsApp ouvre bien une conversation avec le bon numéro.
- [ ] Les trois pages s'affichent correctement sur téléphone.
- [ ] Le lien « Règlement » ouvre bien le PDF dans un nouvel onglet.
- [ ] Un lien du site collé dans WhatsApp affiche bien l'aperçu avec le visuel.

---

## Les images

| Fichier | Où il sert |
| --- | --- |
| `hero-accueil.jpg` | Fond du bandeau d'accueil |
| `hero-liga.jpg` | Fond du bandeau de la page Liga |
| `bande-gameon.jpg` | Fond du bandeau d'inscription et de l'encart d'appel |
| `setup-gaming.jpg` | Illustration de la section des pôles |
| `og-image.jpg` | Aperçu affiché quand on partage un lien du site |
| `logo-vdp.svg` | Logo dans l'en-tête et favicone de l'onglet |

Les quatre premières ont été redimensionnées et compressées pour le web : le
site complet pèse moins de 500 Ko hors règlement, ce qui compte sur une
connexion mobile. Si vous remplacez une image, gardez le même nom de fichier et
restez sous 150 Ko.

`og-image.jpg` et `logo-vdp.svg` ont été créés pour le club. Le logo est un
fichier vectoriel : il reste net à toutes les tailles, y compris imprimé.
