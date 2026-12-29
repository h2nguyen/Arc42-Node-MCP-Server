/**
 * French Templates
 *
 * Contains all arc42 section templates in French.
 * Based on the official arc42 French template from vendor/arc42-template/FR/.
 *
 * @module templates/locales/fr/templates
 */

import type { Arc42Section } from '../../../types.js';

/**
 * Get the French template for a specific section
 */
export function getTemplate(section: Arc42Section): string {
  const templates: Record<Arc42Section, () => string> = {
    '01_introduction_and_goals': getIntroductionAndGoalsTemplate,
    '02_architecture_constraints': getArchitectureConstraintsTemplate,
    '03_context_and_scope': getContextAndScopeTemplate,
    '04_solution_strategy': getSolutionStrategyTemplate,
    '05_building_block_view': getBuildingBlockViewTemplate,
    '06_runtime_view': getRuntimeViewTemplate,
    '07_deployment_view': getDeploymentViewTemplate,
    '08_concepts': getConceptsTemplate,
    '09_architecture_decisions': getArchitectureDecisionsTemplate,
    '10_quality_requirements': getQualityRequirementsTemplate,
    '11_technical_risks': getTechnicalRisksTemplate,
    '12_glossary': getGlossaryTemplate
  };

  return templates[section]();
}

function getIntroductionAndGoalsTemplate(): string {
  return `# 1. Introduction et Objectifs

## Aperçu des spécifications

**Objectif** : Décrit les spécifications importantes et les facteurs déterminants que les architectes logiciels et l'équipe de développement doivent prendre en compte.

### Spécifications clés

<!-- Listez les 3 à 5 principales exigences fonctionnelles -->

| ID | Spécification | Priorité |
|----|---------------|----------|
| SPEC-1 | [Brève description] | Haute |
| SPEC-2 | [Brève description] | Moyenne |

### Caractéristiques essentielles

<!-- Caractéristiques essentielles du système -->

- Caractéristique 1 : [Description]
- Caractéristique 2 : [Description]

## Objectifs de Qualité

**Objectif** : Définir les 3 à 5 principaux objectifs de qualité pour l'architecture dont la réalisation est de la plus haute importance pour les principales parties prenantes.

<!-- Basé sur la norme ISO 25010:2023, priorisez les qualités telles que : -->
<!-- Performance, Sécurité, Fiabilité, Maintenabilité, Utilisabilité, etc. -->

| Priorité | Objectif de qualité | Motivation |
|----------|---------------------|------------|
| 1 | [ex. Performance] | [Pourquoi c'est critique] |
| 2 | [ex. Sécurité] | [Pourquoi c'est critique] |
| 3 | [ex. Maintenabilité] | [Pourquoi c'est critique] |

## Parties prenantes

**Objectif** : Identifier toutes les personnes qui doivent connaître l'architecture.

Indiquez ce dont chacune a besoin dans cette documentation. Ne répétez pas ses exigences envers le système.

| Rôle/Nom | Contact | Attentes |
|----------|---------|----------|
| Product Owner | [Nom/Email] | [p. ex. aperçu des exigences et objectifs de qualité (section 1)] |
| Équipe de développement | [Nom de l'équipe] | [p. ex. blocs de construction et scénarios d'exécution (sections 5 et 6)] |
| Opérations | [Équipe/Personne] | [p. ex. vue de déploiement et concepts de supervision et de journalisation (sections 7 et 8)] |
| Direction | [Nom/Email] | [p. ex. raisons des décisions et risques (sections 9 et 11)] |

**Informations supplémentaires**

Voir [Introduction et Objectifs](https://docs.arc42.org/section-1/) dans la documentation arc42.
`;
}

