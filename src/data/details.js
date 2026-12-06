// Context, objectives, skills, results and future improvements, in both languages.
export const details = {
  unique: [
    [
      "J’ai repris de ma propre initiative un site de salons de coiffure réalisé avec Bootstrap pour le reconstruire avec React.",
      "I took the initiative to rebuild a hair salon website originally made with Bootstrap, using React.",
    ],
    [
      "Organiser les prestations, les salons et la galerie en pages accessibles sur mobile et sur ordinateur, avec une navigation commune.",
      "Organise services, locations and the gallery into pages that work on mobile and desktop, with shared navigation.",
    ],
    [
      "J’ai créé des composants réutilisables, défini les routes avec React Router et travaillé la navigation clavier dans la galerie. J’ai optimisé les images WebP et prévu des variantes selon la taille de l’écran.",
      "I built reusable components, set up routes with React Router and worked on keyboard navigation in the gallery. I optimised WebP images and prepared variants for different screen sizes.",
    ],
    [
      "La refonte a été publiée sur GitHub Pages. L’audit en ligne du 29 novembre 2026 est présenté ci-dessous ; le mode appareil n’est pas visible sur la capture.",
      "The redesign was published on GitHub Pages. The live audit from 29 November 2026 is shown below. The device mode is not visible in the screenshot.",
    ],
    [
      "Le formulaire de rendez-vous reste une démonstration. La suite serait de le connecter à un service, puis de tester la réception et les cas d’erreur.",
      "The appointment form is a demo. The next step would be to connect a service and test delivery and error handling.",
    ],
  ],
  kasa: [
    [
      "Dans ce projet OpenClassrooms, j’ai construit l’interface d’une application de location entre particuliers à partir de données JSON.",
      "For this OpenClassrooms project, I built the interface of a peer-to-peer accommodation application using JSON data.",
    ],
    [
      "Créer une application monopage responsive, avec un catalogue, une fiche par logement et une page d’erreur pour les adresses inconnues.",
      "Build a responsive single-page application with a catalogue, a detail page for each listing and a custom error page for unknown addresses.",
    ],
    [
      "J’ai utilisé les props pour transmettre les données et useParams pour retrouver le logement demandé. Avec useState, j’ai géré l’index du diaporama et l’ouverture de chaque panneau Collapse indépendamment.",
      "I used props to pass data and useParams to find the requested listing. With useState, I managed the slideshow index and kept each Collapse panel’s open state independent.",
    ],
    [
      "Les fiches proposent un diaporama circulaire et des panneaux indépendants. Les images WebP et les polices locales réduisent la dépendance à des ressources externes. Les captures Lighthouse montrent deux résultats distincts, sans mode appareil vérifiable.",
      "The listings feature a looping slideshow and independent panels. WebP images and local fonts reduce reliance on external resources. The Lighthouse screenshots show two distinct results, with no verifiable device mode.",
    ],
    [
      "Ajouter des tests pour le bouclage du diaporama, l’ouverture des panneaux au clavier et la gestion des identifiants invalides.",
      "Add tests for slideshow wraparound, keyboard operation of the panels and invalid listing IDs.",
    ],
  ],
  ohmyfood: [
    [
      "J’ai intégré un site de découverte de restaurants et de menus à partir de maquettes fournies dans le cadre de la formation.",
      "I implemented a restaurant and menu discovery website from designs supplied during my training.",
    ],
    [
      "Partir de la mise en page mobile, l’adapter aux écrans plus larges et réaliser les interactions en CSS.",
      "Start with the mobile layout, adapt it to larger screens and implement interactions in CSS.",
    ],
    [
      "J’ai structuré les styles avec Sass et utilisé les transitions et animations CSS pour le chargement, les cœurs favoris et la sélection des plats.",
      "I organised styles with Sass and used CSS transitions and animations for the loader, favourite hearts and dish selection.",
    ],
    [
      "Les menus s’adaptent à l’écran et les interactions présentées fonctionnent sans JavaScript. Les images responsive et les icônes SVG locales participent à l’optimisation des ressources.",
      "The menus adapt to the screen, and the showcased interactions work without JavaScript. Responsive images and local SVG icons help optimise asset delivery.",
    ],
    [
      "Approfondir les contrôles clavier et les préférences de mouvement réduit, puis étudier un véritable parcours de commande.",
      "Expand keyboard and reduced-motion checks, then explore a real ordering flow.",
    ],
  ],
  booki: [
    [
      "Booki est un exercice d’intégration de maquettes pour une interface de recherche d’hébergements et d’activités.",
      "Booki is a design implementation exercise for an accommodation and activity search interface.",
    ],
    [
      "Respecter les maquettes et adapter les grilles, la navigation et les cartes aux formats ordinateur, tablette et mobile.",
      "Follow the designs and adapt the grids, navigation and cards for desktop, tablet and mobile.",
    ],
    [
      "J’ai structuré le contenu en HTML5 sémantique et utilisé CSS3 et Flexbox pour aligner les éléments. La validation HTML et CSS faisait partie de la démarche.",
      "I structured the content with semantic HTML5 and used CSS3 and Flexbox to align elements. HTML and CSS validation was part of the process.",
    ],
    [
      "La page présente les différentes catégories d’hébergements et d’activités dans une mise en page responsive. Ce projet a posé les bases de ma pratique de l’intégration web.",
      "The page presents different categories of accommodation and activities in a responsive layout. This project laid the foundation for my web integration skills.",
    ],
    [
      "Relier la recherche et les filtres à des données réelles et tester la navigation sur davantage de tailles d’écran.",
      "Connect the search and filters to real data and test navigation across more screen sizes.",
    ],
  ],
  "print-it": [
    [
      "Print It est un site vitrine pour une imprimerie. Le projet portait sur l’interactivité de sa bannière.",
      "Print It is a promotional website for a printing business. The project focused on making its banner interactive.",
    ],
    [
      "Faire défiler les visuels dans les deux sens et synchroniser le texte et l’indicateur de la diapositive active.",
      "Cycle through images in both directions and synchronise the text and active slide indicator.",
    ],
    [
      "J’ai stocké les diapositives dans un tableau, utilisé des écouteurs d’événements pour les flèches et manipulé le DOM pour actualiser l’image, le texte et les points. Des conditions gèrent les limites de l’index.",
      "I stored the slides in an array, used event listeners for the arrows and updated the image, text and indicators through the DOM. Conditional logic handles the index boundaries.",
    ],
    [
      "Le carrousel revient au début ou à la fin selon le sens de navigation. C’était ma première mise en pratique de JavaScript pour une interaction complète.",
      "The carousel wraps from last to first and from first to last. It was my first complete interaction implemented in JavaScript.",
    ],
    [
      "Vérifier les contrôles au clavier et automatiser les tests des deux cas de bouclage.",
      "Verify keyboard controls and automate tests for wraparound in both directions.",
    ],
  ],
  "sophie-bluel": [
    [
      "Ce portfolio d’architecte d’intérieur associe une galerie publique à une interface de gestion des réalisations.",
      "This interior designer portfolio combines a public gallery with an interface for managing projects.",
    ],
    [
      "Afficher les projets à partir d’une API REST, filtrer la galerie par catégorie et permettre l’ajout ou la suppression de projets après connexion.",
      "Load projects from a REST API, filter the gallery by category and allow projects to be added or deleted after signing in.",
    ],
    [
      "J’ai utilisé Fetch et la manipulation du DOM pour actualiser la galerie. L’interface de gestion s’ouvre dans une modale. Les requêtes d’administration utilisent un jeton et l’envoi des images repose sur FormData.",
      "I used Fetch and DOM manipulation to update the gallery. The management interface opens in a modal. Administrative requests use a token and image uploads use FormData.",
    ],
    [
      "Le front-end communique avec un backend Node.js et Express pour la galerie et la gestion des projets. La démonstration complète nécessite ce backend ; son déploiement public reste à confirmer.",
      "The front end communicates with a Node.js and Express backend for the gallery and project management. The full demo requires that backend, whose public deployment is unconfirmed.",
    ],
    [
      "Améliorer les retours d’erreur de l’API et tester l’authentification et l’envoi d’images dans un environnement de démonstration.",
      "Improve API error feedback and test authentication and image uploads in a demo environment.",
    ],
  ],
  "riding-cities": [
    [
      "Riding Cities présente une association de skateboard, sa mission et ses activités.",
      "Riding Cities presents a skateboarding association, its mission and its activities.",
    ],
    [
      "Organiser les contenus et visuels fournis dans une structure claire qui reste lisible sur différentes tailles d’écran.",
      "Organise the supplied content and images in a clear structure that remains readable across screen sizes.",
    ],
    [
      "J’ai structuré les informations avec des sections et des titres HTML sémantiques, puis utilisé CSS pour adapter leur disposition aux écrans étroits.",
      "I used semantic HTML sections and headings to structure the information, then adapted the layout for narrower screens with CSS.",
    ],
    [
      "Les missions s’affichent en colonnes sur les grands écrans et s’empilent sur mobile. Le projet m’a appris à hiérarchiser le contenu avant de le mettre en forme.",
      "The mission statements appear in columns on larger screens and stack on mobile. The project taught me to establish a content hierarchy before styling it.",
    ],
    [
      "Vérifier la navigation au clavier et le confort de lecture avec un zoom élevé.",
      "Check keyboard navigation and readability at high zoom.",
    ],
  ],
  nina: [
    [
      "J’ai audité un portfolio photographique existant pour repérer les éléments qui pénalisaient le référencement, l’accessibilité et le chargement.",
      "I audited an existing photography portfolio to identify issues affecting search visibility, accessibility and loading.",
    ],
    [
      "Réduire le coût de chargement des photos et améliorer la structure des contenus tout en conservant la présentation du portfolio.",
      "Reduce the cost of loading photos and improve the content structure while preserving the portfolio’s presentation.",
    ],
    [
      "J’ai utilisé Lighthouse pour orienter l’analyse, travaillé la compression et les variantes responsive des images, revu le balisage sémantique et enrichi les métadonnées et les données structurées.",
      "I used Lighthouse to guide the analysis, worked on image compression and responsive variants, reviewed semantic markup and improved metadata and structured data.",
    ],
    [
      "Le travail a porté sur les ressources Bootstrap, les polices locales et la structure des pages. La mise en ligne de la version optimisée et ses résultats finaux restent à vérifier.",
      "The work addressed Bootstrap assets, local fonts and document structure. Deployment of the optimised version and its final results still need verification.",
    ],
    [
      "Identifier la version publique à jour, puis comparer les audits dans les mêmes conditions avant de publier des chiffres.",
      "Identify the up-to-date public version, then compare audits under the same conditions before publishing any scores.",
    ],
  ],
  "724events": [
    [
      "J’ai travaillé sur une application événementielle React existante qui présentait des anomalies dans plusieurs parcours.",
      "I worked on an existing React events application with bugs across several user flows.",
    ],
    [
      "Reproduire les anomalies, isoler leur origine et valider les corrections à l’aide du cahier de recette.",
      "Reproduce the bugs, isolate their causes and validate fixes against the acceptance test plan.",
    ],
    [
      "J’ai utilisé React DevTools pour inspecter les composants et leur état. Jest et React Testing Library ont servi à tester le comportement des composants et les interactions.",
      "I used React DevTools to inspect components and state. Jest and React Testing Library were used to test component behaviour and interactions.",
    ],
    [
      "Les corrections ont porté sur les filtres par catégorie, la pagination, le diaporama et l’affichage des dates. Le cahier de recette documente les scénarios fonctionnels.",
      "Fixes covered category filters, pagination, the slideshow and date formatting. The acceptance test plan documents the functional scenarios.",
    ],
    [
      "Relancer la suite complète pour établir le bilan des tests, puis confirmer le dépôt et la démonstration avant d’ajouter des liens.",
      "Rerun the full suite to establish the test results, then confirm the repository and demo before adding links.",
    ],
  ],
}
