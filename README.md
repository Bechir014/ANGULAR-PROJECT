# Conf. — conférences et organisateurs

Projet Angular 21 réalisé dans le cadre de l’atelier « Les organisateurs des conférences ».

![Aperçu du nouvel atelier](docs/capture-workshop-home.png)

## Fonctionnalités

- modèle `Organizer` avec identifiant, nom, email, photo et université ;
- composant `OrganizerList` affiché sous forme de cards responsives ;
- compteur dynamique du nombre d’organisateurs ;
- emails cliquables avec des liens `mailto:` ;
- modèle `Conference` contenant une liste d’organisateurs ;
- affichage des organisateurs avec un `@for` imbriqué ;
- état `@empty` avec le message « Aucun organisateur » ;
- gestion des places disponibles et participation ;
- interface responsive basée sur Bootstrap 5.

## Démarrage

```bash
npm install
npm start
```

Ouvrir ensuite `http://localhost:4200`.

## Structure principale

```text
src/app/
├── components/organizer-list/
├── data/organizers.ts
├── models/conference.ts
├── models/organizer.ts
└── pages/home/
```

Les images locales se trouvent dans `public/images/` et les captures de remise dans `docs/`.

## Vérification

```bash
npm run build
```
