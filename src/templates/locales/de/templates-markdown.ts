/**
 * German Templates
 *
 * Contains all arc42 section templates in German.
 * Based on the official arc42 German template from vendor/arc42-template/DE/.
 *
 * @module templates/locales/de/templates
 */

import type { Arc42Section } from '../../../types.js';

/**
 * Get the German template for a specific section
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
  return `# 1. Einführung und Ziele

## Aufgabenstellung

**Inhalt**: Kurzbeschreibung der fachlichen Aufgabenstellung, treibenden Kräfte, Extrakt (oder Abstract) der Anforderungen.
Verweis auf (hoffentlich vorliegende) Anforderungsdokumente (mit Versionsbezeichnungen und Ablageorten).

**Motivation**: Aus Sicht der späteren Nutzung ist die Unterstützung einer fachlichen Aufgabe oder Verbesserung der Qualität der eigentliche Beweggrund, ein neues System zu schaffen oder ein bestehendes zu modifizieren.

### Wesentliche Anforderungen

<!-- Listen Sie die Top 3-5 funktionalen Anforderungen auf -->

| ID | Anforderung | Priorität |
|----|-------------|-----------|
| ANF-1 | [Kurze Beschreibung] | Hoch |
| ANF-2 | [Kurze Beschreibung] | Mittel |

### Features

<!-- Wesentliche Features des Systems -->

- Feature 1: [Beschreibung]
- Feature 2: [Beschreibung]

## Qualitätsziele

**Inhalt**: Die Top-3 bis Top-5 der Qualitätsanforderungen für die Architektur, deren Erfüllung oder Einhaltung den maßgeblichen Stakeholdern besonders wichtig sind.
Gemeint sind hier wirklich Qualitätsziele, die nicht unbedingt mit den Zielen des Projekts übereinstimmen.

<!-- Basierend auf ISO 25010:2023, priorisieren Sie Qualitäten wie: -->
<!-- Performance, Sicherheit, Zuverlässigkeit, Wartbarkeit, Benutzbarkeit, etc. -->

| Priorität | Qualitätsziel | Motivation |
|-----------|---------------|------------|
| 1 | [z.B. Performance] | [Warum dies kritisch ist] |
| 2 | [z.B. Sicherheit] | [Warum dies kritisch ist] |
| 3 | [z.B. Wartbarkeit] | [Warum dies kritisch ist] |

## Stakeholder

**Inhalt**: Expliziter Überblick über die Stakeholder des Systems - über alle Personen, Rollen oder Organisationen -, die die Architektur kennen sollten oder von der Architektur überzeugt werden müssen, mit der Architektur oder dem Code arbeiten, die Dokumentation der Architektur für ihre eigene Arbeit benötigen, oder Entscheidungen über das System und dessen Entwicklung treffen.

Nennen Sie, was sie jeweils von dieser Dokumentation brauchen. Wiederholen Sie nicht ihre Anforderungen an das System.

| Rolle | Kontakt | Erwartungshaltung |
|-------|---------|-------------------|
| Product Owner | [Name/Email] | [z. B. Aufgabenstellung und Qualitätsziele (Abschnitt 1)] |
| Entwicklungsteam | [Teamname] | [z. B. Bausteine und Laufzeitszenarien (Abschnitte 5 und 6)] |
| Betrieb | [Team/Person] | [z. B. Verteilungssicht sowie Konzepte für Monitoring und Logging (Abschnitte 7 und 8)] |
| Management | [Name/Email] | [z. B. Gründe für Entscheidungen sowie Risiken (Abschnitte 9 und 11)] |

**Weiterführende Informationen**

Siehe [Einführung und Ziele](https://docs.arc42.org/section-1/) in der arc42 Dokumentation.
`;
}

function getArchitectureConstraintsTemplate(): string {
  return `# 2. Randbedingungen

**Inhalt**: Randbedingungen und Vorgaben, die ihre Freiheiten bezüglich Entwurf, Implementierung oder Ihres Entwicklungsprozesses einschränken.
Diese Randbedingungen gelten manchmal organisations- oder firmenweit über die Grenzen einzelner Systeme hinweg.

**Motivation**: Für eine tragfähige Architektur sollten Sie genau wissen, wo Ihre Freiheitsgrade bezüglich der Entwurfsentscheidungen liegen und wo Sie Randbedingungen beachten müssen.

## Technische Randbedingungen

| Randbedingung | Erläuterung |
|---------------|-------------|
| [z.B. Muss auf Linux laufen] | [Warum diese Einschränkung existiert] |
| [z.B. Java 17 minimum] | [Organisatorische Anforderung] |

## Organisatorische Randbedingungen

| Randbedingung | Erläuterung |
|---------------|-------------|
| [z.B. Teamgröße: 5 Entwickler] | [Auswirkung auf die Architektur] |
| [z.B. Zeitrahmen: 6 Monate] | [Liefereinschränkungen] |

## Konventionen

| Konvention | Erläuterung |
|------------|-------------|
| [z.B. Code-Stil: Google Java Style] | [Link zur Style-Guide] |
| [z.B. Dokumentation: arc42] | [Dokumentationsanforderungen] |

**Weiterführende Informationen**

Siehe [Randbedingungen](https://docs.arc42.org/section-2/) in der arc42 Dokumentation.
`;
}

function getContextAndScopeTemplate(): string {
  return `# 3. Kontextabgrenzung

**Inhalt**: Die Kontextabgrenzung grenzt das System gegen alle Kommunikationspartner (Nachbarsysteme und Benutzerrollen) ab.
Sie legt damit die externen Schnittstellen fest und zeigt damit auch die Verantwortlichkeit (Scope) Ihres Systems.

## Fachlicher Kontext

**Inhalt**: Festlegung **aller** Kommunikationsbeziehungen (Nutzer, IT-Systeme, ...) mit Erklärung der fachlichen Ein- und Ausgabedaten oder Schnittstellen.

<!-- Fügen Sie hier ein Kontextdiagramm ein (PlantUML, Mermaid, oder Bild) -->

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Context.puml

Person(benutzer, "Benutzer", "Systembenutzer")
System(system, "Ihr System", "Beschreibung")
System_Ext(extern, "Externes System", "Beschreibung")

Rel(benutzer, system, "Nutzt")
Rel(system, extern, "Ruft auf")
@enduml
\`\`\`

| Kommunikationsbeziehung | Eingabe | Ausgabe |
|-------------------------|---------|---------|
| [Benutzer/Systemname] | [Was sie senden] | [Was sie empfangen] |

## Technischer Kontext

**Inhalt**: Technische Schnittstellen (Kanäle, Übertragungsmedien) zwischen dem System und seiner Umwelt.

<!-- Technische Infrastruktur mit Protokollen -->

| Partner | Kanal | Protokoll |
|---------|-------|-----------|
| [Systemname] | [z.B. REST API] | [z.B. HTTPS, JSON] |
| [Systemname] | [z.B. Message Queue] | [z.B. AMQP] |

**Weiterführende Informationen**

Siehe [Kontextabgrenzung](https://docs.arc42.org/section-3/) in der arc42 Dokumentation.
`;
}

function getSolutionStrategyTemplate(): string {
  return `# 4. Lösungsstrategie

**Inhalt**: Kurzer Überblick über die grundlegenden Entscheidungen und Lösungsansätze, die Entwurf und Implementierung des Systems prägen.

Hierzu gehören:

- Technologieentscheidungen
- Entscheidungen über die Top-Level-Zerlegung des Systems
- Entscheidungen zur Erreichung der wichtigsten Qualitätsanforderungen
- Relevante organisatorische Entscheidungen

## Technologieentscheidungen

| Entscheidung | Wahl | Begründung |
|--------------|------|------------|
| Programmiersprache | [z.B. TypeScript] | [Warum diese Wahl] |
| Framework | [z.B. NestJS] | [Warum diese Wahl] |
| Datenbank | [z.B. PostgreSQL] | [Warum diese Wahl] |

## Top-Level-Zerlegung

Beschreiben Sie die High-Level-Struktur:

- [z.B. Schichtenarchitektur]
- [z.B. Microservices]
- [z.B. Event-driven]

## Strategien zur Erreichung der Qualitätsziele

| Qualitätsziel | Erreichungsstrategie |
|---------------|----------------------|
| [Performance] | [z.B. Caching, asynchrone Verarbeitung] |
| [Sicherheit] | [z.B. OAuth2, Verschlüsselung] |
| [Wartbarkeit] | [z.B. Clean Architecture, umfassende Tests] |

**Weiterführende Informationen**

Siehe [Lösungsstrategie](https://docs.arc42.org/section-4/) in der arc42 Dokumentation.
`;
}

function getBuildingBlockViewTemplate(): string {
  return `# 5. Bausteinsicht

**Inhalt**: Die Bausteinsicht zeigt die statische Zerlegung des Systems in Bausteine (Module, Komponenten, Subsysteme, Klassen, Schnittstellen, Pakete, Bibliotheken, Frameworks, Schichten, Partitionen, Tiers, Funktionen, Makros, Operationen, Datenstrukturen, ...) sowie deren Abhängigkeiten.

Diese Sicht sollte in jeder Architekturdokumentation vorhanden sein.
In der Analogie zum Hausbau bildet die Bausteinsicht den _Grundrissplan_.

## Ebene 1: Whitebox Gesamtsystem

**Inhalt**: Die Whitebox-Beschreibung zeigt die interne Struktur des Gesamtsystems.

### Whitebox-Beschreibung

<!-- Fügen Sie hier ein Komponentendiagramm ein -->

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Container.puml

Container(web, "Webanwendung", "React", "Benutzeroberfläche")
Container(api, "API Server", "Node.js", "Geschäftslogik")
ContainerDb(db, "Datenbank", "PostgreSQL", "Datenspeicherung")

Rel(web, api, "Ruft auf", "REST/JSON")
Rel(api, db, "Liest/Schreibt", "SQL")
@enduml
\`\`\`

### Enthaltene Bausteine

| Baustein | Beschreibung |
|----------|--------------|
| [Komponente A] | [Verantwortung und Zweck] |
| [Komponente B] | [Verantwortung und Zweck] |

## Ebene 2: [Name des Subsystems]

**Inhalt**: Beschreiben Sie den inneren Aufbau (einiger) Bausteine aus Ebene 1 als Whitebox.

### Whitebox [Komponente A]

<!-- Beschreiben Sie die interne Struktur von Komponente A -->

| Baustein | Beschreibung |
|----------|--------------|
| [Sub-Komponente A.1] | [Verantwortung] |
| [Sub-Komponente A.2] | [Verantwortung] |

**Weiterführende Informationen**

Siehe [Bausteinsicht](https://docs.arc42.org/section-5/) in der arc42 Dokumentation.
`;
}

function getRuntimeViewTemplate(): string {
  return `# 6. Laufzeitsicht

**Inhalt**: Diese Sicht erklärt konkrete Abläufe und Beziehungen zwischen Bausteinen in Form von Szenarien aus den folgenden Bereichen:

- Wichtige Abläufe oder _Features_: Wie führen die Bausteine der Architektur die wichtigsten Abläufe durch?
- Interaktionen an kritischen externen Schnittstellen: Wie arbeiten Bausteine mit Nutzern und Nachbarsystemen zusammen?
- Betrieb und Administration: Inbetriebnahme, Start, Stop.
- Fehler- und Ausnahmeszenarien

## Szenario 1: [z.B. Benutzeranmeldung]

<!-- Beschreiben Sie das Laufzeitverhalten für ein wichtiges Szenario -->

\`\`\`plantuml
@startuml
actor Benutzer
participant "Webanwendung" as Web
participant "API Server" as API
participant "Auth-Service" as Auth
database "Benutzer-DB" as DB

Benutzer -> Web: Anmeldedaten eingeben
Web -> API: POST /auth/login
API -> Auth: Anmeldedaten validieren
Auth -> DB: Benutzer abfragen
DB --> Auth: Benutzerdaten
Auth --> API: JWT Token
API --> Web: Erfolg + Token
Web --> Benutzer: Dashboard
@enduml
\`\`\`

### Beschreibung

1. Benutzer gibt Anmeldedaten in der Webanwendung ein
2. Webanwendung sendet Login-Anfrage an API Server
3. API validiert Anmeldedaten gegen Auth-Service
4. Bei Erfolg wird JWT Token zurückgegeben

## Szenario 2: [z.B. Datenverarbeitung]

<!-- Dokumentieren Sie ein weiteres wichtiges Laufzeitszenario -->

### Beschreibung

_[Beschreiben Sie die Schritte und Interaktionen]_

**Weiterführende Informationen**

Siehe [Laufzeitsicht](https://docs.arc42.org/section-6/) in der arc42 Dokumentation.
`;
}

function getDeploymentViewTemplate(): string {
  return `# 7. Verteilungssicht

**Inhalt**: Die Verteilungssicht beschreibt die technische Infrastruktur, auf der Ihr System ausgeführt wird, mit Infrastrukturelementen wie Standorten, Umgebungen, Rechnern, Prozessoren, Kanälen und Netztopologien sowie sonstigen Bestandteilen, und die Abbildung von (Software-)Bausteinen auf diese Infrastruktur.

## Infrastruktur Ebene 1

**Inhalt**: Überblick über die Deployment-Infrastruktur.

\`\`\`plantuml
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Deployment.puml

Deployment_Node(cloud, "Cloud Provider", "AWS/Azure/GCP") {
    Deployment_Node(web_tier, "Web Tier") {
        Container(web, "Web Server", "nginx", "Statische Dateien + Reverse Proxy")
    }
    Deployment_Node(app_tier, "Application Tier") {
        Container(api, "API Server", "Node.js", "Geschäftslogik")
    }
    Deployment_Node(data_tier, "Data Tier") {
        ContainerDb(db, "Datenbank", "PostgreSQL", "Primärspeicher")
    }
}
@enduml
\`\`\`

### Begründung

_[Warum diese Deployment-Architektur gewählt wurde]_

### Qualitäts- und/oder Leistungsmerkmale

_[Wie dieses Deployment die Qualitätsziele unterstützt]_

### Zuordnung von Bausteinen zu Infrastruktur

_[Welcher Baustein auf welchem Infrastrukturelement läuft]_

## Infrastruktur Ebene 2

**Inhalt**: Detaillierte Ansicht spezifischer Deployment-Knoten.

### [Knotenname]

| Aspekt | Beschreibung |
|--------|--------------|
| Hardware | [z.B. 4 vCPU, 16GB RAM] |
| Software | [z.B. Ubuntu 22.04, Docker 24.x] |
| Netzwerk | [z.B. VPC, Security Groups] |

**Weiterführende Informationen**

Siehe [Verteilungssicht](https://docs.arc42.org/section-7/) in der arc42 Dokumentation.
`;
}

function getConceptsTemplate(): string {
  return `# 8. Querschnittliche Konzepte

**Inhalt**: Dieser Abschnitt beschreibt übergreifende, prinzipielle Regelungen und Lösungsansätze, die an mehreren Stellen (=_querschnittlich_) relevant sind.

Solche Konzepte betreffen oft mehrere Bausteine.

## Domänenmodell

<!-- Kern-Domänenkonzepte und ihre Beziehungen -->

\`\`\`plantuml
@startuml
class Benutzer {
  +id: UUID
  +email: String
  +name: String
}
class Bestellung {
  +id: UUID
  +status: BestellStatus
  +erstelltAm: DateTime
}
Benutzer "1" -- "*" Bestellung : erteilt
@enduml
\`\`\`

## Sicherheitskonzept

### Authentifizierung

_[Beschreiben Sie den Authentifizierungsansatz: JWT, OAuth2, etc.]_

### Autorisierung

_[Beschreiben Sie den Autorisierungsansatz: RBAC, ABAC, etc.]_

## Fehlerbehandlung

_[Beschreiben Sie, wie Fehler systemweit behandelt werden]_

- [z.B. Globaler Error Handler]
- [z.B. Strukturierte Fehlerantworten]
- [z.B. Fehlerprotokollierungsstrategie]

## Logging und Monitoring

| Aspekt | Ansatz |
|--------|--------|
| Logging | [z.B. Strukturierte JSON Logs, ELK Stack] |
| Metriken | [z.B. Prometheus, Grafana] |
| Tracing | [z.B. OpenTelemetry, Jaeger] |

## Teststrategie

| Typ | Umfang | Abdeckungsziel |
|-----|--------|----------------|
| Unit Tests | Einzelne Funktionen/Klassen | 80% |
| Integrationstests | Komponenteninteraktionen | Wichtige Pfade |
| E2E Tests | Vollständige User Journeys | Kritische Abläufe |

**Weiterführende Informationen**

Siehe [Querschnittliche Konzepte](https://docs.arc42.org/section-8/) in der arc42 Dokumentation.
`;
}

function getArchitectureDecisionsTemplate(): string {
  return `# 9. Architekturentscheidungen

**Inhalt**: Wichtige, teure, große oder riskante Architektur- oder Entwurfsentscheidungen inklusive der jeweiligen Begründungen.
Mit "Entscheidungen" meinen wir hier die Auswahl einer von mehreren Alternativen unter vorgegebenen Kriterien.

## ADR-001: [Entscheidungstitel]

### Status

_[Vorgeschlagen | Akzeptiert | Veraltet | Ersetzt]_

### Kontext

_[Beschreiben Sie das Problem, das diese Entscheidung motiviert]_

### Entscheidung

_[Beschreiben Sie die getroffene Entscheidung]_

### Konsequenzen

**Positiv:**

- [Vorteil 1]
- [Vorteil 2]

**Negativ:**

- [Nachteil 1]
- [Nachteil 2]

### Betrachtete Alternativen

| Alternative | Vorteile | Nachteile |
|-------------|----------|-----------|
| [Option A] | [Vorteile] | [Nachteile] |
| [Option B] | [Vorteile] | [Nachteile] |

---

## ADR-002: [Entscheidungstitel]

<!-- Verwenden Sie dasselbe Template für weitere Entscheidungen -->

**Weiterführende Informationen**

Siehe [Architekturentscheidungen](https://docs.arc42.org/section-9/) in der arc42 Dokumentation.
`;
}

function getQualityRequirementsTemplate(): string {
  return `# 10. Qualitätsanforderungen

**Inhalt**: Dieser Abschnitt enthält alle relevanten Qualitätsanforderungen.
Die wichtigsten davon haben Sie bereits in Abschnitt 1.2 (Qualitätsziele) hervorgehoben.

## Übersicht der Qualitätsanforderungen

<!-- Visuelle Darstellung der Qualitätsziele und ihrer Verfeinerungen -->

\`\`\`plantuml
@startmindmap
* Qualität
** Performance
*** Antwortzeit
*** Durchsatz
** Sicherheit
*** Authentifizierung
*** Autorisierung
** Wartbarkeit
*** Modularität
*** Testbarkeit
@endmindmap
\`\`\`

## Qualitätsszenarien

### Performance-Szenarien

| ID | Szenario | Erwartete Antwort | Priorität |
|----|----------|-------------------|-----------|
| PERF-1 | Benutzer fordert Dashboard unter normaler Last an | < 200ms | Hoch |
| PERF-2 | System verarbeitet 1000 gleichzeitige Benutzer | Keine Verschlechterung | Mittel |

### Sicherheits-Szenarien

| ID | Szenario | Erwartetes Verhalten | Priorität |
|----|----------|----------------------|-----------|
| SEC-1 | Ungültiger Anmeldeversuch | Kontosperre nach 5 Versuchen | Hoch |
| SEC-2 | Unautorisierter API-Zugriff | 401 Antwort, Audit protokolliert | Hoch |

### Wartbarkeits-Szenarien

| ID | Szenario | Erwarteter Aufwand | Priorität |
|----|----------|--------------------|-----------|
| MAINT-1 | Neuen Entity-Typ hinzufügen | < 2 Tage Entwicklung | Mittel |
| MAINT-2 | Abhängigkeitsversion aktualisieren | < 4 Stunden inkl. Tests | Mittel |

**Weiterführende Informationen**

Siehe [Qualitätsanforderungen](https://docs.arc42.org/section-10/) in der arc42 Dokumentation.
`;
}

function getTechnicalRisksTemplate(): string {
  return `# 11. Risiken und technische Schulden

**Inhalt**: Eine nach Prioritäten geordnete Liste der erkannten Architekturrisiken und/oder technischen Schulden.

> "Risikomanagement ist Projektmanagement für Erwachsene."  
> — Tim Lister, Atlantic Systems Guild

## Technische Risiken

| Risiko | Beschreibung | Wahrscheinlichkeit | Maßnahme |
|--------|--------------|--------------------|----------|
| [z.B. Ausfall externer API] | [Externer Service, von dem wir abhängen] | Mittel | [Circuit Breaker, Fallback] |
| [z.B. Datenverlust] | [Datenbankkorruption] | Niedrig | [Backups, Replikation] |

## Technische Schulden

| Element | Beschreibung | Auswirkung | Priorität |
|---------|--------------|------------|-----------|
| [z.B. Legacy-Authentifizierung] | [Altes Auth-System muss ersetzt werden] | Hoch | Mittel |
| [z.B. Fehlende Tests] | [Abdeckung unter Ziel in Modul X] | Mittel | Niedrig |

## Risiko-Monitoring

_[Beschreiben Sie, wie Risiken überwacht und überprüft werden]_

- [z.B. Wöchentliche Risiko-Review-Meetings]
- [z.B. Automatisierte Monitoring-Alarme]

**Weiterführende Informationen**

Siehe [Risiken und technische Schulden](https://docs.arc42.org/section-11/) in der arc42 Dokumentation.
`;
}

function getGlossaryTemplate(): string {
  return `# 12. Glossar

**Inhalt**: Die wesentlichen fachlichen und technischen Begriffe, die Stakeholder im Zusammenhang mit dem System verwenden.

Nutzen Sie das Glossar ebenfalls als Übersetzungsreferenz, falls Sie in mehrsprachigen Teams arbeiten.

## Fachliche Begriffe

| Begriff | Definition |
|---------|------------|
| [Fachbegriff 1] | [Klare, prägnante Definition] |
| [Fachbegriff 2] | [Klare, prägnante Definition] |

## Technische Begriffe

| Begriff | Definition |
|---------|------------|
| [Technischer Begriff 1] | [Klare, prägnante Definition] |
| [Technischer Begriff 2] | [Klare, prägnante Definition] |

## Abkürzungen

| Abkürzung | Bedeutung |
|-----------|-----------|
| API | Application Programming Interface |
| JWT | JSON Web Token |
| REST | Representational State Transfer |

**Weiterführende Informationen**

Siehe [Glossar](https://docs.arc42.org/section-12/) in der arc42 Dokumentation.
`;
}

/**
 * Get the German workflow guide
 */