function getArchitectureConstraintsTemplate(): string {
  return `# 2. Contraintes d'Architecture

**Objectif** : Documenter toute spécification qui limite la liberté des architectes dans leurs décisions de conception et de mise en œuvre.

## Contraintes techniques

| Contrainte | Explication |
|------------|-------------|
| [ex. Doit fonctionner sous Linux] | [Pourquoi cette contrainte existe] |
| [ex. Java 17 minimum] | [Exigence organisationnelle] |

## Contraintes organisationnelles

| Contrainte | Explication |
|------------|-------------|
| [ex. Taille de l'équipe : 5 développeurs] | [Impact sur l'architecture] |
| [ex. Délai : 6 mois] | [Contraintes de livraison] |

## Conventions

| Convention | Explication |
|------------|-------------|
| [ex. Style de code : Google Java Style] | [Lien vers le guide de style] |
| [ex. Documentation : arc42] | [Exigences de documentation] |

**Informations supplémentaires**

Voir [Contraintes d'Architecture](https://docs.arc42.org/section-2/) dans la documentation arc42.
`;
}

function getContextAndScopeTemplate(): string {
  return `# 3. Contexte et périmètre

**Objectif** : Délimiter votre système de ses partenaires de communication (systèmes voisins et utilisateurs).

## Contexte métier

**Objectif** : Spécifier tous les partenaires de communication (utilisateurs, systèmes informatiques, ...) avec des explications sur les entrées et sorties spécifiques au domaine.

<!-- Ajoutez un diagramme de contexte ici (PlantUML, Mermaid, ou image) -->

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Context.puml

Person(user, "Utilisateur", "Utilisateur du système")
System(system, "Votre Système", "Description")
System_Ext(external, "Système Externe", "Description")

Rel(user, system, "Utilise")
Rel(system, external, "Appelle")
@enduml
\`\`\`

| Partenaire | Entrée | Sortie |
|------------|--------|--------|
| [Nom utilisateur/système] | [Ce qu'ils envoient] | [Ce qu'ils reçoivent] |

## Contexte Technique

**Objectif** : Spécifier les canaux et protocoles techniques entre le système et son contexte.

<!-- Infrastructure technique avec protocoles -->

| Partenaire | Canal | Protocole |
|------------|-------|-----------|
| [Nom du système] | [ex. API REST] | [ex. HTTPS, JSON] |
| [Nom du système] | [ex. File de messages] | [ex. AMQP] |

**Informations supplémentaires**

Voir [Contexte et périmètre](https://docs.arc42.org/section-3/) dans la documentation arc42.
`;
}

function getSolutionStrategyTemplate(): string {
  return `# 4. Stratégie de solution

**Objectif** : Résumé des décisions fondamentales et des stratégies de solution qui façonnent l'architecture.

## Décisions technologiques

| Décision | Choix | Justification |
|----------|-------|---------------|
| Langage de programmation | [ex. TypeScript] | [Pourquoi ce choix] |
| Framework | [ex. NestJS] | [Pourquoi ce choix] |
| Base de données | [ex. PostgreSQL] | [Pourquoi ce choix] |

## Décomposition de haut niveau

Décrivez la structure de haut niveau :

- [ex. Architecture en couches]
- [ex. Microservices]
- [ex. Architecture événementielle]

## Stratégies d'atteinte des objectifs de qualité

| Objectif de qualité | Stratégie d'atteinte |
|---------------------|----------------------|
| [Performance] | [ex. Cache, traitement asynchrone] |
| [Sécurité] | [ex. OAuth2, chiffrement au repos] |
| [Maintenabilité] | [ex. Architecture propre, tests complets] |

**Informations supplémentaires**

Voir [Stratégie de solution](https://docs.arc42.org/section-4/) dans la documentation arc42.
`;
}

function getBuildingBlockViewTemplate(): string {
  return `# 5. Vue en Briques

**Objectif** : Décomposition statique du système en briques avec leurs dépendances.

## Niveau 1 : Système global Boîte blanche

**Objectif** : La description en boîte blanche montre la structure interne du système global.

### Description Boîte blanche

<!-- Ajoutez un diagramme de composants ici -->

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Container.puml

Container(web, "Application Web", "React", "Interface utilisateur")
Container(api, "Serveur API", "Node.js", "Logique métier")
ContainerDb(db, "Base de données", "PostgreSQL", "Stockage de données")

Rel(web, api, "Appelle", "REST/JSON")
Rel(api, db, "Lit/Écrit", "SQL")
@enduml
\`\`\`

### Briques contenues

| Brique | Description |
|--------|-------------|
| [Composant A] | [Responsabilité et objectif] |
| [Composant B] | [Responsabilité et objectif] |

## Niveau 2 : [Nom du sous-système]

**Objectif** : Décomposer les composants principaux en briques plus petites.

### Boîte blanche [Composant A]

<!-- Décrivez la structure interne du Composant A -->

| Brique | Description |
|--------|-------------|
| [Sous-composant A.1] | [Responsabilité] |
| [Sous-composant A.2] | [Responsabilité] |

**Informations supplémentaires**

Voir [Vue en Briques](https://docs.arc42.org/section-5/) dans la documentation arc42.
`;
}

