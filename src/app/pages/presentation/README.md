# Composant Présentation

Ce composant permet aux utilisateurs de parcourir et télécharger des modèles de présentation PowerPoint.

## Fonctionnalités

### Prévisualisation
- **Bouton "Prévisualiser"** : Ouvre un modal avec une vue détaillée du modèle
- **Aperçu rapide** : Bouton overlay sur l'image pour un accès rapide
- **Informations détaillées** : Affiche la description, le type, le nombre de diapositives, la taille du fichier et la date de mise à jour
- **Liste des fonctionnalités** : Présente les caractéristiques du modèle

### Téléchargement
- **Bouton "Télécharger"** : Télécharge le fichier PowerPoint (.pptx)
- **Notification** : Affiche une notification de confirmation du téléchargement
- **Nom de fichier** : Le fichier est téléchargé avec le nom du modèle

### Filtrage
- **Filtre par type** : Permet de filtrer les modèles par catégorie (Business, Éducation, Marketing, Technologie, Général)

## Structure des données

### PresentationTemplate
```typescript
interface PresentationTemplate {
  id: number;
  name: string;
  type: PresentationType;
  coverImage: string;
  description: string;
  downloadUrl: string;
  previewUrl: string;
  slides: number;
  fileSize: string;
  lastUpdated: string;
}
```

## Fichiers requis

Les fichiers PowerPoint doivent être placés dans `src/assets/presentations/` :
- `modern-business.pptx`
- `education.pptx`
- `tech.pptx`
- `marketing.pptx`
- `general.pptx`

## Utilisation

1. **Prévisualiser un modèle** : Cliquez sur "Prévisualiser" ou "Aperçu rapide"
2. **Télécharger un modèle** : Cliquez sur "Télécharger" ou "Télécharger maintenant" dans le modal
3. **Filtrer les modèles** : Utilisez le sélecteur de type en haut de la page

## Styles

Le composant utilise des animations CSS pour :
- L'ouverture/fermeture du modal
- Les notifications de téléchargement
- Les effets de survol sur les cartes de modèles 