export function getWorkflowGuide(): string {
  return `# arc42 Architektur-Dokumentation Workflow-Leitfaden

## Übersicht

Dieser Leitfaden hilft Ihnen, Ihre Softwarearchitektur mit dem arc42-Template zu dokumentieren. Das arc42-Template ist ein praktisches, bewährtes Template für die Dokumentation von Software- und Systemarchitekturen.

## Verfügbare Sprachen

Dieser arc42 MCP Server unterstützt mehrere Sprachen für die Dokumentation:

| Code | Sprache | Nativname |
|------|---------|-----------|
| EN | Englisch | English |
| DE | Deutsch | Deutsch |
| CZ | Tschechisch | Čeština |
| ES | Spanisch | Español |
| FR | Französisch | Français |
| IT | Italienisch | Italiano |
| NL | Niederländisch | Nederlands |
| PT | Portugiesisch | Português |
| RU | Russisch | Русский |
| UKR | Ukrainisch | Українська |
| ZH | Chinesisch | 中文 |
| VI | Vietnamesisch | Tiếng Việt |

## Erste Schritte

### Schritt 1: Workspace initialisieren

Verwenden Sie das \`arc42-init\`-Tool, um Ihren Dokumentations-Workspace zu erstellen:

\`\`\`
arc42-init(projectName: "Mein Projekt", language: "DE")
\`\`\`

Sie können eine andere Sprache mit dem ISO-Sprachcode angeben.

### Schritt 2: Status prüfen

Verwenden Sie \`arc42-status\`, um den aktuellen Stand Ihrer Dokumentation zu sehen:

\`\`\`
arc42-status()
\`\`\`

### Schritt 3: Abschnitts-Templates generieren

Verwenden Sie \`generate-template\`, um detaillierte Templates für jeden Abschnitt zu erhalten:

\`\`\`
generate-template(section: "01_introduction_and_goals", language: "DE")
\`\`\`

## Die 12 arc42-Abschnitte

1. **Einführung und Ziele** - Beginnen Sie hier! Definieren Sie, was Sie bauen und warum.
2. **Randbedingungen** - Was dürfen Sie NICHT tun?
3. **Kontextabgrenzung** - Was ist drin und was ist draußen?
4. **Lösungsstrategie** - High-Level Ansatz zur Problemlösung.
5. **Bausteinsicht** - Statische Struktur Ihres Systems.
6. **Laufzeitsicht** - Dynamisches Verhalten und Szenarien.
7. **Verteilungssicht** - Wie wird es deployed und betrieben?
8. **Querschnittliche Konzepte** - Muster, die im gesamten System verwendet werden.
9. **Architekturentscheidungen** - Wichtige Entscheidungen und ihre Begründung.
10. **Qualitätsanforderungen** - Konkrete Qualitätsszenarien.
11. **Risiken und technische Schulden** - Was könnte schiefgehen?
12. **Glossar** - Definieren Sie Ihre Begriffe.

## Best Practices

1. **Beginnen Sie mit Abschnitt 1** - Das Verständnis der Ziele ist fundamental
2. **Halten Sie es kurz** - arc42 ist pragmatisch, nicht bürokratisch
3. **Verwenden Sie Diagramme** - Ein Bild sagt mehr als tausend Worte
4. **Dokumentieren Sie Entscheidungen** - Ihr zukünftiges Ich wird Ihnen danken
5. **Iterieren Sie** - Architekturdokumentation ist nie "fertig"

## Verfügbare Tools

- \`arc42-init\` - Dokumentations-Workspace initialisieren
- \`arc42-status\` - Dokumentationsstatus prüfen
- \`generate-template\` - Abschnitts-Templates generieren
- \`update-section\` - Abschnittsinhalte aktualisieren
- \`edit-section\` - Einzelne Stellen eines Abschnitts ändern
- \`add-decision\` - Architekturentscheidung (ADR) ergänzen
- \`get-section\` - Abschnittsinhalte lesen
- \`arc42-check\` - Lücken und Widersprüche finden
- \`arc42-workflow-guide\` - Diesen Leitfaden anzeigen

## Ressourcen

- [arc42 Website](https://arc42.org/)
- [arc42 Dokumentation](https://docs.arc42.org/)
- [arc42 Beispiele](https://arc42.org/examples)
`;
}

