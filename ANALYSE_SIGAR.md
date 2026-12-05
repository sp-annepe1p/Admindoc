# Analyse technique de l'application SIGAR (fichier SIGAR-1_1_2.apk)

*Sous-Préfecture d'Annépé — analyse menée le 2 décembre 2026 pour la transformation d'AdminDoc en application libre installable.*

## 1. Identification

| Élément | Constat |
|---|---|
| Nom affiché | SIGAR |
| Identifiant Android | `com.cntig.alerte_mobile` (projet interne « Alerte_Mobile », dossier de développement « CNCMR/APP_MOBILE ») |
| Version déclarée | 1.1.0 (code de version 3). Le nom du fichier indique 1.1.2 |
| Taille | 55,8 Mo |
| Compatibilité | Android 7.0 (API 24) et plus ; compilé pour Android 16 (API 36) |
| Processeurs pris en charge | arm64-v8a, armeabi-v7a, x86_64 (presque tous les téléphones Android) |
| Technologie | **Flutter** (Dart compilé en code natif, moteur `libflutter.so`) |

## 2. Architecture logicielle

- **Organisation** : GetX (modules `init`, `login`, `home`, avec contrôleurs, liaisons et vues). Écran de formulaire `alerte_post`.
- **Modèles de données** : `alerte`, `thematique` / sous-thématique, `localite`, `user`.
- **Bibliothèques principales** :
  - `dio` : appels réseau, avec nouvelles tentatives automatiques (`dio_smart_retry`) ;
  - `shared_preferences` : stockage local ;
  - `geolocator` : position GPS ;
  - `google_maps_flutter` : carte ;
  - `image_picker` : photos et vidéos ;
  - `video_compress` : compression des vidéos ;
  - `lottie` et GIF animés : animations ;
  - `flutter_easyloading` : indicateurs de chargement.
- **Thématiques d'alerte** (pictogrammes et GIF embarqués) : crime, environnement, genre, gouvernance, santé, sécurité.
- **Libellés du formulaire** relevés : « Nouvelle alerte », « Type d'alerte \* », sous-type, localité, « Photo de la galerie », « Anonyme », « Blessés », « Mineurs », « Suspect / douteuse », « Annonce du gouvernement », « Communication privée », « Complétez les champs obligatoires », « Envoi de l'alerte… ».

## 3. Fonctionnement

1. L'agent se connecte avec son identifiant et son mot de passe (`/api/Auth/Login`, jeton « Bearer »).
2. L'application charge les types d'alerte et les localités depuis le serveur (`/api/Values/GetTypes`, `/api/Values/GetLocalites`).
3. L'agent choisit une thématique, remplit le formulaire, ajoute photo ou vidéo et sa position GPS.
4. Les médias sont envoyés (`/api/Upload`), puis l'alerte (`/api/Alerte`), vers le serveur `serv2.devcntig.com`, port 2046.

**Autorisations Android demandées** : Internet, état du réseau, position précise et approximative, lecture et écriture du stockage externe.

## 4. Points de vigilance relevés

| Constat | Conséquence | Recommandation |
|---|---|---|
| Serveur appelé en **http://**, sans chiffrement | Identifiants, mots de passe, signalements, photos et positions circulent **en clair** sur le réseau | Passer le serveur en HTTPS avec un certificat valide |
| Nom du serveur « **dev**cntig » | Un serveur de développement semble utilisé en production | Disposer d'un serveur de production distinct et sécurisé |
| Clé d'API Google Maps lisible dans le fichier de l'application | Elle peut être réutilisée par des tiers, à vos frais | Restreindre la clé au nom de paquet et à l'empreinte de signature, dans la console Google |
| Autorisations de stockage externe héritées | Elles sont inutiles depuis Android 13 et inquiètent les utilisateurs | Les retirer au profit du sélecteur de fichiers système |
| Distribution par fichier APK hors magasin d'applications | Installation manuelle, mises à jour à refaire à la main | Publier sur un magasin d'applications ou prévoir une mise à jour automatique |

## 5. Ce qu'AdminDoc reprend de SIGAR, et ce qu'il améliore

| SIGAR | AdminDoc libre |
|---|---|
| APK Android (Flutter) | **APK Android** produit automatiquement (Capacitor), **plus** une application web installable sur Android, iPhone, Windows, macOS et Linux |
| Dépend d'un serveur central | **Aucun serveur** : données sur l'appareil (IndexedDB), sauvegarde et restauration par fichier |
| HTTP non chiffré | Pas de transmission, sauf vers le moteur d'IA choisi, toujours en HTTPS (ou en local avec Ollama) |
| Position GPS | Bouton « Insérer ma position GPS » dans tous les formulaires |
| Photo / galerie | « Prendre une photo » ou choisir une image, exploitée par l'IA (transcription de notes, constats) |
| Fonctionne en ligne | Fonctionne **hors ligne** ; seule la rédaction par IA en ligne nécessite Internet |
| Code fermé | **Code libre** (licence MIT), modifiable et redistribuable par l'administration |
