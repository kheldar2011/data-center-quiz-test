# Data Center Master — Jeu de quiz de formation

Application web locale (100 % statique, aucune dépendance) : jeu d'apprentissage sur les data centers, basé sur le support de formation « Data Centers : des enjeux à l'ère de l'IA — Formation PMO · Octobre 2026 » (44 slides).

## Lancer l'application

```bash
cd data-center-quiz-test
python3 -m http.server 8080
```

Puis ouvrir http://localhost:8080 dans un navigateur.

> Double-cliquer `index.html` fonctionne aussi, mais le serveur local est recommandé.

## Modes de jeu

| Mode | Contenu |
|---|---|
| Partie 1 · Enjeux & équipements | 3 circuits (alimentation, refroidissement, IT), Tiers, PUE, WUE |
| Partie 2 · Acteurs & PMO | Écosystème, constructeurs, modèle OSI, gouvernance, jalons |
| Partie 3 · L'ère de l'IA | Densité, GB200 NVL72, 800 VDC, liquide, feuille de route NVIDIA |
| Marathon | 10 questions mélangées, toutes parties |
| Vrai ou Faux | 28 affirmations pour débusquer les idées fausses |
| Défi acronymes | 59 sigles du glossaire (choix générés aléatoirement) |
| Flashcards | 27 cartes de révision à retourner |
| Glossaire | Consultation et recherche dans tous les acronymes |

## Contenu pédagogique

- 86 questions à choix multiples (avec explication + référence à la slide source)
- 28 questions vrai/faux
- 27 flashcards de révision
- 59 acronymes

## Fonctionnalités

- Score, séries de bonnes réponses (🔥 bonus dès 3 d'affilée)
- Correction immédiate avec explication et slide de référence
- Bilan de fin de partie avec revue des erreurs
- Progression sauvegardée localement (`localStorage`) : questions répondues, précision, meilleure série, meilleurs scores par mode
- Raccourcis clavier : `1`–`4` pour répondre, `Entrée` pour passer, `Espace` pour retourner une flashcard
- Responsive (mobile inclus)

## Structure

```
index.html        Interface
css/style.css     Styles (thème sombre « data center »)
js/data.js        Base de questions issue des 44 slides
js/app.js         Logique du jeu
```

Aucune donnée ne quitte votre machine.
