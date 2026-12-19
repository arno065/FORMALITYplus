# FORMALITY+

Application Expo en français pour préparer les démarches d’un mariage international. Le configurateur s’ouvre sur un exemple France–Canada modifiable. L’assistant, la feuille de route, le comparateur, le rétro-planning, le mode guichet et le référentiel partagent un dossier local.

## Lancer le projet

Utilisez Node.js 22 ou 24.

```sh
npm ci
npm run typecheck
npm run web
```

Pour tester la version web de production et le cache hors connexion :

```sh
npm run build
npm run preview
```

Le serveur de prévisualisation écoute sur le port 3000. Le cache nécessite une première visite sous HTTPS ou sur localhost. Les liens externes restent accessibles en ligne. Pour ouvrir le projet sur Android ou iOS, lancez `npx expo start` avec Expo Go compatible SDK 54 ou un build de développement compatible.

## Données

Le référentiel distingue les 249 sélections ISO 3166-1 et la couverture juridique vérifiée. Le tableau d’adhésion à la Convention Apostille provient de la HCCH et conserve les dates d’entrée en vigueur et les alertes sur les objections. La résolution d’une paire avec objection reste à confirmer. Les particularités des territoires et les formalités locales non documentées restent à compléter. Le règlement européen et la convention franco-marocaine sont appliqués aux catégories d’actes qu’ils couvrent.

Le dossier et sa checklist sont enregistrés avec SQLite sur Android et iOS, et avec le stockage local du navigateur sur le web. La modification d’une situation juridique réinitialise la checklist. Les dates de dépôt et de cérémonie modifient les estimations de calendrier et la date d’évaluation de la Convention.

Les sources s’affichent dans l’application. La base juridique est embarquée dans la version installée et évolue avec une nouvelle version de l’application.

## APK Android

La préversion 0.1.1 avec le nouveau logo est disponible dans les [préversions GitHub du dépôt](https://github.com/arno065/FORMALITYplus/releases/tag/v0.1.1). Il embarque les écrans et le référentiel et nécessite Android 7.0 ou supérieur. La compilation, la signature et l’intégrité du fichier ont été vérifiées. Les essais sur un téléphone réel restent à effectuer.

Le projet Android généré est inclus dans `android/`. Il utilise Java 21, les SDK Android 35 et 36, les Build Tools 35.0.0 et 36.0.0, le NDK 27.1.12297006 et CMake 3.22.1. Installez les dépendances JavaScript avec `npm ci`, configurez `ANDROID_HOME` vers votre SDK et configurez la signature avant de compiler.

La configuration release attend les variables `FORMALITY_KEYSTORE` (chemin absolu du fichier PKCS12) et `FORMALITY_KEY_PASSWORD`. L’alias de signature est `formality`. Conservez la clé et son mot de passe dans un emplacement privé pour signer les mises à jour.

Pour reproduire les paramètres de la première version :

```sh
cd android
./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a,armeabi-v7a -PnewArchEnabled=false
```

Le fichier est généré dans `android/app/build/outputs/apk/release/app-release.apk`.
