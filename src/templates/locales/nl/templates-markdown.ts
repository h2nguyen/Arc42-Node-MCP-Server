/**
 * Dutch Templates
 *
 * Contains all arc42 section templates in Dutch.
 * Based on the official arc42 Dutch template from vendor/arc42-template/NL/.
 *
 * @module templates/locales/nl/templates
 */

import type { Arc42Section } from '../../../types.js';

/**
 * Get the Dutch template for a specific section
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
  return `# 1. Introductie en Doelen

## Requirements Overzicht

**Doel**: Beschrijft de relevante requirements en het krachtenveld waar software architecten en het development team rekening mee moeten houden.

### Belangrijke Requirements

<!-- Lijst de top 3-5 functionele requirements -->

| ID | Requirement | Prioriteit |
|----|-------------|------------|
| REQ-1 | [Korte beschrijving] | Hoog |
| REQ-2 | [Korte beschrijving] | Gemiddeld |

### Features

<!-- Essentiële features van het systeem -->

- Feature 1: [Beschrijving]
- Feature 2: [Beschrijving]

## Kwaliteits Doelen

**Doel**: Definieer de top 3-5 kwaliteits doelen die het meest van belang zijn voor belanghebbenden.

<!-- Gebaseerd op ISO 25010:2023, prioriteer kwaliteiten zoals: -->
<!-- Performance, Security, Betrouwbaarheid, Onderhoudbaarheid, Bruikbaarheid, etc. -->

| Prioriteit | Kwaliteits Doel | Motivatie |
|------------|-----------------|-----------|
| 1 | [bijv. Performance] | [Waarom dit kritiek is] |
| 2 | [bijv. Security] | [Waarom dit kritiek is] |
| 3 | [bijv. Onderhoudbaarheid] | [Waarom dit kritiek is] |

## Belanghebbenden

**Doel**: Identificeer alle personen die van de architectuur op de hoogte moeten zijn.

Vermeld wat ieder van hen van deze documentatie nodig heeft. Herhaal niet hun eisen aan het systeem.

| Rol/Naam | Contact persoon | Verwachtingen |
|----------|-----------------|---------------|
| Product Owner | [Naam/Email] | [bijv. overzicht van vereisten en kwaliteitsdoelen (sectie 1)] |
| Development Team | [Team naam] | [bijv. bouwstenen en runtime-scenario's (secties 5 en 6)] |
| Operations | [Team/Persoon] | [bijv. deployment-weergave en concepten voor monitoring en logging (secties 7 en 8)] |
| Management | [Naam/Email] | [bijv. redenen voor beslissingen en risico's (secties 9 en 11)] |

**Verdere Informatie**

Zie [Introductie en Doelen](https://docs.arc42.org/section-1/) in de arc42 documentatie.
`;
}

function getArchitectureConstraintsTemplate(): string {
  return `# 2. Architectuur Beperkingen

**Doel**: Documenteer requirements die de architecten beperken in hun vrijheid met betrekking tot ontwerp en implementatie beslissingen.

## Technische Beperkingen

| Beperking | Uitleg |
|-----------|--------|
| [bijv. Moet draaien op Linux] | [Waarom deze beperking bestaat] |
| [bijv. Java 17 minimum] | [Organisatorische requirement] |

## Organisatorische Beperkingen

| Beperking | Uitleg |
|-----------|--------|
| [bijv. Team grootte: 5 ontwikkelaars] | [Impact op architectuur] |
| [bijv. Tijdlijn: 6 maanden] | [Oplever beperkingen] |

## Conventies

| Conventie | Uitleg |
|-----------|--------|
| [bijv. Code stijl: Google Java Style] | [Link naar stijlgids] |
| [bijv. Documentatie: arc42] | [Documentatie requirements] |

**Verdere Informatie**

Zie [Architectuur Beperkingen](https://docs.arc42.org/section-2/) in de arc42 documentatie.
`;
}

function getContextAndScopeTemplate(): string {
  return `# 3. Context en Systeem Scope

**Doel**: Maakt onderscheid tussen het eigen systeem en alle communicatie partners (buur systemen en gebruikers).

## Business Context

**Doel**: Specificeer alle communicatie partners (gebruikers, IT-systemen, ...) met uitleg van domein specifieke inputs en outputs.

<!-- Voeg hier een context diagram toe (PlantUML, Mermaid, of afbeelding) -->

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Context.puml

Person(user, "Gebruiker", "Systeem gebruiker")
System(system, "Jouw Systeem", "Beschrijving")
System_Ext(external, "Extern Systeem", "Beschrijving")

Rel(user, system, "Gebruikt")
Rel(system, external, "Roept aan")
@enduml
\`\`\`

| Partner | Input | Output |
|---------|-------|--------|
| [Gebruiker/Systeem naam] | [Wat zij versturen] | [Wat zij ontvangen] |

## Technische Context

**Doel**: Specificeer de technische kanalen en protocollen tussen het systeem en haar context.

<!-- Technische infrastructuur met protocollen -->

| Partner | Kanaal | Protocol |
|---------|--------|----------|
| [Systeem naam] | [bijv. REST API] | [bijv. HTTPS, JSON] |
| [Systeem naam] | [bijv. Message Queue] | [bijv. AMQP] |

**Verdere Informatie**

Zie [Context en Systeem Scope](https://docs.arc42.org/section-3/) in de arc42 documentatie.
`;
}

function getSolutionStrategyTemplate(): string {
  return `# 4. Oplossing Strategie

**Doel**: Samenvatting van de fundamentele beslissingen en oplossings strategieën die de architectuur vormen.

## Technologie Beslissingen

| Beslissing | Keuze | Motivatie |
|------------|-------|-----------|
| Programmeertaal | [bijv. TypeScript] | [Waarom deze keuze] |
| Framework | [bijv. NestJS] | [Waarom deze keuze] |
| Database | [bijv. PostgreSQL] | [Waarom deze keuze] |

## Top-level Decompositie

Beschrijf de structuur op hoog niveau:

- [bijv. Gelaagde architectuur]
- [bijv. Microservices]
- [bijv. Event-driven]

## Kwaliteits Doelen Strategieën

| Kwaliteits Doel | Behaal Strategie |
|-----------------|------------------|
| [Performance] | [bijv. Caching, asynchrone verwerking] |
| [Security] | [bijv. OAuth2, encryptie at rest] |
| [Onderhoudbaarheid] | [bijv. Clean architecture, uitgebreide tests] |

**Verdere Informatie**

Zie [Oplossing Strategie](https://docs.arc42.org/section-4/) in de arc42 documentatie.
`;
}

function getBuildingBlockViewTemplate(): string {
  return `# 5. Bouwstenen View

**Doel**: Statische decompositie van het systeem in bouwstenen met hun onderlinge afhankelijkheden.

## Niveau 1: Gehele Systeem

**Doel**: De white-box beschrijving toont de interne structuur van het gehele systeem.

### White Box Beschrijving

<!-- Voeg hier een component diagram toe -->

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Container.puml

Container(web, "Web Applicatie", "React", "Gebruikersinterface")
Container(api, "API Server", "Node.js", "Business logica")
ContainerDb(db, "Database", "PostgreSQL", "Data opslag")

Rel(web, api, "Roept aan", "REST/JSON")
Rel(api, db, "Leest/Schrijft", "SQL")
@enduml
\`\`\`

### Ingesloten Bouwstenen

| Bouwsteen | Beschrijving |
|-----------|--------------|
| [Component A] | [Verantwoordelijkheid en doel] |
| [Component B] | [Verantwoordelijkheid en doel] |

## Niveau 2: [Subsysteem Naam]

**Doel**: Decomposeer de hoofd componenten in kleinere bouwstenen.

### White Box [Component A]

<!-- Beschrijf de interne structuur van Component A -->

| Bouwsteen | Beschrijving |
|-----------|--------------|
| [Sub-component A.1] | [Verantwoordelijkheid] |
| [Sub-component A.2] | [Verantwoordelijkheid] |

**Verdere Informatie**

Zie [Bouwstenen View](https://docs.arc42.org/section-5/) in de arc42 documentatie.
`;
}

function getRuntimeViewTemplate(): string {
  return `# 6. Runtime View

**Doel**: Documenteer gedrag en interacties tussen bouwstenen tijdens runtime.

## Scenario 1: [bijv. Gebruiker Login]

<!-- Beschrijf het runtime gedrag voor een belangrijk scenario -->

\`\`\`plantuml
@startuml
actor Gebruiker
participant "Web App" as Web
participant "API Server" as API
participant "Auth Service" as Auth
database "Gebruiker DB" as DB

Gebruiker -> Web: Voer gegevens in
Web -> API: POST /auth/login
API -> Auth: Valideer gegevens
Auth -> DB: Query gebruiker
DB --> Auth: Gebruiker data
Auth --> API: JWT token
API --> Web: Succes + token
Web --> Gebruiker: Dashboard
@enduml
\`\`\`

### Beschrijving

1. Gebruiker voert gegevens in via de web applicatie
2. Web app stuurt login verzoek naar API server
3. API valideert gegevens tegen auth service
4. Bij succes wordt JWT token teruggegeven

## Scenario 2: [bijv. Data Verwerking]

<!-- Documenteer een ander belangrijk runtime scenario -->

### Beschrijving

_[Beschrijf de stappen en interacties]_

**Verdere Informatie**

Zie [Runtime View](https://docs.arc42.org/section-6/) in de arc42 documentatie.
`;
}

function getDeploymentViewTemplate(): string {
  return `# 7. Deployment View

**Doel**: Technische infrastructuur met omgevingen, computers, processors, topologieën.

## Infrastructuur Niveau 1

**Doel**: Overzicht van de deployment infrastructuur.

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Deployment.puml

Deployment_Node(cloud, "Cloud Provider", "AWS/Azure/GCP") {
    Deployment_Node(web_tier, "Web Laag") {
        Container(web, "Web Server", "nginx", "Statische bestanden + reverse proxy")
    }
    Deployment_Node(app_tier, "Applicatie Laag") {
        Container(api, "API Server", "Node.js", "Business logica")
    }
    Deployment_Node(data_tier, "Data Laag") {
        ContainerDb(db, "Database", "PostgreSQL", "Primaire opslag")
    }
}
@enduml
\`\`\`

### Motivatie

_[Waarom deze deployment architectuur is gekozen]_

### Kwaliteit en Performance Eigenschappen

_[Hoe deze deployment de kwaliteits doelen ondersteunt]_

### Mapping van Bouwstenen naar Infrastructuur

_[Welke bouwsteen op welk infrastructuurelement draait]_

## Infrastructuur Niveau 2

**Doel**: Gedetailleerde weergave van specifieke deployment nodes.

### [Node Naam]

| Aspect | Beschrijving |
|--------|--------------|
| Hardware | [bijv. 4 vCPU, 16GB RAM] |
| Software | [bijv. Ubuntu 22.04, Docker 24.x] |
| Netwerk | [bijv. VPC, security groups] |

**Verdere Informatie**

Zie [Deployment View](https://docs.arc42.org/section-7/) in de arc42 documentatie.
`;
}

function getConceptsTemplate(): string {
  return `# 8. Cross-cutting Concepten

**Doel**: Algemene uitgangspunten en oplossings ideeën die relevant zijn voor meerdere bouwstenen.

## Domein Model

<!-- Kern domein concepten en hun relaties -->

\`\`\`plantuml
@startuml
class Gebruiker {
  +id: UUID
  +email: String
  +naam: String
}
class Bestelling {
  +id: UUID
  +status: BestelStatus
  +aangemaakt: DateTime
}
Gebruiker "1" -- "*" Bestelling : plaatst
@enduml
\`\`\`

## Security Concept

### Authenticatie

_[Beschrijf de authenticatie aanpak: JWT, OAuth2, etc.]_

### Autorisatie

_[Beschrijf de autorisatie aanpak: RBAC, ABAC, etc.]_

## Foutafhandeling

_[Beschrijf hoe fouten worden afgehandeld in het systeem]_

- [bijv. Globale error handler]
- [bijv. Gestructureerde foutmeldingen]
- [bijv. Error logging strategie]

## Logging en Monitoring

| Aspect | Aanpak |
|--------|--------|
| Logging | [bijv. Gestructureerde JSON logs, ELK stack] |
| Metrics | [bijv. Prometheus, Grafana] |
| Tracing | [bijv. OpenTelemetry, Jaeger] |

## Test Strategie

| Type | Scope | Dekking Doel |
|------|-------|--------------|
| Unit Tests | Individuele functies/classes | 80% |
| Integratie Tests | Component interacties | Belangrijke paden |
| E2E Tests | Volledige gebruikers flows | Kritieke flows |

**Verdere Informatie**

Zie [Cross-cutting Concepten](https://docs.arc42.org/section-8/) in de arc42 documentatie.
`;
}

function getArchitectureDecisionsTemplate(): string {
  return `# 9. Architectuur Beslissingen

**Doel**: Documenteer belangrijke, kostbare, ver reikende of risicovolle architectuur beslissingen.

## ADR-001: [Beslissing Titel]

### Status

_[Voorgesteld | Geaccepteerd | Verouderd | Vervangen]_

### Context

_[Beschrijf het probleem dat deze beslissing motiveert]_

### Beslissing

_[Beschrijf de genomen beslissing]_

### Consequenties

**Positief:**

- [Voordeel 1]
- [Voordeel 2]

**Negatief:**

- [Nadeel 1]
- [Nadeel 2]

### Overwogen Alternatieven

| Alternatief | Voordelen | Nadelen |
|-------------|-----------|---------|
| [Optie A] | [Voordelen] | [Nadelen] |
| [Optie B] | [Voordelen] | [Nadelen] |

---

## ADR-002: [Beslissing Titel]

<!-- Gebruik hetzelfde template voor aanvullende beslissingen -->

**Verdere Informatie**

Zie [Architectuur Beslissingen](https://docs.arc42.org/section-9/) in de arc42 documentatie.
`;
}

function getQualityRequirementsTemplate(): string {
  return `# 10. Kwaliteits Requirements

**Doel**: Concrete kwaliteits requirements met scenarios voor evaluatie.

## Kwaliteits Boom

<!-- Visuele weergave van kwaliteits doelen en hun verfijningen -->

\`\`\`plantuml
@startmindmap
* Kwaliteit
** Performance
*** Responstijd
*** Doorvoer
** Security
*** Authenticatie
*** Autorisatie
** Onderhoudbaarheid
*** Modulariteit
*** Testbaarheid
@endmindmap
\`\`\`

## Kwaliteits Scenarios

### Performance Scenarios

| ID | Scenario | Verwachte Respons | Prioriteit |
|----|----------|-------------------|------------|
| PERF-1 | Gebruiker vraagt dashboard op onder normale belasting | < 200ms | Hoog |
| PERF-2 | Systeem verwerkt 1000 gelijktijdige gebruikers | Geen degradatie | Gemiddeld |

### Security Scenarios

| ID | Scenario | Verwacht Gedrag | Prioriteit |
|----|----------|-----------------|------------|
| SEC-1 | Ongeldige login poging | Account blokkering na 5 pogingen | Hoog |
| SEC-2 | Ongeautoriseerde API toegang | 401 response, audit gelogd | Hoog |

### Onderhoudbaarheid Scenarios

| ID | Scenario | Verwachte Inspanning | Prioriteit |
|----|----------|----------------------|------------|
| MAINT-1 | Nieuw entiteitstype toevoegen | < 2 dagen ontwikkeling | Gemiddeld |
| MAINT-2 | Dependency versie updaten | < 4 uur inclusief tests | Gemiddeld |

**Verdere Informatie**

Zie [Kwaliteits Requirements](https://docs.arc42.org/section-10/) in de arc42 documentatie.
`;
}

function getTechnicalRisksTemplate(): string {
  return `# 11. Risico's en Technical Debt

**Doel**: Identificeer en volg bekende technische risico's en opgebouwde technical debt.

## Technische Risico's

| Risico | Beschrijving | Waarschijnlijkheid | Mitigatie |
|--------|--------------|--------------------|-----------|
| [bijv. Third-party API storing] | [Externe service waarvan we afhankelijk zijn] | Gemiddeld | [Circuit breaker, fallback] |
| [bijv. Data verlies] | [Database corruptie] | Laag | [Backups, replicatie] |

## Technical Debt

| Item | Beschrijving | Impact | Prioriteit |
|------|--------------|--------|------------|
| [bijv. Legacy authenticatie] | [Oude auth systeem moet vervangen worden] | Hoog | Gemiddeld |
| [bijv. Ontbrekende tests] | [Dekking onder doel in module X] | Gemiddeld | Laag |

## Risico Monitoring

_[Beschrijf hoe risico's worden gemonitord en beoordeeld]_

- [bijv. Wekelijkse risico review meetings]
- [bijv. Geautomatiseerde monitoring alerts]

**Verdere Informatie**

Zie [Risico's en Technical Debt](https://docs.arc42.org/section-11/) in de arc42 documentatie.
`;
}

function getGlossaryTemplate(): string {
  return `# 12. Woordenlijst

**Doel**: Definieer belangrijke domein en technische termen die in de architectuur documentatie worden gebruikt.

## Domein Termen

| Term | Definitie |
|------|-----------|
| [Domein Term 1] | [Heldere, bondige definitie] |
| [Domein Term 2] | [Heldere, bondige definitie] |

## Technische Termen

| Term | Definitie |
|------|-----------|
| [Technische Term 1] | [Heldere, bondige definitie] |
| [Technische Term 2] | [Heldere, bondige definitie] |

## Afkortingen

| Afkorting | Betekenis |
|-----------|-----------|
| API | Application Programming Interface |
| JWT | JSON Web Token |
| REST | Representational State Transfer |

**Verdere Informatie**

Zie [Woordenlijst](https://docs.arc42.org/section-12/) in de arc42 documentatie.
`;
}

/**
 * Get the Dutch workflow guide
 */
