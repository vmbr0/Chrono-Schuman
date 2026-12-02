# Chrono Schuman v2

Dashboard responsive, frontend JavaScript modulaire et backend Node.js / Express.

## Local

```sh
npm install
npm run check
npm run dev
```

http://localhost:3000

## API
- GET /api/schedule : emploi du temps
- GET /api/status : état actuel calculé serveur
- GET /api/health : santé et horloge serveur

## Déploiement
GitHub Pages sert le frontend avec horaires embarqués (pas de backend). Pour le mode full-stack, déployer ce dépôt sur Railway ou Render avec `npm install` et `npm start`, ou utiliser le Dockerfile. Le serveur écoute PORT.

Les compteurs sont calculés localement chaque seconde, à partir des horaires API si disponibles. Pas de base de données nécessaire pour une semaine fixe. Les récréations non indiquées et vacances ne sont pas incluses.

## v3
Récréations 09:55–10:10 et 14:50–15:05 déduites uniquement des créneaux de cours. Les totaux ne comptent que les cours. `npm test` vérifie les limites et les pauses.

## V9 — Application installable
Manifest, service worker avec cache hors connexion, icônes et alertes de cours réglables. Les alertes sont locales et nécessitent une page Chrono ouverte ; aucun serveur push. Sur iOS, ajouter à l'écran d'accueil depuis Safari pour demander les notifications système si disponibles. Le premier chargement doit être en ligne.

## V10 — Calendrier et exceptions
Vues semaine/mois, ajout, annulation et déplacement de cours, réinitialisation par date. Les exceptions sont stockées dans localStorage et partagées entre les pages du même navigateur, pas entre appareils. Le moteur de calendrier est commun aux compteurs et alertes. Pas de modification pendant les vacances, stages, jours fériés ou week-ends.

## V11 — Statistiques
Statistiques année/mois/semaine, progression, ventilation matière/professeur, heatmap annuelle interactive et comparaison EDT initial/personnalisé. Les heures écoulées sont estimées selon le calendrier et non selon la présence réelle. Les changements et les statistiques sont locaux.

## V12 — BTS 2027
Compte à rebours des épreuves datées, dates personnalisables, checklist E1–E7, objectifs locaux. CGE 11 mai 2027 9h ; autres dates et fin des cours à confirmer par convocation/lycée. Les compteurs utilisent Europe/Paris.

V12.1 : vérification du 2 décembre 2026, BO du 8 octobre 2026. E1 confirmée 11 mai 2027 de 9 h à 12 h ; ne pas assimiler la CEJM informatique à la CEJM commune. Calendrier SIO à confirmer.

## V13 — Comptes Supabase
Exécuter `supabase/setup.sql` dans SQL Editor. Dans Authentication, activer Email/password et inscriptions, désactiver Confirm email (identifiants techniques pseudo@chrono.example.com, aucun courrier ni récupération automatique). Les utilisateurs sont isolés par RLS. Synchronisation toutes les 15 secondes lorsque Chrono est ouvert, à la reprise de connexion et sur demande. Conflits : dernier changement local par catégorie prioritaire, pas fusion fine. Ne jamais publier la clé secrète ou le mot de passe PostgreSQL. Les comptes restent facultatifs.

## V14 — Student Workspace
Devoirs, contrôles et rappels locaux, notes normalisées sur 20, coefficients, moyennes, simulateur BTS manuel (non officiel), Kanban de projets/TP et sous-tâches. Sauvegarde via chrono-workspace-v14 dans la table existante, sans migration SQL. Fermer les anciennes versions sur les autres appareils avant utilisation pour éviter une ancienne synchronisation qui écraserait les nouvelles données. Conflits au niveau de la catégorie Workspace, pas fusion individuelle. Alertes seulement lorsque Chrono reste ouvert.

## V15 — Ultimate UI/UX
Navigation mobile à six destinations, palette Ctrl/Cmd+K, dashboard personnalisable (ordre, visibilité, densité et glisser-déposer), widgets Workspace. Les préférences chrono-layout-v15 sont synchronisées via la table existante. Les anciennes versions ouvertes doivent être actualisées. Les flèches permettent de réordonner les widgets sans souris.

## V15.5 — Theme Studio
12 choix de thème (dont automatique), 12 options d'accent (dont original), 3 styles de cartes et 3 fonds. Les préférences utilisent toujours chrono-ui-v8 et la synchronisation existante. Choisir un thème rétablit son accent original ; personnaliser ensuite si souhaité.

## V16 — Progression
XP recalculés depuis les données actuelles (devoirs 20, projets 60, sous-tâches 5, objectifs BTS 15, notes saisies 5, révision 1 XP/5 min), niveaux de 150 XP, 12 succès, journal manuel, séries datées à partir de V16, Wrapped cumulatif. Les suppressions retirent les XP. Pas de mesure de présence ni de classement public. Les séances sont synchronisées dans chrono-progression-v16, sans SQL. Les anciennes versions doivent être fermées ou actualisées avant synchronisation.