/**
 * Get the German README content
 */
export function getReadmeContent(projectName?: string): string {
  const name = projectName || 'Projekt';
  return `# ${name} - Architektur-Dokumentation

Dieses Verzeichnis enthält die Architekturdokumentation für ${name}, basierend auf dem arc42-Template.

## Struktur

- \`sections/\` - Einzelne Abschnitts-Markdown-Dateien (12 Abschnitte)
- \`images/\` - Diagramme und Bilder
- \`arc42-documentation.md\` - Kombinierte Hauptdokumentation
- \`config.yaml\` - Konfiguration

## Die 12 arc42-Abschnitte

1. **Einführung und Ziele** - Anforderungen, Qualitätsziele, Stakeholder
2. **Randbedingungen** - Technische und organisatorische Randbedingungen
3. **Kontextabgrenzung** - Fachlicher und technischer Kontext
4. **Lösungsstrategie** - Grundlegende Entscheidungen und Strategien
5. **Bausteinsicht** - Statische Zerlegung
6. **Laufzeitsicht** - Dynamisches Verhalten
7. **Verteilungssicht** - Infrastruktur und Deployment
8. **Querschnittliche Konzepte** - Übergreifende Regelungen und Ansätze
9. **Architekturentscheidungen** - Wichtige Entscheidungen (ADRs)
10. **Qualitätsanforderungen** - Übersicht und Szenarien
11. **Risiken und technische Schulden** - Bekannte Probleme und Risiken
12. **Glossar** - Wichtige Begriffe

## Erste Schritte

1. Beginnen Sie mit Abschnitt 1: Einführung und Ziele
2. Arbeiten Sie die Abschnitte iterativ durch
3. Verwenden Sie Diagramme zur Veranschaulichung von Konzepten
4. Konzentrieren Sie sich auf Entscheidungen, nicht auf Implementierungsdetails

## Dokumentation generieren

Verwenden Sie die MCP-Tools für:

- Status prüfen: \`arc42-status\`
- Templates generieren: \`generate-template\`
- Abschnitte schreiben und bearbeiten: \`update-section\`, \`edit-section\`
- Entscheidungen festhalten: \`add-decision\`
- Lücken finden: \`arc42-check\`

## Ressourcen

- [arc42 Website](https://arc42.org/)
- [arc42 Dokumentation](https://docs.arc42.org/)
- [arc42 Beispiele](https://arc42.org/examples)
`;
}
