/**
 * Italian Templates
 *
 * Contains all arc42 section templates in Italian.
 * Based on the official arc42 Italian template from vendor/arc42-template/IT/.
 *
 * @module templates/locales/it/templates
 */

import type { Arc42Section } from '../../../types.js';

/**
 * Get the Italian template for a specific section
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
  return `# 1. Introduzione e obiettivi

## Panoramica dei requisiti

**Scopo**: Descrivere i requisiti rilevanti e le forze trainanti che gli architetti del software e il team di sviluppo devono considerare.

### Requisiti chiave

<!-- Elenca i 3-5 requisiti funzionali principali -->

| ID | Requisito | Priorità |
|----|-----------|----------|
| REQ-1 | [Breve descrizione] | Alta |
| REQ-2 | [Breve descrizione] | Media |

### Funzionalità

<!-- Funzionalità essenziali del sistema -->

- Funzionalità 1: [Descrizione]
- Funzionalità 2: [Descrizione]

## Obiettivi di qualità

**Scopo**: Definire i principali 3-5 obiettivi di qualità più importanti per gli stakeholder.

<!-- Basato su ISO 25010:2023, dare priorità a qualità come: -->
<!-- Prestazioni, Sicurezza, Affidabilità, Manutenibilità, Usabilità, ecc. -->

| Priorità | Obiettivo di qualità | Motivazione |
|----------|----------------------|-------------|
| 1 | [es. Prestazioni] | [Perché è critico] |
| 2 | [es. Sicurezza] | [Perché è critico] |
| 3 | [es. Manutenibilità] | [Perché è critico] |

## Stakeholders

**Scopo**: Identificare tutti coloro che dovrebbero conoscere l'architettura.

Indicare di che cosa ciascuno ha bisogno in questa documentazione. Non ripetere i suoi requisiti per il sistema.

| Ruolo/Nome | Contatto | Aspettative |
|------------|----------|-------------|
| Product Owner | [Nome/Email] | [ad es. panoramica dei requisiti e obiettivi di qualità (sezione 1)] |
| Team di Sviluppo | [Nome del team] | [ad es. building block e scenari di runtime (sezioni 5 e 6)] |
| Operations | [Team/Persona] | [ad es. vista di deployment e concetti di monitoraggio e logging (sezioni 7 e 8)] |
| Management | [Nome/Email] | [ad es. motivi delle decisioni e rischi (sezioni 9 e 11)] |

**Ulteriori Informazioni**

Vedi [Introduzione e obiettivi](https://docs.arc42.org/section-1/) nella documentazione arc42.
`;
}

function getArchitectureConstraintsTemplate(): string {
  return `# 2. Vincoli di architettura

**Scopo**: Documentare qualsiasi requisito che limiti gli architetti nella loro libertà di decisioni di progettazione e implementazione.

## Vincoli Tecnici

| Vincolo | Spiegazione |
|---------|-------------|
| [es. Deve funzionare su Linux] | [Perché esiste questo vincolo] |
| [es. Java 17 minimo] | [Requisito organizzativo] |

## Vincoli Organizzativi

| Vincolo | Spiegazione |
|---------|-------------|
| [es. Dimensione del team: 5 sviluppatori] | [Impatto sull'architettura] |
| [es. Timeline: 6 mesi] | [Vincoli di consegna] |

## Convenzioni

| Convenzione | Spiegazione |
|-------------|-------------|
| [es. Stile di codice: Google Java Style] | [Link alla guida di stile] |
| [es. Documentazione: arc42] | [Requisiti di documentazione] |

**Ulteriori Informazioni**

Vedi [Vincoli di architettura](https://docs.arc42.org/section-2/) nella documentazione arc42.
`;
}

function getContextAndScopeTemplate(): string {
  return `# 3. Ambito e contesto del sistema

**Scopo**: Delimita il sistema dai suoi partner di comunicazione (sistemi e utenti vicini).

## Contesto di Business

**Scopo**: Specifica tutti i partner di comunicazione (utenti, sistemi IT, ...) con spiegazioni di input e output specifici del dominio.

<!-- Aggiungi qui un diagramma di contesto (PlantUML, Mermaid, o immagine) -->

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Context.puml

Person(user, "Utente", "Utente del sistema")
System(system, "Il Tuo Sistema", "Descrizione")
System_Ext(external, "Sistema Esterno", "Descrizione")

Rel(user, system, "Utilizza")
Rel(system, external, "Chiama")
@enduml
\`\`\`

| Partner | Input | Output |
|---------|-------|--------|
| [Nome Utente/Sistema] | [Cosa inviano] | [Cosa ricevono] |

## Contesto Tecnico

**Scopo**: Specifica i canali tecnici e i protocolli tra il sistema e il suo contesto.

<!-- Infrastruttura tecnica con protocolli -->

| Partner | Canale | Protocollo |
|---------|--------|------------|
| [Nome Sistema] | [es. REST API] | [es. HTTPS, JSON] |
| [Nome Sistema] | [es. Coda Messaggi] | [es. AMQP] |

**Ulteriori Informazioni**

Vedi [Ambito e contesto del sistema](https://docs.arc42.org/section-3/) nella documentazione arc42.
`;
}

function getSolutionStrategyTemplate(): string {
  return `# 4. Strategia della soluzione

**Scopo**: Riepilogo delle decisioni fondamentali e delle strategie di soluzione che modellano l'architettura del sistema.

## Decisioni Tecnologiche

| Decisione | Scelta | Motivazione |
|-----------|--------|-------------|
| Linguaggio di Programmazione | [es. TypeScript] | [Perché questa scelta] |
| Framework | [es. NestJS] | [Perché questa scelta] |
| Database | [es. PostgreSQL] | [Perché questa scelta] |

## Scomposizione di Alto Livello

Descrivi la struttura di alto livello:

- [es. Architettura a livelli]
- [es. Microservizi]
- [es. Event-driven]

## Strategie per il Raggiungimento della Qualità

| Obiettivo di Qualità | Strategia di Raggiungimento |
|----------------------|-----------------------------|
| [Prestazioni] | [es. Caching, elaborazione asincrona] |
| [Sicurezza] | [es. OAuth2, crittografia a riposo] |
| [Manutenibilità] | [es. Clean architecture, test completi] |

**Ulteriori Informazioni**

Vedi [Strategia della soluzione](https://docs.arc42.org/section-4/) nella documentazione arc42.
`;
}

function getBuildingBlockViewTemplate(): string {
  return `# 5. Building Block View

**Scopo**: Scomposizione statica del sistema in building block con le loro dipendenze.

## Livello 1: Sistema Complessivo

**Scopo**: La descrizione white box mostra la struttura interna del sistema complessivo.

### Descrizione White Box

<!-- Aggiungi qui un diagramma dei componenti -->

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Container.puml

Container(web, "Applicazione Web", "React", "Interfaccia utente")
Container(api, "Server API", "Node.js", "Logica di business")
ContainerDb(db, "Database", "PostgreSQL", "Archiviazione dati")

Rel(web, api, "Chiama", "REST/JSON")
Rel(api, db, "Legge/Scrive", "SQL")
@enduml
\`\`\`

### Building Block Contenuti

| Building Block | Descrizione |
|----------------|-------------|
| [Componente A] | [Responsabilità e scopo] |
| [Componente B] | [Responsabilità e scopo] |

## Livello 2: [Nome Sottosistema]

**Scopo**: Scomporre i componenti principali in building block più piccoli.

### White Box [Componente A]

<!-- Descrivi la struttura interna del Componente A -->

| Building Block | Descrizione |
|----------------|-------------|
| [Sotto-componente A.1] | [Responsabilità] |
| [Sotto-componente A.2] | [Responsabilità] |

**Ulteriori Informazioni**

Vedi [Building Block View](https://docs.arc42.org/section-5/) nella documentazione arc42.
`;
}

function getRuntimeViewTemplate(): string {
  return `# 6. Runtime View

**Scopo**: Documentare il comportamento e l'interazione dei building block durante l'esecuzione.

## Scenario 1: [es. Login Utente]

<!-- Descrivi il comportamento runtime per uno scenario chiave -->

\`\`\`plantuml
@startuml
actor Utente
participant "App Web" as Web
participant "Server API" as API
participant "Servizio Auth" as Auth
database "DB Utenti" as DB

Utente -> Web: Inserisce credenziali
Web -> API: POST /auth/login
API -> Auth: Valida credenziali
Auth -> DB: Query utente
DB --> Auth: Dati utente
Auth --> API: Token JWT
API --> Web: Successo + token
Web --> Utente: Dashboard
@enduml
\`\`\`

### Descrizione

1. L'utente inserisce le credenziali nell'applicazione web
2. L'app web invia la richiesta di login al server API
3. L'API valida le credenziali tramite il servizio di autenticazione
4. In caso di successo, viene restituito il token JWT

## Scenario 2: [es. Elaborazione Dati]

<!-- Documenta un altro scenario runtime importante -->

### Descrizione

_[Descrivi i passaggi e le interazioni]_

**Ulteriori Informazioni**

Vedi [Runtime View](https://docs.arc42.org/section-6/) nella documentazione arc42.
`;
}

function getDeploymentViewTemplate(): string {
  return `# 7. Deployment View

**Scopo**: Infrastruttura tecnica con ambienti, computer, processori, topologie.

## Livello Infrastruttura 1

**Scopo**: Panoramica dell'infrastruttura di deployment.

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Deployment.puml

Deployment_Node(cloud, "Cloud Provider", "AWS/Azure/GCP") {
    Deployment_Node(web_tier, "Livello Web") {
        Container(web, "Server Web", "nginx", "File statici + reverse proxy")
    }
    Deployment_Node(app_tier, "Livello Applicazione") {
        Container(api, "Server API", "Node.js", "Logica di business")
    }
    Deployment_Node(data_tier, "Livello Dati") {
        ContainerDb(db, "Database", "PostgreSQL", "Storage primario")
    }
}
@enduml
\`\`\`

### Motivazione

_[Perché è stata scelta questa architettura di deployment]_

### Caratteristiche di Qualità e Prestazioni

_[Come questo deployment supporta gli obiettivi di qualità]_

### Mappatura dei Building Block sull'Infrastruttura

_[Quale building block viene eseguito su quale elemento dell'infrastruttura]_

## Livello Infrastruttura 2

**Scopo**: Vista dettagliata di nodi di deployment specifici.

### [Nome Nodo]

| Aspetto | Descrizione |
|---------|-------------|
| Hardware | [es. 4 vCPU, 16GB RAM] |
| Software | [es. Ubuntu 22.04, Docker 24.x] |
| Rete | [es. VPC, security groups] |

**Ulteriori Informazioni**

Vedi [Deployment View](https://docs.arc42.org/section-7/) nella documentazione arc42.
`;
}

function getConceptsTemplate(): string {
  return `# 8. Concetti trasversali

**Scopo**: Normative generali e idee di soluzione rilevanti in più building block.

## Modello di Dominio

<!-- Concetti fondamentali del dominio e le loro relazioni -->

\`\`\`plantuml
@startuml
class Utente {
  +id: UUID
  +email: String
  +nome: String
}
class Ordine {
  +id: UUID
  +stato: StatoOrdine
  +creatoA: DateTime
}
Utente "1" -- "*" Ordine : effettua
@enduml
\`\`\`

## Concetto di Sicurezza

### Autenticazione

_[Descrivi l'approccio di autenticazione: JWT, OAuth2, ecc.]_

### Autorizzazione

_[Descrivi l'approccio di autorizzazione: RBAC, ABAC, ecc.]_

## Gestione Errori

_[Descrivi come gli errori sono gestiti nel sistema]_

- [es. Gestore errori globale]
- [es. Risposte di errore strutturate]
- [es. Strategia di logging degli errori]

## Logging e Monitoraggio

| Aspetto | Approccio |
|---------|-----------|
| Logging | [es. Log JSON strutturati, stack ELK] |
| Metriche | [es. Prometheus, Grafana] |
| Tracing | [es. OpenTelemetry, Jaeger] |

## Strategia di Testing

| Tipo | Ambito | Obiettivo Copertura |
|------|--------|---------------------|
| Test Unitari | Funzioni/classi individuali | 80% |
| Test di Integrazione | Interazioni tra componenti | Percorsi chiave |
| Test E2E | Percorsi utente completi | Flussi critici |

**Ulteriori Informazioni**

Vedi [Concetti trasversali](https://docs.arc42.org/section-8/) nella documentazione arc42.
`;
}

function getArchitectureDecisionsTemplate(): string {
  return `# 9. Decisioni di progettazione

**Scopo**: Documentare decisioni architetturali importanti, costose, su larga scala o rischiose.

## ADR-001: [Titolo Decisione]

### Stato

_[Proposto | Accettato | Deprecato | Sostituito]_

### Contesto

_[Descrivi il problema che motiva questa decisione]_

### Decisione

_[Descrivi la decisione presa]_

### Conseguenze

**Positive:**

- [Beneficio 1]
- [Beneficio 2]

**Negative:**

- [Svantaggio 1]
- [Svantaggio 2]

### Alternative Considerate

| Alternativa | Pro | Contro |
|-------------|-----|--------|
| [Opzione A] | [Benefici] | [Svantaggi] |
| [Opzione B] | [Benefici] | [Svantaggi] |

---

## ADR-002: [Titolo Decisione]

<!-- Usa lo stesso template per decisioni aggiuntive -->

**Ulteriori Informazioni**

Vedi [Decisioni di progettazione](https://docs.arc42.org/section-9/) nella documentazione arc42.
`;
}

function getQualityRequirementsTemplate(): string {
  return `# 10. Requisiti di Qualità

**Scopo**: Requisiti di qualità concreti con scenari per la valutazione.

## Albero di qualità

<!-- Rappresentazione visiva degli obiettivi di qualità e dei loro raffinamenti -->

\`\`\`plantuml
@startmindmap
* Qualità
** Prestazioni
*** Tempo di Risposta
*** Throughput
** Sicurezza
*** Autenticazione
*** Autorizzazione
** Manutenibilità
*** Modularità
*** Testabilità
@endmindmap
\`\`\`

## Scenari di qualità

### Scenari di Prestazioni

| ID | Scenario | Risposta Attesa | Priorità |
|----|----------|-----------------|----------|
| PERF-1 | L'utente richiede la dashboard sotto carico normale | < 200ms | Alta |
| PERF-2 | Il sistema gestisce 1000 utenti concorrenti | Nessun degrado | Media |

### Scenari di Sicurezza

| ID | Scenario | Comportamento Atteso | Priorità |
|----|----------|----------------------|----------|
| SEC-1 | Tentativo di login non valido | Blocco account dopo 5 tentativi | Alta |
| SEC-2 | Accesso API non autorizzato | Risposta 401, audit loggato | Alta |

### Scenari di Manutenibilità

| ID | Scenario | Sforzo Atteso | Priorità |
|----|----------|---------------|----------|
| MAINT-1 | Aggiunta nuovo tipo di entità | < 2 giorni di sviluppo | Media |
| MAINT-2 | Aggiornamento versione dipendenza | < 4 ore inclusi test | Media |

**Ulteriori Informazioni**

Vedi [Requisiti di Qualità](https://docs.arc42.org/section-10/) nella documentazione arc42.
`;
}

function getTechnicalRisksTemplate(): string {
  return `# 11. Rischi e debiti tecnici

**Scopo**: Identificare e tracciare rischi tecnici noti e debiti tecnici accumulati.

## Rischi Tecnici

| Rischio | Descrizione | Probabilità | Mitigazione |
|---------|-------------|-------------|-------------|
| [es. Guasto API di terze parti] | [Servizio esterno da cui dipendiamo] | Media | [Circuit breaker, fallback] |
| [es. Perdita dati] | [Corruzione database] | Bassa | [Backup, replica] |

## Debito Tecnico

| Elemento | Descrizione | Impatto | Priorità |
|----------|-------------|---------|----------|
| [es. Autenticazione legacy] | [Vecchio sistema auth da sostituire] | Alto | Media |
| [es. Test mancanti] | [Copertura sotto target nel modulo X] | Medio | Bassa |

## Monitoraggio dei Rischi

_[Descrivi come i rischi vengono monitorati e revisionati]_

- [es. Riunioni settimanali di revisione rischi]
- [es. Allarmi di monitoraggio automatici]

**Ulteriori Informazioni**

Vedi [Rischi e debiti tecnici](https://docs.arc42.org/section-11/) nella documentazione arc42.
`;
}

function getGlossaryTemplate(): string {
  return `# 12. Glossario

**Scopo**: Definire i termini importanti di dominio e tecnici utilizzati nella documentazione dell'architettura.

## Termini di Dominio

| Termine | Definizione |
|---------|-------------|
| [Termine Dominio 1] | [Definizione chiara e concisa] |
| [Termine Dominio 2] | [Definizione chiara e concisa] |

## Termini Tecnici

| Termine | Definizione |
|---------|-------------|
| [Termine Tecnico 1] | [Definizione chiara e concisa] |
| [Termine Tecnico 2] | [Definizione chiara e concisa] |

## Abbreviazioni

| Abbreviazione | Significato |
|---------------|-------------|
| API | Application Programming Interface |
| JWT | JSON Web Token |
| REST | Representational State Transfer |

**Ulteriori Informazioni**

Vedi [Glossario](https://docs.arc42.org/section-12/) nella documentazione arc42.
`;
}

/**
 * Get the Italian workflow guide
 */
