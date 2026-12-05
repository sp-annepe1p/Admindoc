# AdminDoc libre — Secrétariat intelligent

**Sous-Préfecture d'Annépé — Département d'Adzopé — Région de La Mé**
République de Côte d'Ivoire · Union – Discipline – Travail

AdminDoc est une application **libre** (licence MIT) de génération de documents administratifs, d'analyse technique, de suivi des échéances et de production des rapports périodiques. Elle s'installe sur **tout téléphone et tout ordinateur** et fonctionne **hors ligne**.

Version 1.1.0 — 2 décembre 2026

---

## 1. Fonctionnalités (toutes conservées)

- **Rapports** : compte rendu, procès-verbal, rapport circonstancié.
- **Correspondance** : lettre, note administrative, note de service, circulaire, communiqué, convocation.
- **Projets & analyse** : TDR, note conceptuelle, fiche de projet, cadre logique, budget, analyse technique de documents téléversés (PDF, Word, texte, photos).
- **Suivi** : rapports bimensuel, mensuel, trimestriel, annuel, de passation et de monographie, rédigés à partir du registre et du calendrier.
- **Calendrier annuel**, **alertes automatiques**, **archives** avec recherche, statuts des documents.
- **Exports** Word (.docx) et HTML, aux couleurs de la charte institutionnelle.

**Nouveautés de la version libre**
- Installation comme une application, hors ligne.
- Données conservées sur l'appareil, sans compte ni serveur.
- Moteur d'IA au choix.
- Position GPS et prise de photo directement depuis le formulaire.

---

## 2. Trois façons d'installer

### A. Application web installable (Android, iPhone, Windows, macOS, Linux) — recommandé

1. Publier le dossier `www/` sur un site en **HTTPS**. Le plus simple est GitHub Pages, gratuit et automatique grâce au fichier `.github/workflows/pages.yml` (voir §3).
2. Ouvrir l'adresse du site sur l'appareil, puis installer l'application :
   - **Android** (Chrome) : menu ⋮ → « Installer l'application ».
   - **iPhone / iPad** (Safari) : Partager → « Sur l'écran d'accueil ».
   - **Ordinateur** (Chrome ou Edge) : icône d'installation dans la barre d'adresse, ou bouton « Installer l'application » dans le bandeau.
3. L'icône AdminDoc apparaît sur l'écran d'accueil ou sur le bureau. L'application s'ouvre dans sa propre fenêtre et fonctionne sans connexion.

### B. Fichier APK Android, comme SIGAR

Le fichier `.github/workflows/android.yml` compile l'APK **gratuitement sur les serveurs de GitHub** à chaque mise à jour :
1. Déposer ce dossier dans un dépôt GitHub (voir §3).
2. Onglet **Actions** → « Construire l'APK Android » → dernière exécution → télécharger **AdminDoc-apk**.
3. Copier `AdminDoc.apk` sur le téléphone, l'ouvrir et autoriser l'installation depuis cette source.

Pour publier un APK dans une version téléchargeable : créer une étiquette `v1.0.0`. L'APK est alors joint automatiquement à la version GitHub.

> L'APK produit est une version de **débogage**, signée automatiquement : il s'installe directement, comme SIGAR. Pour une publication sur Google Play, il faudra une signature de production, avec une clé de la Sous-Préfecture.

Pour compiler sur un ordinateur équipé d'Android Studio (Node.js 22 et Java 21 requis) :
```bash
npm install
npm run android:init
npm run android:apk      # APK : android/app/build/outputs/apk/debug/app-debug.apk
```

### C. Utilisation locale sans installation

Ouvrir `www/index.html` dans Chrome ou Edge. L'application fonctionne, mais l'installation et le mode hors ligne complet nécessitent l'option A.
Pour un poste isolé du réseau : `npm run serve`, puis ouvrir http://localhost:8080 et installer.

---

