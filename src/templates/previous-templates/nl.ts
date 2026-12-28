/** Dutch templates of earlier versions; see index.ts. */

import type { PreviousTemplates } from './index.js';

export const previous: PreviousTemplates = {
  '01_introduction_and_goals': {
    asciidoc: [
      `// Essentiele features van het systeem`,
      `|Product Owner |[Naam/Email] |[Wat verwachten zij van de architectuur]
|Development Team |[Team naam] |[Wat moeten zij weten]
|Operations |[Team/Persoon] |[Deployment en operations zorgen]
|Eindgebruikers |[Type] |[Verwachtingen gebruikerservaring]`
    ],
    markdown: [
      `# 1. Introductie en Doelen

## Requirements Overzicht

**Doel**: Beschrijft de essentiële vereisten en drijvende krachten die moeten worden overwogen bij de implementatie van de softwarearchitectuur en ontwikkeling van het systeem.

### Essentiële Vereisten

<!-- Lijst de top 3-5 functionele vereisten -->

| ID | Vereiste | Prioriteit |
|----|----------|------------|
| REQ-1 | [Korte beschrijving] | Hoog |
| REQ-2 | [Korte beschrijving] | Medium |

### Functionaliteiten

<!-- Essentiële functionaliteiten van het systeem -->

- Functionaliteit 1: [Beschrijving]
- Functionaliteit 2: [Beschrijving]

## Kwaliteits Doelen

**Doel**: De top 3 tot 5 kwaliteitseisen voor de architectuur, waarvan de vervulling bijzonder belangrijk is voor de belangrijkste stakeholders.

<!-- Gebaseerd op ISO 25010:2023, prioriteer kwaliteiten zoals: -->
<!-- Prestaties, Beveiliging, Betrouwbaarheid, Onderhoudbaarheid, Bruikbaarheid, etc. -->

| Prioriteit | Kwaliteitsdoel | Motivatie |
|------------|----------------|-----------|
| 1 | [bijv. Prestaties] | [Waarom dit kritiek is] |
| 2 | [bijv. Beveiliging] | [Waarom dit kritiek is] |
| 3 | [bijv. Onderhoudbaarheid] | [Waarom dit kritiek is] |

## Belanghebbenden

**Doel**: Expliciet overzicht van de stakeholders van het systeem.

Vermeld wat ieder van hen van deze documentatie nodig heeft. Herhaal niet hun eisen aan het systeem.

| Rol/Naam | Contact | Verwachtingen |
|----------|---------|---------------|
| Product Owner | [Naam/Email] | [bijv. overzicht van vereisten en kwaliteitsdoelen (sectie 1)] |
| Ontwikkelteam | [Teamnaam] | [bijv. bouwstenen en runtime-scenario's (secties 5 en 6)] |
| Operations | [Team/Persoon] | [bijv. deployment-weergave en concepten voor monitoring en logging (secties 7 en 8)] |
| Management | [Naam/Email] | [bijv. redenen voor beslissingen en risico's (secties 9 en 11)] |

## Succescriteria

<!-- Wat definieert succes voor dit systeem? -->

- [ ] Criterium 1
- [ ] Criterium 2
- [ ] Criterium 3`,
      `## Probleemstelling
## Kwaliteitsdoelen
| Product Owner | [Naam/Email] | [Verwachtingen van de architectuur] |
| Ontwikkelteam | [Teamnaam] | [Wat ze moeten weten] |
| Operations | [Team/Persoon] | [Deployment- en operationele zorgen] |
| Eindgebruikers | [Type] | [Verwachtingen gebruikerservaring] |`
    ]
  },
  '02_architecture_constraints': {
    markdown: [
      `# 2. Architectuur Beperkingen

## Technische Beperkingen

**Hardware-beperkingen**

| Beperking | Achtergrond/Motivatie |
|-----------|----------------------|
| [bijv. Cloud platform] | [Waarom deze beperking bestaat] |

**Software/Technologie-beperkingen**

| Beperking | Achtergrond/Motivatie |
|-----------|----------------------|
| [bijv. Java 17+ vereist] | [Reden voor beperking] |
| [bijv. PostgreSQL vereist] | [Waarom dit is gekozen] |

**Programmeerrichtlijnen**

- Programmeertaal: [Taal]
- Framework: [Framework en versie]
- Bibliotheken: [Verplichte of verboden bibliotheken]

## Organisatorische Beperkingen

**Organisatie en Structuur**

| Beperking | Achtergrond/Motivatie |
|-----------|----------------------|
| [bijv. Teamstructuur] | [Hoe dit de architectuur beïnvloedt] |
| [bijv. Agile methodologie] | [Impact op ontwikkelproces] |

**Resources**

- Budget: [Budgetbeperkingen]
- Tijd: [Tijdsbeperkingen]
- Team: [Teamgrootte en vaardigheden]

## Conventies

**Architectuur- en Ontwerpconventies**

- [bijv. Microservices architectuurpatroon]
- [bijv. RESTful API-ontwerp]
- [bijv. Domain-Driven Design]

**Coderingconventies**

- Codestijl: [Link naar stijlgids]
- Documentatie: [Documentatiestandaarden]
- Testen: [Testvereisten]

**Compliance-vereisten**

- [bijv. AVG-compliance]
- [bijv. Industriespecifieke regelgeving]
- [bijv. Toegankelijkheidsstandaarden]`,
      `# 2. Beperkingen`
    ]
  },
  '03_context_and_scope': {
    asciidoc: [
      `Zie link:https://docs.arc42.org/section-3/[Context en Scope] in de arc42 documentatie.`
    ],
    markdown: [
      `# 3. Context en Systeem Scope

## Business Context

**Doel**: Toont de zakelijke omgeving van het systeem en de belangrijkste externe afhankelijkheden.

### Contextdiagram

\`\`\`
[Maak een diagram dat uw systeem en externe systemen/gebruikers toont]
U kunt gebruiken:
- Mermaid-diagrammen
- PlantUML
- ASCII-art
- Of verwijs naar een afbeelding in /images/
\`\`\`

### Externe Interfaces

| Extern Systeem | Interface | Doel |
|----------------|-----------|------|
| [Extern Systeem 1] | [API/Protocol] | [Welke gegevens/functies worden uitgewisseld] |
| [Gebruikerstype 1] | [UI/API] | [Hoe gebruikers interacteren] |

### Ondersteunde Bedrijfsprocessen

<!-- Welke bedrijfsprocessen ondersteunt dit systeem? -->

1. **Proces 1**: [Beschrijving]
   - Actoren: [Wie is betrokken]
   - Flow: [High-level flow]

2. **Proces 2**: [Beschrijving]

## Technische Context

**Doel**: Toont technische interfaces en kanalen tussen systeem en omgeving.

### Technische Interfaces

| Interface | Technologie | Protocol | Formaat |
|-----------|-------------|----------|---------|
| [API 1] | [REST API] | [HTTPS] | [JSON] |
| [Database] | [PostgreSQL] | [TCP/IP] | [SQL] |

### Kanalen en Transmissie

| Kanaal | Technologie | Beschrijving |
|--------|-------------|--------------|
| [Message Queue] | [RabbitMQ] | [Asynchrone communicatie tussen services] |

### Mapping: Zakelijk naar Technisch

| Zakelijke Context | Technische Realisatie |
|-------------------|----------------------|
| [Gebruikersinterface] | [React SPA via HTTPS] |
| [Extern Systeem A] | [REST API via HTTPS] |`,
      `# 3. Scope en Context
## Zakelijke Context`
    ]
  },
  '04_solution_strategy': {
    asciidoc: [
      `*Doel*: Samenvatting van de fundamentele beslissingen en oplossings strategieen die de architectuur vormen.
== Kwaliteits Doelen Strategieen`
    ],
    markdown: [
      `# 4. Oplossing Strategie

**Doel**: Vat de fundamentele beslissingen en oplossingsstrategieën samen die de systeemarchitectuur vormgeven.

## Kernoplossingsbeslissingen

### Architectuurpatronen

| Patroon | Motivatie | Gevolgen |
|---------|-----------|----------|
| [bijv. Microservices] | [Waarom dit patroon is gekozen] | [Voordelen en afwegingen] |

### Technologiebeslissingen

| Component | Technologie | Reden |
|-----------|-------------|-------|
| Backend | [bijv. Node.js] | [Waarom dit is gekozen] |
| Frontend | [bijv. React] | [Redenen] |
| Database | [bijv. PostgreSQL] | [Redenen] |

### Top-Level Decompositie

<!-- Hoe is het systeem op het hoogste niveau gestructureerd? -->

\`\`\`
[High-level componentendiagram]
\`\`\`

Beschrijving:
- Component 1: [Doel en verantwoordelijkheid]
- Component 2: [Doel en verantwoordelijkheid]

## Realisatie van Kwaliteitsdoelen

### Mapping: Kwaliteitsdoelen naar Oplossingsbenaderingen

| Kwaliteitsdoel | Oplossingsbenadering |
|----------------|---------------------|
| [Prestaties] | [Cachingstrategie, asynchrone verwerking, CDN] |
| [Beveiliging] | [Authenticatie, autorisatie, encryptie] |
| [Schaalbaarheid] | [Horizontale schaling, load balancing] |

### Kernontwerp beslissingen

1. **Beslissing 1**: [bijv. Event-driven architectuur]
   - Reden: [Waarom deze benadering]
   - Impact: [Hoe het helpt kwaliteitsdoelen te bereiken]

2. **Beslissing 2**: [Beschrijving]
   - Reden: [Motivatie]
   - Impact: [Impact op kwaliteitsdoelen]

## Ontwikkelstrategie

- Ontwikkelbenadering: [Agile, Scrum, etc.]
- Deploymentstrategie: [CI/CD, Blue-Green, etc.]
- Teststrategie: [Unit, Integratie, E2E]`,
      `# 4. Oplossingsstrategie`
    ]
  },
  '05_building_block_view': {
    markdown: [
      `# 5. Bouwstenen View

**Doel**: Statische decompositie van het systeem in bouwstenen en hun relaties.

## Niveau 1: Systeemcontext

### Whitebox: Totaalsysteem

**Doel**: [Wat het systeem doet]

\`\`\`
[Componentendiagram met de belangrijkste bouwstenen]
\`\`\`

**Bevatte Bouwstenen**:

| Component | Verantwoordelijkheid |
|-----------|---------------------|
| [Component 1] | [Wat het doet] |
| [Component 2] | [Wat het doet] |

**Belangrijke Interfaces**:

| Interface | Beschrijving |
|-----------|--------------|
| [API 1] | [Doel en protocol] |

## Niveau 2: Componentdetails

### Component 1 (Whitebox)

**Doel**: [Gedetailleerd doel]

**Interfaces**:
- Invoer: [Wat het ontvangt]
- Uitvoer: [Wat het produceert]

**Interne Structuur**:

\`\`\`
[Diagram van interne modules/klassen]
\`\`\`

**Bevatte Elementen**:

| Element | Verantwoordelijkheid |
|---------|---------------------|
| [Module A] | [Doel] |
| [Module B] | [Doel] |

### Component 2 (Whitebox)

[Vergelijkbare structuur]

## Niveau 3: Detailweergaven

<!-- Alleen Niveau 3 opnemen voor componenten die aanvullende details nodig hebben -->

### Module A Details

[Gedetailleerde klassendiagrammen, pakketstructuur, etc.]`,
      `# 5. Bouwstenenweergave`
    ]
  },
  '06_runtime_view': {
    asciidoc: [
      `[Beschrijf de stappen en interacties]`
    ],
    markdown: [
      `# 6. Runtime View

**Doel**: Toont het gedrag en de interactie van bouwstenen tijdens runtime.

## Belangrijke Scenario's

### Scenario 1: [Naam, bijv. "Gebruikerslogin"]

**Beschrijving**: [Wat er in dit scenario gebeurt]

**Sequentiediagram**:

\`\`\`mermaid
sequenceDiagram
    participant Gebruiker
    participant Frontend
    participant API
    participant Database

    Gebruiker->>Frontend: Inloggegevens invoeren
    Frontend->>API: POST /login
    API->>Database: Inloggegevens valideren
    Database-->>API: Gebruikersgegevens
    API-->>Frontend: JWT-token
    Frontend-->>Gebruiker: Login succesvol
\`\`\`

**Stappen**:

1. Gebruiker voert inloggegevens in
2. Frontend stuurt loginverzoek
3. API valideert met database
4. Token wordt gegenereerd en teruggestuurd
5. Gebruiker is geauthenticeerd

### Scenario 2: [Naam]

[Vergelijkbare structuur]

## Gegevensstromen

### Stroom 1: [Naam]

**Doel**: [Welke gegevens waarheen stromen]

**Diagram**:

\`\`\`
[Gegevensstroomdiagram]
\`\`\`

**Beschrijving**:
- Stap 1: [Wat er gebeurt]
- Stap 2: [Wat er gebeurt]

## Toestandsautomaten

### Toestandsautomaat voor [Entiteit]

**Toestanden**:
- Toestand 1: [Beschrijving]
- Toestand 2: [Beschrijving]

**Overgangen**:

| Van | Gebeurtenis | Naar | Actie |
|-----|-------------|------|-------|
| [Toestand 1] | [Gebeurtenis] | [Toestand 2] | [Wat er gebeurt] |`,
      `# 6. Runtime-weergave`
    ]
  },
  '07_deployment_view': {
    asciidoc: [
      `*Doel*: Technische infrastructuur met omgevingen, computers, processors, topologieen.
[Waarom deze deployment architectuur is gekozen]
[Hoe deze deployment de kwaliteits doelen ondersteunt]`
    ],
    markdown: [
      `# 7. Deployment View

**Doel**: Beschrijft de technische infrastructuur en hoe software wordt gedistribueerd.

## Infrastructuuroverzicht

### Deploymentdiagram

\`\`\`
[Diagram met servers, containers, netwerken]
\`\`\`

## Omgevingen

### Productieomgeving

**Infrastructuur**:

| Component | Technologie | Configuratie |
|-----------|-------------|--------------|
| [Applicatieserver] | [AWS ECS] | [Specificaties] |
| [Database] | [RDS PostgreSQL] | [Specificaties] |
| [Cache] | [Redis] | [Specificaties] |

**Netwerk**:
- VPC: [Configuratie]
- Subnets: [Public/Private setup]
- Security Groups: [Regels]

### Stagingomgeving

[Vergelijkbare structuur]

### Ontwikkelomgeving

[Vergelijkbare structuur]

## Deploymentstrategie

### CI/CD Pipeline

1. **Build**: [Wat er gebeurt]
2. **Test**: [Geautomatiseerde tests]
3. **Deploy**: [Deploymentproces]

### Rollback-strategie

[Hoe deployments worden teruggedraaid]

## Schaalstrategie

### Horizontaal Schalen

| Component | Schalingstrigger | Max. Instanties |
|-----------|------------------|-----------------|
| [API-server] | [CPU > 70%] | [10] |

### Verticaal Schalen

[Wanneer en hoe verticaal te schalen]

## Monitoring en Operations

### Health Checks

| Component | Check | Drempel |
|-----------|-------|---------|
| [API] | [/health endpoint] | [Responstijd < 1s] |

### Logging

- Log-aggregatie: [ELK, CloudWatch, etc.]
- Log-retentie: [Beleid]

### Metrieken

- Belangrijke metrieken: [CPU, geheugen, aanvraagsnelheid]
- Alerting: [Alert-condities]`,
      `# 7. Deployment-weergave`
    ]
  },
  '08_concepts': {
    asciidoc: [
      `*Doel*: Algemene uitgangspunten en oplossings ideeen die relevant zijn voor meerdere bouwstenen.
[Beschrijf de authenticatie aanpak: JWT, OAuth2, etc.]
[Beschrijf de autorisatie aanpak: RBAC, ABAC, etc.]
[Beschrijf hoe fouten worden afgehandeld in het systeem]`
    ],
    markdown: [
      `# 8. Cross-cutting Concepten

**Doel**: Overkoepelende regelingen en oplossingsideeën die relevant zijn voor meerdere delen van het systeem.

## Domeinmodellen

### Kerndomeinconcepten

\`\`\`
[Domeinmodeldiagram of klassendiagram]
\`\`\`

**Belangrijke Entiteiten**:

| Entiteit | Verantwoordelijkheid | Relaties |
|----------|---------------------|----------|
| [Entiteit 1] | [Doel] | [Gerelateerde entiteiten] |

## Beveiliging

### Authenticatie

- Methode: [JWT, OAuth2, etc.]
- Implementatie: [Hoe het werkt]

### Autorisatie

- Model: [RBAC, ABAC, etc.]
- Rollen: [Lijst van rollen en rechten]

### Gegevensbescherming

- Encryptie at rest: [Hoe]
- Encryptie in transit: [TLS-versie]
- Omgang met gevoelige gegevens: [Benadering]

## Foutafhandeling

### Foutcategorieën

| Categorie | Afhandelingstrategie |
|-----------|---------------------|
| [Validatiefouten] | [400 met details retourneren] |
| [Systeemfouten] | [Loggen en 500 retourneren] |

### Foutresponsformaat

\`\`\`json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Leesbare boodschap",
    "details": {}
  }
}
\`\`\`

## Logging en Monitoring

### Loggingstrategie

- Log-levels: [DEBUG, INFO, WARN, ERROR]
- Gestructureerd loggen: [JSON-formaat]
- Correlatie-ID's: [Voor request-tracing]

### Monitoring

- APM: [Application Performance Monitoring tool]
- Metrieken: [Belangrijke zakelijke en technische metrieken]

## Configuratiebeheer

### Configuratiebronnen

1. Omgevingsvariabelen
2. Configuratiebestanden
3. Secret Management: [Vault, AWS Secrets Manager]

### Configuratie per Omgeving

| Instelling | Dev | Staging | Prod |
|------------|-----|---------|------|
| [Log-level] | [DEBUG] | [INFO] | [WARN] |

## Teststrategie

### Testniveaus

| Niveau | Dekking | Tools |
|--------|---------|-------|
| Unit Tests | [Doel %] | [Framework] |
| Integratietests | [Scope] | [Tools] |
| E2E-tests | [Belangrijke flows] | [Tools] |

### Testgegevensbeheer

[Hoe testgegevens worden aangemaakt en beheerd]

## Ontwikkelconcepten

### Code-organisatie

- Pakketstructuur: [Benadering]
- Naamgevingsconventies: [Standaarden]

### Build- en Dependency-management

- Build-tool: [Maven, Gradle, npm, etc.]
- Dependency-management: [Strategie]

## Operationele Concepten

### Backup en Recovery

- Backupfrequentie: [Dagelijks, per uur, etc.]
- Retentie: [Beleid]
- Recovery-procedure: [Stappen]

### Disaster Recovery

- RTO: [Recovery Time Objective]
- RPO: [Recovery Point Objective]
- DR-strategie: [Benadering]`
    ]
  },
  '09_architecture_decisions': {
    asciidoc: [
      `[Voorgesteld | Geaccepteerd | Verouderd | Vervangen]
[Beschrijf het probleem dat deze beslissing motiveert]
[Beschrijf de genomen beslissing]`
    ],
    markdown: [
      `# 9. Architectuur Beslissingen

**Doel**: Documenteert belangrijke, kostbare, kritieke of risicovolle architectuurbeslissingen inclusief motivatie.

## ADR-formaat

Elke beslissing volgt deze structuur:
- **Context**: Wat is het probleem dat we aanpakken?
- **Beslissing**: Wat we hebben besloten te doen
- **Gevolgen**: Wat hierdoor makkelijker of moeilijker wordt

## Beslissingslogboek

### ADR-001: [Beslissingsnaam]

**Datum**: [JJJJ-MM-DD]
**Status**: [Voorgesteld | Geaccepteerd | Verouderd | Vervangen]
**Beslissers**: [Namen]

**Context**:

[Beschrijf de krachten die spelen, technisch, politiek, sociaal en projectspecifiek. Deze krachten staan waarschijnlijk op gespannen voet met elkaar en moeten als zodanig worden benoemd.]

**Beslissing**:

[Beschrijf onze reactie op deze krachten. Hier nemen we onze beslissing.]

**Gevolgen**:

Positief:
- [Voordeel 1]
- [Voordeel 2]

Negatief:
- [Afweging 1]
- [Afweging 2]

Risico's:
- [Risico 1 en mitigatie]

### ADR-002: [Volgende beslissing]

[Vergelijkbare structuur]

## Beslissingscategorieën

### Structurele Beslissingen

| Beslissing | Motivatie | Datum |
|------------|-----------|-------|
| [Microservices vs Monolith] | [Waarom gekozen] | [Datum] |

### Technologiebeslissingen

| Component | Technologie | Overwogen Alternatief | Waarom Gekozen |
|-----------|-------------|----------------------|----------------|
| [Backend] | [Node.js] | [Python, Java] | [Redenen] |

### Procesbeslissingen

| Beslissing | Impact | Datum |
|------------|--------|-------|
| [Agile methodologie] | [Hoe het de architectuur beïnvloedt] | [Datum] |

## Verouderde Beslissingen

| Beslissing | Datum Verouderd | Reden | Vervangen door |
|------------|-----------------|-------|----------------|
| [Oude beslissing] | [Datum] | [Waarom verouderd] | [ADR-XXX] |`,
      `# 9. Architectuurbeslissingen`
    ]
  },
  '10_quality_requirements': {
    markdown: [
      `# 10. Kwaliteits Requirements

**Doel**: Definieert kwaliteitseisen met concrete scenario's.

## Kwaliteits Boom

### Top-Level Kwaliteitsdoelen

\`\`\`
Kwaliteit
├── Prestaties
│   ├── Responstijd
│   └── Doorvoer
├── Beveiliging
│   ├── Authenticatie
│   └── Gegevensbescherming
├── Betrouwbaarheid
│   ├── Beschikbaarheid
│   └── Fouttolerantie
└── Onderhoudbaarheid
    ├── Testbaarheid
    └── Wijzigbaarheid
\`\`\`

## Kwaliteits Scenarios

### Prestatiescenario's

**Scenario 1: Normale Belasting Responstijd**

| Aspect | Beschrijving |
|--------|--------------|
| Scenario | Gebruiker vraagt gegevens op onder normale belasting |
| Bron | Eindgebruiker |
| Stimulus | HTTP-verzoek aan API |
| Omgeving | Normale werking, 100 gelijktijdige gebruikers |
| Reactie | Systeem retourneert gegevens |
| Maatstaf | 95e percentiel responstijd < 200ms |

**Scenario 2: Piekbelasting Afhandeling**

| Aspect | Beschrijving |
|--------|--------------|
| Scenario | Systeem onder piekbelasting |
| Bron | Meerdere gebruikers |
| Stimulus | 1000 gelijktijdige verzoeken |
| Omgeving | Piekuren |
| Reactie | Systeem verwerkt alle verzoeken |
| Maatstaf | Geen verzoek faalt, responstijd < 1s |

### Beveiligingsscenario's

**Scenario 3: Ongeautoriseerde Toegangspoging**

| Aspect | Beschrijving |
|--------|--------------|
| Scenario | Ongeautoriseerde gebruiker probeert toegang tot beschermde resource |
| Bron | Externe aanvaller |
| Stimulus | HTTP-verzoek zonder geldig token |
| Omgeving | Normale werking |
| Reactie | Systeem weigert toegang |
| Maatstaf | Retourneert 401, logt poging, geen gegevens blootgesteld |

### Betrouwbaarheidsscenario's

**Scenario 4: Service-uitval Herstel**

| Aspect | Beschrijving |
|--------|--------------|
| Scenario | Databaseverbinding faalt |
| Bron | Infrastructuurstoring |
| Stimulus | Database wordt onbeschikbaar |
| Omgeving | Normale werking |
| Reactie | Systeem blijft werken met gecachte gegevens |
| Maatstaf | Service-degradatie < 5%, herstel < 30s |

### Onderhoudbaarheidsscenario's

**Scenario 5: Nieuwe Functionaliteit Toevoegen**

| Aspect | Beschrijving |
|--------|--------------|
| Scenario | Ontwikkelaar voegt nieuw API-eindpunt toe |
| Bron | Ontwikkelteam |
| Stimulus | Nieuwe vereiste |
| Omgeving | Ontwikkeling |
| Reactie | Functionaliteit wordt toegevoegd |
| Maatstaf | < 2 dagen, < 5 bestanden gewijzigd, tests slagen |

## Kwaliteitseisen Prioritering

| Kwaliteitsattribuut | Prioriteit | Doelmaatstaf |
|---------------------|------------|--------------|
| Beschikbaarheid | Hoog | 99,9% uptime |
| Responstijd | Hoog | < 200ms (p95) |
| Beveiliging | Kritiek | Nul datalekken |
| Onderhoudbaarheid | Medium | Testdekking > 80% |
| Bruikbaarheid | Medium | Gebruikerstaak succes > 95% |`,
      `# 10. Kwaliteitseisen
## Kwaliteitsboom
## Kwaliteitsscenario's`
    ]
  },
  '11_technical_risks': {
    asciidoc: [
      `[Beschrijf hoe risico's worden gemonitord en beoordeeld]`
    ],
    markdown: [
      `# 11. Risico's en Technical Debt

**Doel**: Documenteert bekende problemen, risico's en technische schuld.

## Risico's

### Risicobeoordelingsmatrix

| Risico | Waarschijnlijkheid | Impact | Ernst | Status |
|--------|-------------------|--------|-------|--------|
| [Risico 1] | [Hoog/Medium/Laag] | [Hoog/Medium/Laag] | [Kritiek/Hoog/Medium/Laag] | [Open/Gemitigeerd] |

### Gedetailleerde Risico's

**Risico 1: [Risiconaam]**

- **Beschrijving**: [Wat is het risico]
- **Waarschijnlijkheid**: [Hoog/Medium/Laag]
- **Impact**: [Hoog/Medium/Laag - en wat er gebeurt]
- **Mitigatie**: [Wat we eraan doen]
- **Noodplan**: [Plan als het risico zich voordoet]
- **Eigenaar**: [Wie is verantwoordelijk]
- **Status**: [Open/Wordt gemitigeerd/Gesloten]

**Risico 2: [Titel]**

[Vergelijkbare structuur]

## Technische Schuld

### Schuldregistraties

| Item | Type | Impact | Inspanning | Prioriteit |
|------|------|--------|------------|------------|
| [Schuld 1] | [Code/Architectuur/Testing] | [Hoog/Medium/Laag] | [Dagen] | [1-5] |

### Gedetailleerde Schuldregistraties

**Schuld 1: [Titel]**

- **Beschrijving**: [Wat moet worden opgelost]
- **Waarom het bestaat**: [Hoe is dit gebeurd]
- **Impact**: [Welke problemen het veroorzaakt]
- **Voorgestelde oplossing**: [Hoe het op te lossen]
- **Inspanningsschatting**: [Benodigde tijd]
- **Prioriteit**: [Wanneer moeten we het oplossen]

### Schuldafbouwplan

| Kwartaal | Te Adresseren Schuld | Verwachte Impact |
|----------|---------------------|------------------|
| Q1 2024 | [Items 1, 2] | [Verbetering in X] |

## Bekende Problemen

### Openstaande Problemen

| Probleem | Ernst | Workaround | Doel Oplossingsdatum |
|----------|-------|------------|---------------------|
| [Probleem 1] | [Hoog/Medium/Laag] | [Indien beschikbaar] | [Datum] |

### Beperkingen

| Beperking | Impact | Motivatie | Toekomstplannen |
|-----------|--------|-----------|-----------------|
| [Beperking 1] | [Effect] | [Waarom het bestaat] | [Wanneer/of te adresseren] |

## Beveiligingskwetsbaarheden

### Bekende Kwetsbaarheden

| CVE | Component | Ernst | Status | Mitigatie |
|-----|-----------|-------|--------|-----------|
| [CVE-ID] | [Bibliotheek] | [Kritiek/Hoog/Medium] | [Open/Opgelost] | [Genomen maatregelen] |

## Prestatieproblemen

| Probleem | Impact | Workaround | Oplossingsplan |
|----------|--------|------------|----------------|
| [Probleem] | [Gebruikersimpact] | [Tijdelijke oplossing] | [Permanente oplossing] |`,
      `# 11. Risico's en Technische Schuld`
    ]
  },
  '12_glossary': {
    markdown: [
      `# 12. Woordenlijst

**Doel**: Definieert belangrijke zakelijke en technische termen om consistente terminologie te waarborgen.

## Zakelijke Termen

| Term | Definitie |
|------|-----------|
| [Zakelijke Term 1] | [Duidelijke, beknopte definitie] |
| [Zakelijke Term 2] | [Definitie] |

## Technische Termen

| Term | Definitie | Synoniemen |
|------|-----------|------------|
| [Technische Term 1] | [Definitie] | [Alternatieve namen] |
| [Technische Term 2] | [Definitie] | [Alternatieve namen] |

## Afkortingen en Acroniemen

| Afkorting | Volledige Naam | Context |
|-----------|----------------|---------|
| API | Application Programming Interface | [Wanneer/waar gebruikt] |
| SLA | Service Level Agreement | [Context] |
| JWT | JSON Web Token | [Gebruik] |

## Bedrijfsconcepten

| Concept | Beschrijving | Gerelateerde Termen |
|---------|--------------|---------------------|
| [Concept 1] | [Gedetailleerde uitleg] | [Gerelateerde concepten] |

## Systeemspecifieke Termen

| Term | Definitie | Voorbeeld |
|------|-----------|-----------|
| [Systeemterm 1] | [Wat het betekent in dit systeem] | [Gebruiksvoorbeeld] |

## Verouderde Termen

| Oude Term | Vervangen door | Reden |
|-----------|----------------|-------|
| [Oude term] | [Nieuwe term] | [Waarom gewijzigd] |

---

**Opmerking**: Houd deze woordenlijst up-to-date wanneer nieuwe termen verschijnen. Link vanuit andere delen van de documentatie naar deze sectie wanneer deze termen worden gebruikt.`
    ]
  }
};