function getRuntimeViewTemplate(): string {
  return `# 6. Vue Exécution

**Objectif** : Documenter le comportement et les interactions des briques pendant l'exécution.

## Scénario 1 : [ex. Connexion utilisateur]

<!-- Décrivez le comportement à l'exécution pour un scénario clé -->

\`\`\`plantuml
@startuml
actor Utilisateur
participant "Application Web" as Web
participant "Serveur API" as API
participant "Service Auth" as Auth
database "Base Utilisateurs" as DB

Utilisateur -> Web: Saisir identifiants
Web -> API: POST /auth/login
API -> Auth: Valider identifiants
Auth -> DB: Requête utilisateur
DB --> Auth: Données utilisateur
Auth --> API: Token JWT
API --> Web: Succès + token
Web --> Utilisateur: Tableau de bord
@enduml
\`\`\`

### Description

1. L'utilisateur saisit ses identifiants dans l'application web
2. L'application web envoie une requête de connexion au serveur API
3. L'API valide les identifiants auprès du service d'authentification
4. En cas de succès, un token JWT est retourné

## Scénario 2 : [ex. Traitement de données]

<!-- Documentez un autre scénario d'exécution important -->

### Description

_[Décrivez les étapes et les interactions]_

**Informations supplémentaires**

Voir [Vue Exécution](https://docs.arc42.org/section-6/) dans la documentation arc42.
`;
}

function getDeploymentViewTemplate(): string {
  return `# 7. Vue Déploiement

**Objectif** : Infrastructure technique avec environnements, ordinateurs, processeurs, topologies.

## Infrastructure Niveau 1

**Objectif** : Aperçu de l'infrastructure de déploiement.

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Deployment.puml

Deployment_Node(cloud, "Fournisseur Cloud", "AWS/Azure/GCP") {
    Deployment_Node(web_tier, "Niveau Web") {
        Container(web, "Serveur Web", "nginx", "Fichiers statiques + proxy inverse")
    }
    Deployment_Node(app_tier, "Niveau Application") {
        Container(api, "Serveur API", "Node.js", "Logique métier")
    }
    Deployment_Node(data_tier, "Niveau Données") {
        ContainerDb(db, "Base de données", "PostgreSQL", "Stockage principal")
    }
}
@enduml
\`\`\`

### Motivation

_[Pourquoi cette architecture de déploiement a été choisie]_

### Caractéristiques de qualité et de performance

_[Comment ce déploiement soutient les objectifs de qualité]_

### Correspondance des briques vis à vis de l'infrastructure

_[Quelle brique s'exécute sur quel élément de l'infrastructure]_

## Infrastructure Niveau 2

**Objectif** : Vue détaillée des nœuds de déploiement spécifiques.

### [Nom du nœud]

| Aspect | Description |
|--------|-------------|
| Matériel | [ex. 4 vCPU, 16 Go RAM] |
| Logiciel | [ex. Ubuntu 22.04, Docker 24.x] |
| Réseau | [ex. VPC, groupes de sécurité] |

**Informations supplémentaires**

Voir [Vue Déploiement](https://docs.arc42.org/section-7/) dans la documentation arc42.
`;
}

