# Plant Digital Nursery

Site web statique et interactif qui explique, étape par étape, comment réaliser une pépinière et préparer la mise en place d'une culture vivrière. Il a été conçu comme outil pédagogique pour un stand de salon de vulgarisation sur l'agriculture.

## Présentation

Les visiteurs du stand découvrent les 6 étapes de la conduite d'une pépinière grâce à des images, de petits textes explicatifs et des capsules vidéo de 40 secondes maximum.

## Les 6 étapes présentées

N°	Étape	Contenu
1	Choisir et aménager le site	Choix du site, défrichement et nettoyage, protection (clôture, ombrière), désinfection du sol
2	Préparer le substrat	Triage et tamisage, mélange, remplissage des planches ou contenants
3	Réaliser le semis	Sillons ou poquets, mise en terre, recouvrement, plombage, arrosage
4	Entretien des jeunes plants	Ombrage et protection, irrigation de précision, désherbage et suivi sanitaire
5	Sevrage	Ouverture de l'ombrière, réduction de l'arrosage, endurcissement
6	Repiquage	Extraction et tri, mise en place, arrosage de reprise, ombrage temporaire

## Fonctionnalités

•	Page d'accueil simple qui présente le projet et son intérêt.
•	Menu statique avec des liens vers les 6 étapes (cartes image cliquables et frise des étapes).
•	Pages d'étape avec images illustratives, petits textes explicatifs et une capsule vidéo de 40 s maximum (environ 80 % d'images et de vidéo, 20 % de texte).
•	Lien de retour au menu depuis chaque page d'étape.
•	En-tête de navigation présent sur toutes les pages.
•	Animations CSS (survol des cartes et des boutons, transitions).
•	Design adaptatif : la mise en page passe en une colonne sur téléphone.

## Technologies

•	HTML5 avec balises sémantiques (header, nav, main, section, article, footer)
•	CSS3 (flexbox, grid, transitions, media queries)
•	JavaScript pour la manipulation du DOM
•	Aucun framework

## Structure du projet

plant-digital-nursery/
├── index.html              # Page d'accueil
├── menu.html               # Menu des 6 étapes
├── choisir-site.html       # Étape 1
├── preparer-substrat.html  # Étape 2
├── realiser-semis.html     # Étape 3
├── entretien-plants.html   # Étape 4
├── sevrage.html            # Étape 5
├── repiquage.html          # Étape 6
├── css/                    # Un fichier CSS par page (accueil.css, menu.css, ...)
├── js/                     # Scripts JavaScript
├── images/                 # Images illustratives
├── videos/                 # Capsules vidéo des 6 étapes (40 s max)
└── README.md

## Lancer le projet

Aucune installation n'est nécessaire.
1.	Télécharger ou cloner le dépôt
2.	Ouvrir index.html dans un navigateur (double-clic), ou utiliser l'extension Live Server de VS Code.

## Maquette

Maquette réalisée sur Figma : https://www.figma.com/proto/OxyvQpAewJulc7D7ifZg4D/plant-digital-nursery?node-id=0-1&t=gMDrhVOg8brE7lM8-1

## Auteur

•	Nom : Kambou Roméo Xavier
•	GitHub : kambouXavier/plant-digital-nursery
•	Formation : AgriTech Digital Farming School, UM6P | INP-HB
•	Année : 2026
