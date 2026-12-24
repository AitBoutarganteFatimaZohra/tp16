# gestion-comptes
Client React (Apollo Client, Tailwind CSS) d'une API GraphQL bancaire.

## Installation
Prérequis : Node.js 16+, backend Spring Boot GraphQL démarré.

    npm install
    npm start

Application : http://localhost:3000. Les appels /graphql sont relayés vers
http://localhost:8085 (clé "proxy" de package.json, à adapter au port du backend).

## Dépendances
@apollo/client 3, graphql, react 18, react-scripts 5, tailwindcss 3, postcss, autoprefixer.

## Fonctionnalités
Création, liste, filtre par type et détails des comptes ; statistiques ;
dépôts et retraits ; historique global ou par compte ; gestion des erreurs.

## Captures d'écran
À ajouter : création d'un compte, liste et détails, transaction, historique, message d'erreur.
