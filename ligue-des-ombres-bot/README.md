# Bot Discord LIGUE DES OMBRES

Bot d'accueil du serveur **LIGUE DES OMBRES**, la communauté gratuite de **FULL VALU-E**.

Parcours d'un nouveau membre :

```
Arrivée sur le serveur
  → message privé de bienvenue (une seule fois)
  → Découvrir FULL VALU-E / Voir les offres
  → Réserver mon appel (lien de Bruce, Obito ou Korp, ou leurs contacts)
  → appel avec l'équipe
```

## Sommaire

1. [Fonctionnalités](#1-fonctionnalités)
2. [Installation](#2-installation)
3. [Créer l'application Discord](#3-créer-lapplication-discord)
4. [Inviter le bot sur le serveur](#4-inviter-le-bot-sur-le-serveur)
5. [Récupérer les identifiants Discord](#5-récupérer-les-identifiants-discord)
6. [Configurer le fichier .env](#6-configurer-le-fichier-env)
7. [Personnaliser config.json](#7-personnaliser-configjson)
8. [Lancer le bot](#8-lancer-le-bot)
9. [Tester en conditions réelles](#9-tester-en-conditions-réelles)
10. [Héberger le bot 24 h/24](#10-héberger-le-bot-24-h24)
11. [Données, sécurité et règles Discord](#11-données-sécurité-et-règles-discord)
12. [Architecture du projet](#12-architecture-du-projet)

---

## 1. Fonctionnalités

**Accueil automatique**
- Message privé envoyé à chaque nouveau membre, avec trois boutons : **Réserver mon appel**, **Découvrir FULL VALU-E**, **Accéder à la communauté**.
- Un seul message par personne : un membre qui quitte puis revient ne reçoit rien de plus (réglable).
- Envois espacés de 1,5 s : même si 50 personnes arrivent en même temps, le bot ne ressemble jamais à un spammeur.
- Messages privés fermés : le bot publie un message discret dans le salon de bienvenue (mention du membre + un bouton). Le message d'accueil s'affiche alors **visible par le seul membre**. Le message public ne contient aucune information commerciale et s'efface au bout de 15 minutes.

**Boutons**
- **Réserver mon appel** : affiche uniquement les liens présents dans la configuration. S'il n'y en a aucun, le bot affiche les contacts de Bruce, Obito et Korp. Il n'invente jamais de lien.
  Trois modes d'attribution des rendez-vous :
  - `choix` : un bouton par membre de l'équipe qui a un lien ;
  - `rotation` : chaque nouveau membre est attribué à tour de rôle à Bruce, Obito ou Korp, et garde le même interlocuteur s'il clique de nouveau ;
  - `lien-unique` : un seul lien commun.
- **Découvrir FULL VALU-E** : vision, formation, IA, accompagnement. L'application est présentée comme en développement. Boutons « Réserver mon appel » et « Voir les offres ».
- **Accéder à la communauté** : liens vers le salon de bienvenue et les ressources si la personne est membre, sinon le lien d'invitation.

**Commandes administrateur** (visibles et utilisables par les seuls administrateurs)

| Commande | Rôle |
| --- | --- |
| `/config` | Affiche la configuration (jamais le token) et ce qu'il reste à compléter |
| `/test-bienvenue` | Envoie le message d'accueil en privé, ou l'affiche ici. Non compté dans les statistiques |
| `/modifier-message` | Modifie le titre et le texte d'accueil dans un formulaire, avec aperçu, ou revient au texte d'origine |
| `/modifier-reservation` | Change le lien général ou celui de Bruce, Obito ou Korp, et le mode d'attribution |
| `/statistiques` | Arrivées, messages envoyés ou échoués, clics par bouton, réservations confirmées, taux |
| `/offres` | Aperçu des offres, ou publication dans le salon avec le bouton de réservation |
| `/annonce` | Publie une annonce mise en forme dans un salon, sans mention @everyone, avec bouton de réservation en option |
| `/reservation-confirmee` | Enregistre un appel **réellement** réservé (par membre de l'équipe), ou annule une saisie |

**Statistiques (SQLite)**
- Nouveaux membres, retours, messages privés envoyés ou échoués, messages de secours publiés.
- Clics sur chaque bouton (total + membres différents pour « Réserver »), avec leur provenance : message privé, serveur ou annonce.
- **Réservations confirmées, séparées des clics** : un clic sur « Réserver » ne prouve pas qu'un rendez-vous a été pris. L'équipe saisit chaque appel réservé avec `/reservation-confirmee`.
- Les clics issus de `/test-bienvenue` sont exclus.

---

## 2. Installation

Prérequis : **Node.js 20.11 ou plus récent** (22 LTS recommandé), et les droits Administrateur sur le serveur Discord.

```bash
cd ligue-des-ombres-bot
```

```bash
npm install
```

---

## 3. Créer l'application Discord

1. Ouvre le **Discord Developer Portal** : https://discord.com/developers/applications, puis **New Application**. Nom : `LIGUE DES OMBRES`. Accepte les conditions.
2. Onglet **General Information** : copie l'**Application ID**. C'est `DISCORD_CLIENT_ID`. Tu peux ajouter le logo et une description.
3. Onglet **Bot** :
   - **Reset Token**, puis copie le token. C'est `DISCORD_TOKEN`. Il ne s'affiche qu'une fois. Ne l'envoie à personne et ne le colle dans aucun chat.
   - **Privileged Gateway Intents** : active **SERVER MEMBERS INTENT**. Sans lui, le bot ne voit pas les arrivées et refuse de démarrer. Les deux autres intents (Presence, Message Content) sont inutiles : laisse-les désactivés.
   - **Public Bot** : désactive-le, pour que toi seul puisses inviter le bot.
4. Enregistre (**Save Changes**).

---

## 4. Inviter le bot sur le serveur

Remplace `APPLICATION_ID` par ton Application ID, puis ouvre ce lien :

```
https://discord.com/oauth2/authorize?client_id=APPLICATION_ID&scope=bot%20applications.commands&permissions=84992
```

`84992` correspond exactement aux 4 permissions nécessaires, rien de plus :
**Voir les salons**, **Envoyer des messages**, **Intégrer des liens**, **Voir l'historique des messages**.

Tu peux aussi le générer dans **OAuth2 > URL Generator** : cases `bot` et `applications.commands`, puis ces 4 permissions.

Après l'invitation :
- donne au rôle du bot l'accès au **salon de logs** (privé), au **salon de bienvenue** et au salon d'annonces ;
- chaque membre choisit dans ses propres réglages de confidentialité s'il accepte les messages privés des serveurs. Le bot gère les deux cas : message privé, ou message de secours dans le salon de bienvenue.

---

## 5. Récupérer les identifiants Discord

Active le mode développeur : **Paramètres utilisateur > Avancés > Mode développeur**.

| Identifiant | Où le trouver |
| --- | --- |
| Serveur (`DISCORD_GUILD_ID`) | Clic droit sur l'icône du serveur > **Copier l'identifiant du serveur** |
| Salons (logs, bienvenue, ressources, annonces) | Clic droit sur le salon > **Copier l'identifiant du salon** |
| Bruce, Obito, Korp | Clic droit sur leur pseudo > **Copier l'identifiant de l'utilisateur** |
| Rôles administrateurs (facultatif) | Paramètres du serveur > Rôles > clic droit > **Copier l'identifiant du rôle** |

---

## 6. Configurer le fichier .env

Le fichier `.env` contient les secrets. Il est ignoré par git et ne doit jamais être partagé.

```bash
cp .env.example .env
```

Le plus simple : lance l'assistant, qui te demande le token (sans l'afficher), l'Application ID et l'identifiant du serveur, vérifie que le token appartient bien à l'application, puis écrit `.env` et génère `STATS_SECRET` :

```bash
npm run setup
```

Sinon, à la main. Génère la clé `STATS_SECRET` (une seule fois, ne la change plus ensuite) :

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Puis remplis `.env` :

```
DISCORD_TOKEN=le_token_du_bot
DISCORD_CLIENT_ID=l_application_id
DISCORD_GUILD_ID=l_identifiant_du_serveur
STATS_SECRET=la_cle_generee
```

---

## 7. Personnaliser config.json

Tout se règle dans `src/config/config.json`, sans toucher au code. Après une modification, redémarre le bot. Si tu modifies la liste de l'équipe, relance aussi `npm run deploy`.

| Champ | Contenu |
| --- | --- |
| `identity.serverName` / `brandName` | `LIGUE DES OMBRES` / `FULL VALU-E` |
| `colors` | Noir `#0A0A0A`, blanc `#FFFFFF`, vert `#1FD86B` (bande de couleur des embeds) |
| `links.inviteUrl` | Lien d'invitation permanent du serveur (`https://discord.gg/...`) |
| `channels.logs` / `welcome` / `resources` / `announcements` | Identifiants des salons |
| `admins.roleIds` | Rôles autorisés à utiliser les commandes en plus des administrateurs |
| `booking.mode` | `choix`, `rotation` ou `lien-unique` |
| `booking.generalUrl` | Lien de réservation commun (facultatif) |
| `booking.team[]` | Pour Bruce, Obito et Korp : `discordId` et `bookingUrl` (Calendly, Cal.com, Google Agenda…) |
| `welcome.title` / `body` / `footer` | Message d'accueil. Chaque ligne du tableau `body` est une ligne du message |
| `welcome.resendOnRejoin` | `true` pour renvoyer le message à un membre qui revient (défaut : `false`) |
| `welcome.delayBetweenDmMs` | Délai entre deux messages privés (défaut : 1500 ms) |
| `publicFallback` | Message discret quand les messages privés sont fermés, et délai de suppression |
| `presentation` | Contenu du bouton « Découvrir FULL VALU-E » |
| `offers` | Les offres : nom, prix, contenu, mention « aucun résultat garanti » |
| `bookingMessages`, `community`, `buttons` | Textes des réponses et des boutons |
| `logs.mentionMembers` | `true` pour afficher le pseudo des membres dans les logs (défaut : `false`) |

Variables utilisables dans les textes : `{server}`, `{brand}`, `{team}` (BRUCE · OBITO · KORP). Mise en forme Discord : `**gras**`, `*italique*`.

Les commandes `/modifier-message` et `/modifier-reservation` enregistrent leurs changements dans la base, par-dessus `config.json`. `/config` indique la provenance de chaque valeur.

Vérifie la configuration sans lancer le bot :

```bash
npm run check
```

---

## 8. Lancer le bot

Enregistre les commandes slash sur le serveur (une fois, puis à chaque changement de commande ou de liste de l'équipe) :

```bash
npm run deploy
```

Lance le bot :

```bash
npm start
```

Si tout va bien, la console affiche `Connecté en tant que …` puis `Prêt.`, et le salon de logs reçoit « 🌑 Bot démarré », avec la liste de ce qu'il reste à compléter.

Erreurs fréquentes :
- `Intent privilégié refusé` : active **SERVER MEMBERS INTENT** (étape 3).
- `Token Discord refusé` : refais **Reset Token** et recopie-le sans espace ni guillemets.
- Les commandes n'apparaissent pas : relance `npm run deploy` et vérifie `DISCORD_GUILD_ID`.

---

## 9. Tester en conditions réelles

Il te faut un **deuxième compte Discord** (compte de test) qui n'est pas encore sur le serveur.

| # | Test | Résultat attendu |
| --- | --- | --- |
| 1 | `/config` | Configuration affichée, avec les points à compléter. Aucun token visible |
| 2 | `/test-bienvenue` | Message d'accueil reçu en privé, avec 3 boutons |
| 3 | Le compte de test rejoint le serveur | Message privé reçu en quelques secondes. Ligne « Prêt » puis « Message d'accueil envoyé » dans la console |
| 4 | Clic sur **Réserver mon appel** | Boutons vers les liens configurés, ou contacts de l'équipe. Log « Clic sur Réserver » |
| 5 | Clic sur **Découvrir FULL VALU-E**, puis **Voir les offres** | Présentation, puis offres avec les prix |
| 6 | Clic sur **Accéder à la communauté** | « Tu fais déjà partie de la LIGUE DES OMBRES » + liens vers les salons |
| 7 | Le compte de test quitte puis rejoint le serveur | Aucun nouveau message privé (comportement voulu) |
| 8 | Messages privés fermés : prends un compte de test jamais accueilli (ou passe temporairement `welcome.resendOnRejoin` à `true`), désactive dans ses réglages de confidentialité les messages privés des membres des serveurs, puis rejoins le serveur | Message discret dans le salon de bienvenue, avec un bouton qui affiche le message d'accueil visible par ce membre seul. Suppression après 15 min |
| 9 | `/modifier-reservation cible:Bruce lien:https://…` puis clic sur Réserver | Le bouton « Réserver avec Bruce » apparaît |
| 10 | `/modifier-message` | Formulaire pré-rempli, aperçu après enregistrement |
| 11 | `/annonce` | Annonce publiée dans le salon choisi |
| 12 | `/reservation-confirmee membre_equipe:Bruce` | Réservation comptée pour Bruce |
| 13 | `/statistiques` | Les chiffres correspondent aux tests 3 à 12 (sauf `/test-bienvenue`, exclu) |
| 14 | Un compte non administrateur tape `/statistiques` | Commande invisible ou refusée |
| 15 | Arrête (`Ctrl+C`) puis relance le bot, puis `/statistiques` | Les chiffres sont conservés |

Tests automatisés (sans connexion à Discord, avec des objets Discord simulés) :

```bash
npm test
```

---

## 10. Héberger le bot 24 h/24

Le bot doit tourner en permanence sur une machine allumée. Le fichier `data/ligue-des-ombres.db` contient les statistiques : il doit être conservé entre deux redémarrages.

### Option recommandée : petit serveur VPS + PM2

Un VPS Linux d'entrée de gamme suffit (1 vCPU, 1 Go de RAM). Le bot consomme peu.

```bash
git clone <ton-depot> && cd <ton-depot>/ligue-des-ombres-bot
```

```bash
npm ci --omit=dev
```

Crée ensuite `.env` (étape 6), puis :

```bash
npm run deploy
```

```bash
npm install -g pm2
```

```bash
pm2 start ecosystem.config.cjs && pm2 save
```

```bash
pm2 startup
```

`pm2 startup` affiche une commande à copier : elle relance le bot automatiquement au redémarrage du serveur.

Commandes utiles : `pm2 logs ligue-des-ombres-bot`, `pm2 restart ligue-des-ombres-bot`, `pm2 status`.

Mise à jour du bot : `git pull`, `npm ci --omit=dev`, `npm run deploy` (si les commandes ont changé), puis `pm2 restart ligue-des-ombres-bot`.

### Option Docker

```bash
docker build -t ligue-des-ombres-bot .
```

```bash
docker run -d --name ligue-des-ombres-bot --restart unless-stopped --env-file .env -v ldo-data:/app/data ligue-des-ombres-bot
```

Le volume `ldo-data` conserve les statistiques.

### Plateformes d'hébergement (Railway, Render…)

Elles fonctionnent si elles offrent un **disque persistant** monté sur `data/`. Sans ce disque, les statistiques sont effacées à chaque redéploiement. Évite les offres gratuites qui mettent l'application en veille : le bot raterait des arrivées.

### Sauvegarde

Copie régulièrement `data/ligue-des-ombres.db` (par exemple une fois par jour, avec une tâche planifiée). La base fait quelques centaines de Ko.

---

## 11. Données, sécurité et règles Discord

**Données enregistrées** (base SQLite locale)
- Les identifiants Discord des membres sont **pseudonymisés** (empreinte HMAC-SHA256 calculée avec `STATS_SECRET`) avant d'être enregistrés. Ils ne servent qu'à éviter les doublons et à compter les membres différents.
- Pour chaque événement : son type, sa provenance et la date.
- Aucun pseudo, aucun message, aucune adresse e-mail.
- Les identifiants des administrateurs qui modifient un réglage sont conservés, pour l'historique.

Indique dans le règlement du serveur que le bot envoie un message de bienvenue et tient des statistiques anonymisées.

**Sécurité**
- Le token n'est lu que depuis `.env` et il est masqué dans tous les logs. S'il fuit : Developer Portal > Bot > **Reset Token**, puis mets à jour `.env`.
- Permissions minimales : le bot ne peut ni bannir, ni gérer les rôles, ni lire le contenu des messages.
- Commandes réservées aux administrateurs, avec une vérification à chaque exécution. Pour ouvrir une commande à un rôle : ajoute son identifiant dans `admins.roleIds` **et** autorise ce rôle dans **Paramètres du serveur > Intégrations > LIGUE DES OMBRES**.
- Les annonces ne déclenchent jamais de mention @everyone ou @here.
- Reconnexion automatique en cas de coupure. Au démarrage, 5 tentatives de connexion espacées sont faites avant l'abandon (PM2 relance ensuite le bot).

**Règles Discord**
Discord interdit les messages privés non sollicités envoyés en masse. Ce bot envoie **un seul** message à une personne qui vient de rejoindre le serveur, puis ne la relance jamais. Garde ce fonctionnement : n'ajoute pas de relances automatiques en message privé.

---

## 12. Architecture du projet

```
ligue-des-ombres-bot/
├── src/
│   ├── index.js                 démarrage, intents, reconnexion, arrêt propre
│   ├── deploy-commands.js       enregistrement des commandes slash (npm run deploy)
│   ├── check-config.js          vérification de la configuration (npm run check)
│   ├── env.js                   lecture du .env
│   ├── config/
│   │   ├── config.json          tous les réglages et textes modifiables
│   │   └── index.js             chargement, validation, variables, surcharges
│   ├── events/                  arrivée d'un membre, interactions, démarrage
│   ├── buttons/index.js         les 5 boutons (réserver, découvrir, communauté, offres, accueil)
│   ├── commands/                les 8 commandes administrateur
│   ├── services/
│   │   ├── welcome.js           file d'envoi, doublons, message de secours
│   │   ├── messages.js          tous les embeds vus par les membres
│   │   ├── booking.js           choix du lien de réservation (choix, rotation, lien unique)
│   │   ├── components.js        boutons et identifiants versionnés
│   │   ├── permissions.js       contrôle administrateur et permissions du bot
│   │   ├── logChannel.js        salon de logs
│   │   └── logger.js            logs console avec masquage du token
│   └── database/index.js        SQLite : migrations, événements, statistiques, réglages
├── test/                        tests automatisés (npm test)
├── data/                        base SQLite (créée au premier lancement)
├── .env.example
├── ecosystem.config.cjs         PM2
└── Dockerfile
```

**Boutons expirés** : chaque bouton porte un identifiant versionné (`ldo:1:book:dm`). Si une future version change ce format, un clic sur un ancien bouton affiche « Ce bouton a expiré » et redonne les boutons à jour, au lieu d'une erreur.

**Limites connues**
- Le bot compte les clics sur « Réserver mon appel », pas les ouvertures de la page de réservation : Discord ne signale pas les clics sur les liens. Les rendez-vous réellement pris se saisissent avec `/reservation-confirmee`. Une évolution possible : recevoir les réservations Calendly ou Cal.com par webhook, ce qui demande un serveur web public.
- Le message public de secours est supprimé par un minuteur. Si le bot redémarre avant les 15 minutes, ce message reste affiché.