export function getWorkflowGuide(): string {
  return `# arc42 Architectuur-Documentatie Workflow-gids

## Overzicht

Deze gids helpt u bij het documenteren van uw softwarearchitectuur met behulp van het arc42-template. Het arc42-template is een praktisch, bewezen template voor het documenteren van software- en systeemarchitecturen.

## Beschikbare Talen

Deze arc42 MCP Server ondersteunt meerdere talen voor documentatie:

| Code | Taal | Moedertaalnaam |
|------|------|----------------|
| EN | Engels | English |
| DE | Duits | Deutsch |
| CZ | Tsjechisch | Čeština |
| ES | Spaans | Español |
| FR | Frans | Français |
| IT | Italiaans | Italiano |
| NL | Nederlands | Nederlands |
| PT | Portugees | Português |
| RU | Russisch | Русский |
| UKR | Oekraïens | Українська |
| ZH | Chinees | 中文 |
| VI | Vietnamees | Tiếng Việt |

## Aan de Slag

### Stap 1: Workspace Initialiseren

Gebruik de \`arc42-init\`-tool om uw documentatie-workspace aan te maken:

\`\`\`
arc42-init(projectName: "Mijn Project", language: "NL")
\`\`\`

U kunt een andere taal specificeren met de ISO-taalcode.

### Stap 2: Status Controleren

Gebruik \`arc42-status\` om de huidige status van uw documentatie te zien:

\`\`\`
arc42-status()
\`\`\`

### Stap 3: Sectie-templates Genereren

Gebruik \`generate-template\` om gedetailleerde templates voor elke sectie te krijgen:

\`\`\`
generate-template(section: "01_introduction_and_goals", language: "NL")
\`\`\`

## De 12 arc42-Secties

1. **Introductie en Doelen** - Begin hier! Definieer wat u bouwt en waarom.
2. **Architectuur Beperkingen** - Wat mag u NIET doen?
3. **Context en Systeem Scope** - Wat is binnen en wat is buiten scope?
4. **Oplossing Strategie** - High-level benadering om het probleem op te lossen.
5. **Bouwstenen View** - Statische structuur van uw systeem.
6. **Runtime View** - Dynamisch gedrag en scenario's.
7. **Deployment View** - Hoe wordt het gedeployed en beheerd?
8. **Cross-cutting Concepten** - Patronen die door het hele systeem worden gebruikt.
9. **Architectuur Beslissingen** - Belangrijke beslissingen en hun motivatie.
10. **Kwaliteits Requirements** - Concrete kwaliteitsscenario's.
11. **Risico's en Technical Debt** - Wat kan er misgaan?
12. **Woordenlijst** - Definieer uw termen.

## Best Practices

1. **Begin met Sectie 1** - Begrip van doelen is fundamenteel
2. **Houd het beknopt** - arc42 is pragmatisch, niet bureaucratisch
3. **Gebruik diagrammen** - Een plaatje zegt meer dan duizend woorden
4. **Documenteer beslissingen** - Uw toekomstige zelf zal u dankbaar zijn
5. **Itereer** - Architectuurdocumentatie is nooit "af"

## Beschikbare Tools

- \`arc42-init\` - Documentatie-workspace initialiseren
- \`arc42-status\` - Documentatiestatus controleren
- \`generate-template\` - Sectie-templates genereren
- \`update-section\` - Sectie-inhoud bijwerken
- \`edit-section\` - Delen van een sectie wijzigen
- \`add-decision\` - Een architectuurbeslissing (ADR) toevoegen
- \`get-section\` - Sectie-inhoud lezen
- \`arc42-check\` - Hiaten en tegenstrijdigheden vinden
- \`arc42-workflow-guide\` - Deze gids weergeven

## Resources

- [arc42 Website](https://arc42.org/)
- [arc42 Documentatie](https://docs.arc42.org/)
- [arc42 Voorbeelden](https://arc42.org/examples)
`;
}