function getConceptsTemplate(): string {
  return `# 8. Concepts transversaux

**Objectif** : Réglementations générales et idées de solutions pertinentes dans plusieurs briques.

## Modèle de domaine

<!-- Concepts de domaine principaux et leurs relations -->

\`\`\`plantuml
@startuml
class Utilisateur {
  +id: UUID
  +email: String
  +nom: String
}
class Commande {
  +id: UUID
  +statut: StatutCommande
  +dateCreation: DateTime
}
Utilisateur "1" -- "*" Commande : passe
@enduml
\`\`\`

## Concept de sécurité

### Authentification

_[Décrivez l'approche d'authentification : JWT, OAuth2, etc.]_

### Autorisation

_[Décrivez l'approche d'autorisation : RBAC, ABAC, etc.]_

## Gestion des erreurs

_[Décrivez comment les erreurs sont gérées dans tout le système]_

- [ex. Gestionnaire d'erreurs global]
- [ex. Réponses d'erreur structurées]
- [ex. Stratégie de journalisation des erreurs]

## Journalisation et surveillance

| Aspect | Approche |
|--------|----------|
| Journalisation | [ex. Logs JSON structurés, pile ELK] |
| Métriques | [ex. Prometheus, Grafana] |
| Traçage | [ex. OpenTelemetry, Jaeger] |

## Stratégie de test

| Type | Portée | Couverture cible |
|------|--------|------------------|
| Tests unitaires | Fonctions/classes individuelles | 80% |
| Tests d'intégration | Interactions de composants | Chemins clés |
| Tests E2E | Parcours utilisateur complets | Flux critiques |

**Informations supplémentaires**

Voir [Concepts transversaux](https://docs.arc42.org/section-8/) dans la documentation arc42.
`;
}

function getArchitectureDecisionsTemplate(): string {
  return `# 9. Décisions d'architecture

**Objectif** : Documenter les décisions architecturales importantes, coûteuses, à grande échelle ou risquées.

## ADR-001 : [Titre de la décision]

### Statut

_[Proposé | Accepté | Obsolète | Remplacé]_

### Contexte

_[Décrivez le problème motivant cette décision]_

### Décision

_[Décrivez la décision qui a été prise]_

### Conséquences

**Positives :**

- [Avantage 1]
- [Avantage 2]

**Négatives :**

- [Inconvénient 1]
- [Inconvénient 2]

### Alternatives considérées

| Alternative | Avantages | Inconvénients |
|-------------|-----------|---------------|
| [Option A] | [Bénéfices] | [Désavantages] |
| [Option B] | [Bénéfices] | [Désavantages] |

---

## ADR-002 : [Titre de la décision]

<!-- Utilisez le même modèle pour les décisions supplémentaires -->

**Informations supplémentaires**

Voir [Décisions d'architecture](https://docs.arc42.org/section-9/) dans la documentation arc42.
`;
}

function getQualityRequirementsTemplate(): string {
  return `# 10. Critères de qualité

**Objectif** : Exigences de qualité concrètes avec des scénarios pour l'évaluation.

## Exigences de qualité - Vue d'ensemble

<!-- Représentation visuelle des objectifs de qualité et de leurs raffinements -->

\`\`\`plantuml
@startmindmap
* Qualité
** Performance
*** Temps de réponse
*** Débit
** Sécurité
*** Authentification
*** Autorisation
** Maintenabilité
*** Modularité
*** Testabilité
@endmindmap
\`\`\`

## Scénarios Qualité

### Scénarios de performance

| ID | Scénario | Réponse attendue | Priorité |
|----|----------|------------------|----------|
| PERF-1 | L'utilisateur demande le tableau de bord en charge normale | < 200ms | Haute |
| PERF-2 | Le système gère 1000 utilisateurs simultanés | Pas de dégradation | Moyenne |

### Scénarios de sécurité

| ID | Scénario | Comportement attendu | Priorité |
|----|----------|----------------------|----------|
| SEC-1 | Tentative de connexion invalide | Verrouillage du compte après 5 tentatives | Haute |
| SEC-2 | Accès API non autorisé | Réponse 401, audit enregistré | Haute |

### Scénarios de maintenabilité

| ID | Scénario | Effort attendu | Priorité |
|----|----------|----------------|----------|
| MAINT-1 | Ajouter un nouveau type d'entité | < 2 jours de développement | Moyenne |
| MAINT-2 | Mettre à jour une version de dépendance | < 4 heures tests inclus | Moyenne |

**Informations supplémentaires**

Voir [Critères de qualité](https://docs.arc42.org/section-10/) dans la documentation arc42.
`;
}

