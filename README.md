Certainly! I'll **guide you** step by step as you compose your README.md — working from your assignment requirements and best practices.

Below is a **template** you can use. After each main section, I’ll ask you a short question so you can tweak or add your own words (don’t worry, we’ll do this bit by bit!).

***

# TP Flask – Mini application de gestion de tâches

## Présentation

Cette application Flask permet de gérer une liste de tâches (to-do list). Elle a été réalisée pour pratiquer :
- **Flask** (routes, méthodes HTTP)
- **Jinja** (héritage de templates, boucles et conditions)
- **Formulaires HTML** (ajout, modification, suppression)
- Un peu de **JavaScript** pour améliorer l’interface côté client.

## Structure du projet

```
app.py                  # Application principale Flask
requirements.txt        # Dépendances Python
README.md               # Ce fichier
templates/
    base.html           # Template de base (structure commune)
    index.html          # Page principale (liste des tâches)
static/
    main.js             # JavaScript pour interactions côté client
    style.css           # (Optionnel) Feuilles de style CSS
```

## Installation et lancement

1. Cloner ce dépôt :
   ```
   git clone <votre lien>
   cd <votre-dossier>
   ```

2. Créer et activer un environnement virtuel :
   ```
   python -m venv venv
   venv\Scripts\activate  # Sur Windows
   ```

3. Installer Flask :
   ```
   pip install flask
   ```

4. Lancer l’application :
   ```
   python app.py
   ```
   Puis ouvrir [http://127.0.0.1:5000](http://127.0.0.1:5000) dans le navigateur.

## Fonctionnalités

- **Afficher la liste des tâches**, avec états (en cours/terminée)
- **Ajouter une nouvelle tâche** via formulaire (POST)
- **Marquer une tâche comme terminée**
- **Supprimer une tâche** (optionnel)
- **Filtre de recherche** ou **confirmation avant suppression** ou **validation du formulaire côté client** grâce à JavaScript

***

## Questions de réflexion

### 1. Quelle est la différence entre une requête GET et une requête POST dans le contexte d’un formulaire ?

> Une requête **GET** envoie les données du formulaire dans l’URL (visible, non sécurisée), surtout utilisée pour accéder ou rechercher des informations.  
> Une requête **POST** transmet les données dans le corps de la requête (non visible), adaptée pour créer/modifier des données car elle est plus sécurisée et permet d’envoyer plus de texte.

### 2. À quoi sert `redirect(url_for(...))` dans une application Flask ?

> La fonction `redirect(url_for(...))` permet de rediriger l’utilisateur vers une autre page après une action (comme l’ajout d’une tâche), afin de respecter le motif “Post/Redirect/Get”, éviter les doublons de formulaires, et mettre à jour la vue affichée.

### 3. Expliquez le rôle des blocs et de l’héritage de templates dans Jinja.

> L’héritage de templates avec Jinja permet de définir une structure commune **base.html** (en-tête, pied de page…) puis de **surcharger uniquement les blocs** (comme le contenu de la page) dans d’autres templates (ex: index.html), facilitant la maintenance du site.

### 4. Donnez un exemple où JavaScript côté client est plus adapté que le traitement côté serveur en Python.

> Par exemple, pour **filtrer la liste des tâches en direct** lors de la saisie dans un champ de recherche : JavaScript permet d’afficher instantanément des résultats sans recharger la page ou solliciter le serveur, rendant l’interface plus réactive.

***

**Astuce :**  
Passe en revue chaque section.  
- Veux-tu ajouter une fonctionnalité à “Fonctionnalités” ?  
- Veux-tu compléter une question avec tes propres mots ?  
Dis-moi ce que tu veux personnaliser dans la section ci-dessus, ou demande-moi d’enrichir/résumer une partie à ta façon !