export function getWorkflowGuide(): string {
  return `# Guida al Workflow della Documentazione di Architettura arc42

## Panoramica

Questa guida ti aiuta a documentare la tua architettura software usando il template arc42. Il template arc42 è un template pratico e collaudato per documentare architetture software e di sistema.

## Lingue Disponibili

Questo arc42 MCP Server supporta più lingue per la documentazione:

| Codice | Lingua | Nome Nativo |
|--------|--------|-------------|
| EN | Inglese | English |
| DE | Tedesco | Deutsch |
| CZ | Ceco | Čeština |
| ES | Spagnolo | Español |
| FR | Francese | Français |
| IT | Italiano | Italiano |
| NL | Olandese | Nederlands |
| PT | Portoghese | Português |
| RU | Russo | Русский |
| UKR | Ucraino | Українська |
| ZH | Cinese | 中文 |
| VI | Vietnamita | Tiếng Việt |

## Per Iniziare

### Passo 1: Inizializza il Workspace

Usa lo strumento \`arc42-init\` per creare il tuo workspace di documentazione:

\`\`\`
arc42-init(projectName: "Il Mio Progetto", language: "IT")
\`\`\`

Puoi specificare una lingua diversa usando il codice ISO della lingua.

### Passo 2: Controlla lo Stato

Usa \`arc42-status\` per vedere lo stato attuale della tua documentazione:

\`\`\`
arc42-status()
\`\`\`

### Passo 3: Genera Template per le Sezioni

Usa \`generate-template\` per ottenere template dettagliati per ogni sezione:

\`\`\`
generate-template(section: "01_introduction_and_goals", language: "IT")
\`\`\`

## Le 12 Sezioni arc42

1. **Introduzione e obiettivi** - Inizia da qui! Definisci cosa stai costruendo e perché.
2. **Vincoli di architettura** - Cosa NON puoi fare?
3. **Ambito e contesto del sistema** - Cosa è dentro e cosa è fuori?
4. **Strategia della soluzione** - Approccio di alto livello per risolvere il problema.
5. **Building Block View** - Struttura statica del tuo sistema.
6. **Runtime View** - Comportamento dinamico e scenari.
7. **Deployment View** - Come viene deployato e operato?
8. **Concetti trasversali** - Pattern usati in tutto il sistema.
9. **Decisioni di progettazione** - Decisioni importanti e le loro motivazioni.
10. **Requisiti di Qualità** - Scenari di qualità concreti.
11. **Rischi e debiti tecnici** - Cosa potrebbe andare storto?
12. **Glossario** - Definisci i tuoi termini.

## Best Practice

1. **Inizia dalla Sezione 1** - Comprendere gli obiettivi è fondamentale
2. **Mantienilo conciso** - arc42 è pragmatico, non burocratico
3. **Usa diagrammi** - Un'immagine vale più di mille parole
4. **Documenta le decisioni** - Il te stesso del futuro ti ringrazierà
5. **Itera** - La documentazione dell'architettura non è mai "finita"

## Strumenti Disponibili

- \`arc42-init\` - Inizializza il workspace di documentazione
- \`arc42-status\` - Controlla lo stato della documentazione
- \`generate-template\` - Genera template per le sezioni
- \`update-section\` - Aggiorna il contenuto delle sezioni
- \`edit-section\` - Modifica parti di una sezione
- \`add-decision\` - Aggiungi una decisione architetturale (ADR)
- \`get-section\` - Leggi il contenuto delle sezioni
- \`arc42-check\` - Trova lacune e contraddizioni
- \`arc42-workflow-guide\` - Mostra questa guida

## Risorse

- [Sito web arc42](https://arc42.org/)
- [Documentazione arc42](https://docs.arc42.org/)
- [Esempi arc42](https://arc42.org/examples)
`;
}