function getTechnicalRisksTemplate(): string {
  return `# 11. Risques et Dettes techniques

**Objectif** : Identifier et suivre les risques techniques connus et les dettes techniques accumulées.

## Risques techniques

| Risque | Description | Probabilité | Atténuation |
|--------|-------------|-------------|-------------|
| [ex. Défaillance API tierce] | [Service externe dont nous dépendons] | Moyenne | [Circuit breaker, solution de repli] |
| [ex. Perte de données] | [Corruption de base de données] | Faible | [Sauvegardes, réplication] |

## Dettes techniques

| Élément | Description | Impact | Priorité |
|---------|-------------|--------|----------|
| [ex. Authentification legacy] | [Ancien système auth à remplacer] | Élevé | Moyenne |
| [ex. Tests manquants] | [Couverture sous la cible dans module X] | Moyen | Faible |

## Surveillance des risques

_[Décrivez comment les risques sont surveillés et revus]_

- [ex. Réunions hebdomadaires de revue des risques]
- [ex. Alertes de surveillance automatisées]

**Informations supplémentaires**

Voir [Risques et Dettes techniques](https://docs.arc42.org/section-11/) dans la documentation arc42.
`;
}

function getGlossaryTemplate(): string {
  return `# 12. Glossaire

**Objectif** : Définir les termes importants du domaine et techniques utilisés dans la documentation d'architecture.

## Termes du domaine

| Terme | Définition |
|-------|------------|
| [Terme du domaine 1] | [Définition claire et concise] |
| [Terme du domaine 2] | [Définition claire et concise] |

## Termes techniques

| Terme | Définition |
|-------|------------|
| [Terme technique 1] | [Définition claire et concise] |
| [Terme technique 2] | [Définition claire et concise] |

## Abréviations

| Abréviation | Signification |
|-------------|---------------|
| API | Application Programming Interface (Interface de programmation d'application) |
| JWT | JSON Web Token (Jeton Web JSON) |
| REST | Representational State Transfer (Transfert d'état représentatif) |

**Informations supplémentaires**

Voir [Glossaire](https://docs.arc42.org/section-12/) dans la documentation arc42.
`;
}

/**
 * Get the French workflow guide
 */
