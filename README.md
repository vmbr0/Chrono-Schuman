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