## 3. Publier sur GitHub (gratuit)

1. Créer un compte sur github.com, puis un dépôt « admindoc » (public, ou privé pour l'APK seulement).
2. Y déposer **tout le contenu** de ce dossier, y compris le dossier caché `.github`. Le bouton « Add file → Upload files » suffit.
3. **Settings → Pages → Source : GitHub Actions**.
4. Après quelques minutes :
   - l'application web est en ligne à l'adresse `https://<compte>.github.io/admindoc/` ;
   - l'APK est disponible dans l'onglet **Actions**.

À chaque modification déposée, le site et l'APK se mettent à jour d'eux-mêmes.

---

## 4. Configurer l'intelligence artificielle

**Paramètres → Intelligence artificielle** :

| Fournisseur | Usage | Coût | Connexion |
|---|---|---|---|
| **Aucun** | Canevas structurés à compléter | Gratuit | Hors ligne |
| **Claude (Anthropic)** | Meilleure qualité de rédaction ; photos acceptées | Facturé à l'usage (clé sur console.anthropic.com) | Internet |
| **Compatible OpenAI** | Ollama ou LM Studio (gratuits, sur un ordinateur du service), Mistral, OpenAI, OpenRouter… | Gratuit en local, sinon payant | Local ou Internet |

- **Ollama (100 % libre et local)** :
  1. installer Ollama ;
  2. `ollama pull llama3.1` ;
  3. démarrer Ollama avec la variable `OLLAMA_ORIGINS=*` ;
  4. adresse à saisir : `http://localhost:11434/v1`, modèle `llama3.1`.
- **Mistral** (`https://api.mistral.ai/v1`, modèle `mistral-small-latest`) : le service refuse en principe les appels depuis un navigateur. Il fonctionne dans l'**APK Android**, qui passe par la couche réseau native. Sur ordinateur, préférez Claude ou Ollama.
- Des **préréglages** (Ollama, Mistral, OpenAI, LM Studio) remplissent l'adresse et le modèle automatiquement.
- La **clé API** reste sur l'appareil et n'est **jamais** incluse dans les sauvegardes exportées.
- Le bouton **Tester la connexion** vérifie le réglage.

---

## 5. Données et sauvegarde

- Le registre (documents, calendrier, réglages) est enregistré **sur l'appareil**, dans la base IndexedDB du navigateur ou de l'application. Aucune donnée n'est envoyée à un serveur, sauf le texte transmis au moteur d'IA choisi lors d'une génération.
- **Paramètres → Exporter la sauvegarde (.json)** : à faire chaque semaine et avant toute passation. Pour transférer le registre sur un autre appareil, utiliser **Restaurer une sauvegarde**.
- Désinstaller l'application ou effacer les données du navigateur supprime le registre : faites une sauvegarde au préalable.

---

## 6. Contenu du dossier

```
www/                      application (à publier telle quelle)
  index.html              application complète
  manifest.webmanifest    fiche d'installation (nom, icônes, raccourcis)
  sw.js                   fonctionnement hors ligne
  icons/                  icônes (charte institutionnelle)
  vendor/                 bibliothèques libres embarquées : docx, mammoth, pdf.js (+ licences)
resources/                icônes et écran de démarrage Android
capacitor.config.json     configuration de l'APK
package.json              dépendances de compilation Android
scripts/android-permissions.js   autorisations GPS et appareil photo
.github/workflows/        compilation de l'APK et publication du site
docs/ANALYSE_SIGAR.md     analyse de l'application SIGAR
LICENSE                   licence MIT
```

## 7. Licences

- AdminDoc : MIT, © 2026 Sous-Préfecture d'Annépé.
- Bibliothèques embarquées :
  - docx : MIT ;
  - mammoth : BSD-2-Clause ;
  - pdf.js : Apache-2.0 ;
  - Capacitor : MIT.

  Les textes de licence sont dans `www/vendor/`.
