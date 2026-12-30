# Ma liste de lecture – React et Redux Toolkit

Application React pour gérer une liste de livres : ajouter un livre, le marquer comme lu ou non lu, et le supprimer. L'état de l'application est géré avec Redux Toolkit. Projet réalisé dans le cadre de ma formation en Développement Digital, option Full Stack, à la CMC.

![Capture d'écran de l'application](screenshot.png)

## Fonctionnalités

- Ajouter un livre (un titre vide est refusé)
- Marquer un livre comme lu ou non lu
- Supprimer un livre
- Voir le nombre total de livres, de livres lus et non lus, mis à jour automatiquement

## Technologies

- React 19
- Redux Toolkit (`createSlice`, `configureStore`)
- React Redux (`useSelector`, `useDispatch`)
- Vite

## Structure du code

| Fichier | Rôle |
|---|---|
| `src/store/booksSlice.js` | État initial et actions : `addBook`, `deleteBook`, `toggleBook` |
| `src/store/store.js` | Configuration du store |
| `src/components/BookForm.jsx` | Formulaire d'ajout |
| `src/components/BookList.jsx` | Liste des livres et boutons |
| `src/components/Stats.jsx` | Statistiques |

## Installation

Prérequis : Node.js et npm.

```bash
git clone https://github.com/HajarAl1/redux-toolkit-book-list.git
cd redux-toolkit-book-list
npm install
npm run dev
```

Ouvrir ensuite l'adresse affichée dans le terminal (par défaut http://localhost:5173).

## Limites et améliorations possibles

Les données sont gardées en mémoire : la liste de départ revient quand la page est actualisée. Prochaines étapes possibles :

- Enregistrer les livres avec `localStorage` ou une API
- Modifier le titre d'un livre
- Filtrer les livres lus et non lus

## Auteure

Hajar Alahyane – [github.com/HajarAl1](https://github.com/HajarAl1)
