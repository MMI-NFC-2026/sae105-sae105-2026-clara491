# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
09/12 - Aucune modification faites.
10/12 - Modifications des partenaires, video, plan d'acces.
11/12 - Aucune modification.
## Le HTML
09/12 - Mise en place des bases.
10/12 - Correction. 
11/12 - Correction.
## Le CSS
09/12 - Prise de retard sur le html et pas encore de css.
10/12 - Mise en place du code css + caroussel.(Encore probleme a regler coter font)
11/12 - Correction et font intégré.
## Le défi de ma charte
10/12 - Charte « Ludique » : micro-interactions. Cartes de jeu inclinées (rotate) qui se redressent au survol avec une transition, et étapes « Emprunter, comment ça marche ? » numérotées avec counter() au lieu de chiffres écrits en dur.
10/12 - Inclinaison alternée d'une carte à l'autre grâce à une variable CSS (--inclinaison) changée avec :nth-child, pour faire « cartes posées sur la table ».
11/12 - Difficulté : les cartes ne se redressaient qu'à la souris. Ajout de :focus-within pour qu'elles se redressent aussi quand on arrive dessus au clavier.
## L’accessibilité
 10/12 - Piège du défi : les cartes penchées et animées peuvent gêner les personnes sensibles au mouvement. Avec prefers-reduced-motion, les animations sont coupées et les cartes remises droites.
10/12 - Les étapes sont dans un <ol> : la numérotation reste lue par les lecteurs d'écran, et le chiffre décoratif du counter() est masqué pour eux (content: counter(etape) / "").
11/12 - Menu : aria-expanded et aria-label mis à jour en JS, la touche Échap ferme le menu, et la page courante est signalée par la couleur ET le soulignement (pas la couleur seule).
11/12 - Images avec un texte alternatif (alt), icônes décoratives en alt="" + aria-hidden, boutons du carrousel et de la visionneuse de 44 px minimum avec un nom lisible (aria-label), focus visible partout.
## Le poids des pages
09/12 - JPG transformé en webp.
10/12 - JPG partenaires en webp + compression du fichier video.
11/12 - Test 
## Le JavaScript
11/12 - js créé. 
## L’IA
09/12 - Utilisisation de l'IA pour reprendre le code de l'index sur les autres pages adaptés pour ses pages & amelioration du code pour certains problemes rencontrer lors de la visualisation.  
10/12 - Utilisation de l'IA pour des correction faites et amelioration sur le css et quelques corrections faites sur des problemes dans le fonctionnement html.
11/12 - Utilisisation de l'IA pour correction et verification du respect des regles. 