/**
 * Get the Dutch README content
 */
export function getReadmeContent(projectName?: string): string {
  const name = projectName || 'Project';
  return `# ${name} - Architectuurdocumentatie

Deze directory bevat de architectuurdocumentatie voor ${name}, gebaseerd op het arc42-template.

## Structuur

- \`sections/\` - Individuele sectie-markdown-bestanden (12 secties)
- \`images/\` - Diagrammen en afbeeldingen
- \`arc42-documentation.md\` - Gecombineerde hoofddocumentatie
- \`config.yaml\` - Configuratie

## De 12 arc42-Secties

1. **Introductie en Doelen** - Vereisten, kwaliteitsdoelen, stakeholders
2. **Architectuur Beperkingen** - Technische en organisatorische beperkingen
3. **Context en Systeem Scope** - Zakelijke en technische context
4. **Oplossing Strategie** - Fundamentele beslissingen en strategieën
5. **Bouwstenen View** - Statische decompositie
6. **Runtime View** - Dynamisch gedrag
7. **Deployment View** - Infrastructuur en deployment
8. **Cross-cutting Concepten** - Overkoepelende regelingen en benaderingen
9. **Architectuur Beslissingen** - Belangrijke beslissingen (ADR's)
10. **Kwaliteits Requirements** - Kwaliteitsboom en scenario's
11. **Risico's en Technical Debt** - Bekende problemen en risico's
12. **Woordenlijst** - Belangrijke termen

## Aan de Slag

1. Begin met Sectie 1: Introductie en Doelen
2. Werk iteratief door de secties
3. Gebruik diagrammen om concepten te illustreren
4. Focus op beslissingen, niet op implementatiedetails

## Documentatie Genereren

Gebruik de MCP-tools voor:

- Status controleren: \`arc42-status\`
- Templates genereren: \`generate-template\`
- Secties schrijven en bewerken: \`update-section\`, \`edit-section\`
- Beslissingen vastleggen: \`add-decision\`
- Hiaten vinden: \`arc42-check\`

## Resources

- [arc42 Website](https://arc42.org/)
- [arc42 Documentatie](https://docs.arc42.org/)
- [arc42 Voorbeelden](https://arc42.org/examples)
`;
}