/**
 * Get the Italian README content
 */
export function getReadmeContent(projectName?: string): string {
  const name = projectName || 'Progetto';
  return `# ${name} - Documentazione dell'Architettura

Questa directory contiene la documentazione dell'architettura per ${name}, basata sul template arc42.

## Struttura

- \`sections/\` - File markdown delle singole sezioni (12 sezioni)
- \`images/\` - Diagrammi e immagini
- \`arc42-documentation.md\` - Documentazione principale combinata
- \`config.yaml\` - Configurazione

## Le 12 Sezioni arc42

1. **Introduzione e obiettivi** - Requisiti, obiettivi di qualità, stakeholder
2. **Vincoli di architettura** - Vincoli tecnici e organizzativi
3. **Ambito e contesto del sistema** - Contesto di business e tecnico
4. **Strategia della soluzione** - Decisioni e strategie fondamentali
5. **Building Block View** - Decomposizione statica
6. **Runtime View** - Comportamento dinamico
7. **Deployment View** - Infrastruttura e deployment
8. **Concetti trasversali** - Regole e approcci trasversali
9. **Decisioni di progettazione** - Decisioni importanti (ADR)
10. **Requisiti di Qualità** - Albero della qualità e scenari
11. **Rischi e debiti tecnici** - Problemi noti e rischi
12. **Glossario** - Termini importanti

## Per Iniziare

1. Inizia dalla Sezione 1: Introduzione e obiettivi
2. Lavora attraverso le sezioni iterativamente
3. Usa diagrammi per illustrare i concetti
4. Concentrati sulle decisioni, non sui dettagli implementativi

## Generare la Documentazione

Usa gli strumenti MCP per:

- Controllare lo stato: \`arc42-status\`
- Generare template: \`generate-template\`
- Scrivere e modificare le sezioni: \`update-section\`, \`edit-section\`
- Registrare le decisioni: \`add-decision\`
- Trovare lacune: \`arc42-check\`

## Risorse

- [Sito web arc42](https://arc42.org/)
- [Documentazione arc42](https://docs.arc42.org/)
- [Esempi arc42](https://arc42.org/examples)
`;
}