export function getWorkflowGuide(): string {
  return `# Guide du Workflow de Documentation d'Architecture arc42

## Aperçu

Ce guide vous aide à documenter votre architecture logicielle en utilisant le template arc42. Le template arc42 est un modèle pratique et éprouvé pour documenter les architectures logicielles et systèmes.

## Langues Disponibles

Ce serveur MCP arc42 supporte plusieurs langues pour la documentation :

| Code | Langue | Nom Natif |
|------|--------|-----------|
| EN | Anglais | English |
| DE | Allemand | Deutsch |
| CZ | Tchèque | Čeština |
| ES | Espagnol | Español |
| FR | Français | Français |
| IT | Italien | Italiano |
| NL | Néerlandais | Nederlands |
| PT | Portugais | Português |
| RU | Russe | Русский |
| UKR | Ukrainien | Українська |
| ZH | Chinois | 中文 |
| VI | Vietnamien | Tiếng Việt |

## Pour Commencer

### Étape 1 : Initialiser l'Espace de Travail

Utilisez l'outil \`arc42-init\` pour créer votre espace de documentation :

\`\`\`
arc42-init(projectName: "Mon Projet", language: "FR")
\`\`\`

Vous pouvez spécifier une langue différente avec le code de langue ISO.

### Étape 2 : Vérifier le Statut

Utilisez \`arc42-status\` pour voir l'état actuel de votre documentation :

\`\`\`
arc42-status()
\`\`\`

### Étape 3 : Générer les Templates de Section

Utilisez \`generate-template\` pour obtenir des templates détaillés pour chaque section :

\`\`\`
generate-template(section: "01_introduction_and_goals", language: "FR")
\`\`\`

## Les 12 Sections arc42

1. **Introduction et Objectifs** - Commencez ici ! Définissez ce que vous construisez et pourquoi.
2. **Contraintes d'Architecture** - Qu'est-ce que vous ne pouvez PAS faire ?
3. **Contexte et périmètre** - Qu'est-ce qui est dedans et qu'est-ce qui est dehors ?
4. **Stratégie de solution** - Approche de haut niveau pour résoudre le problème.
5. **Vue en Briques** - Structure statique de votre système.
6. **Vue Exécution** - Comportement dynamique et scénarios.
7. **Vue Déploiement** - Comment c'est déployé et opéré ?
8. **Concepts transversaux** - Patterns utilisés dans tout le système.
9. **Décisions d'architecture** - Décisions importantes et leur justification.
10. **Critères de qualité** - Scénarios de qualité concrets.
11. **Risques et Dettes techniques** - Qu'est-ce qui pourrait mal tourner ?
12. **Glossaire** - Définissez vos termes.

## Bonnes Pratiques

1. **Commencez par la Section 1** - Comprendre les objectifs est fondamental
2. **Restez concis** - arc42 est pragmatique, pas bureaucratique
3. **Utilisez des diagrammes** - Une image vaut mille mots
4. **Documentez les décisions** - Votre futur vous vous remerciera
5. **Itérez** - La documentation d'architecture n'est jamais "terminée"

## Outils Disponibles

- \`arc42-init\` - Initialiser l'espace de documentation
- \`arc42-status\` - Vérifier le statut de la documentation
- \`generate-template\` - Générer les templates de section
- \`update-section\` - Mettre à jour le contenu des sections
- \`edit-section\` - Modifier des parties d'une section
- \`add-decision\` - Ajouter une décision d'architecture (ADR)
- \`get-section\` - Lire le contenu des sections
- \`arc42-check\` - Trouver les lacunes et les contradictions
- \`arc42-workflow-guide\` - Afficher ce guide

## Ressources

- [Site Web arc42](https://arc42.org/)
- [Documentation arc42](https://docs.arc42.org/)
- [Exemples arc42](https://arc42.org/examples)
`;
}

/**
 * Get the French README content
 */
export function getReadmeContent(projectName?: string): string {
  const name = projectName || 'Projet';
  return `# ${name} - Documentation d'Architecture

Ce répertoire contient la documentation d'architecture pour ${name}, basée sur le template arc42.

## Structure

- \`sections/\` - Fichiers markdown des sections individuelles (12 sections)
- \`images/\` - Diagrammes et images
- \`arc42-documentation.md\` - Documentation principale combinée
- \`config.yaml\` - Configuration

## Les 12 Sections arc42

1. **Introduction et Objectifs** - Spécifications, objectifs de qualité, parties prenantes
2. **Contraintes d'Architecture** - Contraintes techniques et organisationnelles
3. **Contexte et périmètre** - Contexte métier et technique
4. **Stratégie de solution** - Décisions et stratégies fondamentales
5. **Vue en Briques** - Décomposition statique
6. **Vue Exécution** - Comportement dynamique
7. **Vue Déploiement** - Infrastructure et déploiement
8. **Concepts transversaux** - Règles et approches transversales
9. **Décisions d'architecture** - Décisions importantes (ADRs)
10. **Critères de qualité** - Vue d'ensemble et scénarios
11. **Risques et Dettes techniques** - Problèmes connus et risques
12. **Glossaire** - Termes importants

## Pour Commencer

1. Commencez par la Section 1 : Introduction et Objectifs
2. Parcourez les sections de manière itérative
3. Utilisez des diagrammes pour illustrer les concepts
4. Concentrez-vous sur les décisions, pas sur les détails d'implémentation

## Générer la Documentation

Utilisez les outils MCP pour :

- Vérifier le statut : \`arc42-status\`
- Générer les templates : \`generate-template\`
- Rédiger et modifier les sections : \`update-section\`, \`edit-section\`
- Consigner les décisions : \`add-decision\`
- Trouver les lacunes : \`arc42-check\`

## Ressources

- [Site Web arc42](https://arc42.org/)
- [Documentation arc42](https://docs.arc42.org/)
- [Exemples arc42](https://arc42.org/examples)
`;
}
