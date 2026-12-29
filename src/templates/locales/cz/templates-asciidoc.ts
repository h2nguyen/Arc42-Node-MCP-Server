/**
 * Czech Templates - AsciiDoc Format
 *
 * Contains all arc42 section templates in Czech using AsciiDoc syntax.
 * Based on the official arc42 templates from vendor/arc42-template.
 *
 * @module templates/locales/cz/templates-asciidoc
 */

import type { Arc42Section } from '../../../types.js';

/**
 * Get the Czech AsciiDoc template for a specific section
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
  return `= 1. Úvod a cíle

== Přehled požadavků

*Účel*: Shrnuje klíčové požadavky a omezení, se kterými musí softwaroví architekti i vývojový tým počítat.

=== Klíčové požadavky

// Uveďte 3-5 hlavních funkčních požadavků

[options="header",cols="1,3,1"]
|===
|ID |Požadavek |Priorita
|REQ-1 |[Stručný popis] |Vysoká
|REQ-2 |[Stručný popis] |Střední
|===

=== Funkce

// Základní vlastnosti systému

* Funkce 1: [Popis]
* Funkce 2: [Popis]

== Kvalitativní cíle

*Účel*: Definujte 3-5 nejdůležitějších kvalitativních cílů, které jsou pro zainteresované strany nejdůležitější.

// Na základě ISO 25010:2023 upřednostněte kvality jako:
// Výkon, Bezpečnost, Spolehlivost, Udržovatelnost, Použitelnost atd.

[options="header",cols="1,2,3"]
|===
|Priorita |Kvalitativní cíl |Motivace
|1 |[např. Výkon] |[Proč je to kritické]
|2 |[např. Bezpečnost] |[Proč je to kritické]
|3 |[např. Udržovatelnost] |[Proč je to kritické]
|===

== Strany zainteresované na systému (stakeholder)

*Účel*: Identifikujte všechny, kteří by měli architekturu znát.

Uveďte, co každý z nich od této dokumentace potřebuje. Neopakujte jejich požadavky na systém.

[options="header",cols="2,2,3"]
|===
|Role/Jméno |Kontakt |Očekávání
|Product Owner |[Jméno/Email] |[např. přehled požadavků a cíle kvality (sekce 1)]
|Vývojový tým |[Název týmu] |[např. stavební bloky a scénáře běhu (sekce 5 a 6)]
|Provoz |[Tým/Osoba] |[např. pohled nasazení a koncepty monitoringu a logování (sekce 7 a 8)]
|Vedení |[Jméno/Email] |[např. důvody rozhodnutí a rizika (sekce 9 a 11)]
|===

.Další informace
Viz link:https://docs.arc42.org/section-1/[Úvod a cíle] v dokumentaci arc42.
`;
}

function getArchitectureConstraintsTemplate(): string {
  return `= 2. Omezení na realizaci systému

*Účel*: Dokumentujte všechny požadavky, které architekty omezují v jejich svobode navrhování a implementace.

== Technická omezení

[options="header",cols="1,3"]
|===
|Omezení |Vysvětlení
|[např. Musí běžet na Linuxu] |[Proč toto omezení existuje]
|[např. Java 17 minimum] |[Organizační požadavek]
|===

== Organizační omezení

[options="header",cols="1,3"]
|===
|Omezení |Vysvětlení
|[např. Velikost týmu: 5 vývojářů] |[Dopad na architekturu]
|[např. Časový rámec: 6 měsíců] |[Omezení dodání]
|===

== Konvence

[options="header",cols="1,3"]
|===
|Konvence |Vysvětlení
|[např. Styl kódu: Google Java Style] |[Odkaz na průvodce stylem]
|[např. Dokumentace: arc42] |[Požadavky na dokumentaci]
|===

.Další informace
Viz link:https://docs.arc42.org/section-2/[Omezení na realizaci systému] v dokumentaci arc42.
`;
}

function getContextAndScopeTemplate(): string {
  return `= 3. Vymezení a rozsah systému

*Účel*: Vymezuje váš systém od jeho komunikačních partnerů (sousední systémy a uživatele).

== Firemní kontext

*Účel*: Specifikuje všechny komunikační partnery systému (uživatele, IT systémy, ...) s vysvětlením doménově specifických vstupů a výstupů.

// Vložte kontextový diagram (PlantUML, Mermaid nebo obrázek)

[plantuml, business-context, svg]
----
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Context.puml

Person(user, "Uživatel", "Uživatel systému")
System(system, "Váš systém", "Popis")
System_Ext(external, "Externí systém", "Popis")

Rel(user, system, "Používá")
Rel(system, external, "Volá")
@enduml
----

[options="header",cols="1,2,2"]
|===
|Partner |Vstup |Výstup
|[Jméno uživatele/systému] |[Co posílají] |[Co přijímají]
|===

== Technický kontext

*Účel*: Specifikuje technické kanály a protokoly mezi systémem a jeho kontextem.

// Technická infrastruktura s protokoly

[options="header",cols="1,1,2"]
|===
|Partner |Kanál |Protokol
|[Název systému] |[např. REST API] |[např. HTTPS, JSON]
|[Název systému] |[např. Fronta zpráv] |[např. AMQP]
|===

.Další informace
Viz link:https://docs.arc42.org/section-3/[Vymezení a rozsah systému] v dokumentaci arc42.
`;
}

function getSolutionStrategyTemplate(): string {
  return `= 4. Strategie řešení

*Účel*: Shrnutí zásadních rozhodnutí a strategií řešení, které utvářejí architekturu.

== Technologická rozhodnutí

[options="header",cols="1,2,2"]
|===
|Rozhodnutí |Volba |Zdůvodnění
|Programovací jazyk |[např. TypeScript] |[Proč tato volba]
|Framework |[např. NestJS] |[Proč tato volba]
|Databáze |[např. PostgreSQL] |[Proč tata volba]
|===

== Dekompozice nejvyšší úrovně

Popište strukturu na vysoké úrovni:

* [např. Vrstvená architektura]
* [např. Mikroslužby]
* [např. Řízená událostmi]

== Strategie dosažení kvality

[options="header",cols="1,2"]
|===
|Kvalitativní cíl |Strategie dosažení
|[Výkon] |[např. Cache, asynchronní zpracování]
|[Bezpečnost] |[např. OAuth2, šifrování v klidu]
|[Udržovatelnost] |[např. Čistá architektura, komplexní testy]
|===

.Další informace
Viz link:https://docs.arc42.org/section-4/[Strategie řešení] v dokumentaci arc42.
`;
}

function getBuildingBlockViewTemplate(): string {
  return `= 5. Perspektiva stavebních bloků

*Účel*: Statická dekompozice systému na stavební bloky s jejich závislostmi.

== Úroveň 1: Celý systém

*Účel*: Popis white-box ukazuje vnitřní strukturu celého systému.

=== Popis white-box

// Vložte diagram komponent

[plantuml, building-blocks-l1, svg]
----
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Container.puml

Container(web, "Webová aplikace", "React", "Uživatelské rozhraní")
Container(api, "API Server", "Node.js", "Obchodní logika")
ContainerDb(db, "Databáze", "PostgreSQL", "Úložiště dat")

Rel(web, api, "Volá", "REST/JSON")
Rel(api, db, "Čte/Zapisuje", "SQL")
@enduml
----

=== Obsažené stavební bloky

[options="header",cols="1,3"]
|===
|Stavební blok |Popis
|[Komponenta A] |[Odpovědnost a účel]
|[Komponenta B] |[Odpovědnost a účel]
|===

== Úroveň 2: [Název subsystému]

*Účel*: Rozklad hlavních komponent na menší stavební bloky.

=== White-box [Komponenta A]

// Popište vnitřní strukturu Komponenty A

[options="header",cols="1,3"]
|===
|Stavební blok |Popis
|[Sub-komponenta A.1] |[Odpovědnost]
|[Sub-komponenta A.2] |[Odpovědnost]
|===

.Další informace
Viz link:https://docs.arc42.org/section-5/[Perspektiva stavebních bloků] v dokumentaci arc42.
`;
}

function getRuntimeViewTemplate(): string {
  return `= 6. Perspektiva chování za běhu (runtime)

*Účel*: Dokumentujte chování a interakce stavebních bloků za běhu.

== Scénář 1: [např. Přihlášení uživatele]

// Popište chování za běhu pro klíčový scénář

[plantuml, runtime-login, svg]
----
@startuml
actor Uživatel
participant "Webová aplikace" as Web
participant "API Server" as API
participant "Autentizační služba" as Auth
database "Uživatelská DB" as DB

Uživatel -> Web: Zadání údajů
Web -> API: POST /auth/login
API -> Auth: Ověření údajů
Auth -> DB: Dotaz na uživatele
DB --> Auth: Data uživatele
Auth --> API: JWT token
API --> Web: Úspěch + token
Web --> Uživatel: Dashboard
@enduml
----

=== Popis

. Uživatel zadá přihlašovací údaje do webové aplikace
. Webová aplikace odešle požadavek na přihlášení na API server
. API ověří údaje vůči autentizační službě
. Při úspěchu je vrácen JWT token

== Scénář 2: [např. Zpracování dat]

// Zdokumentujte další důležitý scénář za běhu

=== Popis

_[Popište kroky a interakce]_

.Další informace
Viz link:https://docs.arc42.org/section-6/[Perspektiva chování za běhu (runtime)] v dokumentaci arc42.
`;
}

function getDeploymentViewTemplate(): string {
  return `= 7. Perspektiva nasazení softwaru (deployment)

*Účel*: Technická infrastruktura s prostředími, počítači, procesory, topologiemi.

== Úroveň infrastruktury 1

*Účel*: Přehled infrastruktury nasazení.

[plantuml, deployment-l1, svg]
----
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Deployment.puml

Deployment_Node(cloud, "Cloudový poskytovatel", "AWS/Azure/GCP") {
    Deployment_Node(web_tier, "Webová vrstva") {
        Container(web, "Webový server", "nginx", "Statické soubory + reverzní proxy")
    }
    Deployment_Node(app_tier, "Aplikační vrstva") {
        Container(api, "API Server", "Node.js", "Obchodní logika")
    }
    Deployment_Node(data_tier, "Datová vrstva") {
        ContainerDb(db, "Databáze", "PostgreSQL", "Primární úložiště")
    }
}
@enduml
----

=== Motivace

_[Proč byla zvolena tato architektura nasazení]_

=== Kvalitativní a výkonnostní vlastnosti

_[Jak toto nasazení podporuje kvalitativní cíle]_

=== Mapování softwarových artefaktů na prvky infrastruktury

_[Který stavební blok běží na kterém prvku infrastruktury]_

== Úroveň infrastruktury 2

*Účel*: Podrobný pohled na konkrétní uzly nasazení.

=== [Název uzlu]

[options="header",cols="1,3"]
|===
|Aspekt |Popis
|Hardware |[např. 4 vCPU, 16GB RAM]
|Software |[např. Ubuntu 22.04, Docker 24.x]
|Síť |[např. VPC, bezpečnostní skupiny]
|===

.Další informace
Viz link:https://docs.arc42.org/section-7/[Perspektiva nasazení softwaru (deployment)] v dokumentaci arc42.
`;
}

function getConceptsTemplate(): string {
  return `= 8. Průřezové (cross-cutting) koncepty

*Účel*: Přesahující principy a řešení relevantní pro více částí systému.

== Doménový model

// Základní doménové koncepty a jejich vztahy

[plantuml, domain-model, svg]
----
@startuml
class Uživatel {
  +id: UUID
  +email: String
  +jméno: String
}
class Objednávka {
  +id: UUID
  +stav: StavObjednávky
  +vytvořeno: DateTime
}
Uživatel "1" -- "*" Objednávka : vytváří
@enduml
----

== Koncept bezpečnosti

=== Autentizace

_[Popište přístup k autentizaci: JWT, OAuth2, atd.]_

=== Autorizace

_[Popište přístup k autorizaci: RBAC, ABAC, atd.]_

== Zpracování chyb

_[Popište, jak jsou chyby zpracovávány v celém systému]_

* [např. Globální handler chyb]
* [např. Strukturované odpovědi na chyby]
* [např. Strategie logování chyb]

== Logování a monitoring

[options="header",cols="1,2"]
|===
|Aspekt |Přístup
|Logování |[např. Strukturované JSON logy, ELK stack]
|Metriky |[např. Prometheus, Grafana]
|Trasování |[např. OpenTelemetry, Jaeger]
|===

== Strategie testování

[options="header",cols="1,2,1"]
|===
|Typ |Rozsah |Cílové pokrytí
|Unit testy |Jednotlivé funkce/třídy |80%
|Integrační testy |Interakce komponent |Klíčové cesty
|E2E testy |Celé uživatelské cesty |Kritické toky
|===

.Další informace
Viz link:https://docs.arc42.org/section-8/[Průřezové (cross-cutting) koncepty] v dokumentaci arc42.
`;
}

function getArchitectureDecisionsTemplate(): string {
  return `= 9. Rozhodnutí o architektuře

*Účel*: Dokumentujte důležitá, drahá, rozsáhlá nebo riskantní architektonická rozhodnutí.

== ADR-001: [Název rozhodnutí]

=== Stav

_[Navrženo | Přijato | Zastaralé | Nahrazeno]_

=== Kontext

_[Popište problém motivující toto rozhodnutí]_

=== Rozhodnutí

_[Popište rozhodnutí, které bylo učiněno]_

=== Důsledky

*Pozitivní:*

* [Výhoda 1]
* [Výhoda 2]

*Negativní:*

* [Nevýhoda 1]
* [Nevýhoda 2]

=== Zvážené alternativy

[options="header",cols="1,2,2"]
|===
|Alternativa |Výhody |Nevýhody
|[Možnost A] |[Výhody] |[Nevýhody]
|[Možnost B] |[Výhody] |[Nevýhody]
|===

'''

== ADR-002: [Název rozhodnutí]

// Použijte stejnou šablonu pro další rozhodnutí

.Další informace
Viz link:https://docs.arc42.org/section-9/[Rozhodnutí o architektuře] v dokumentaci arc42.
`;
}

function getQualityRequirementsTemplate(): string {
  return `= 10. Požadavky na kvalitu

*Účel*: Konkrétní požadavky na kvalitu se scénáři pro vyhodnocení.

== Přehled požadavků na kvalitu

// Vizuální reprezentace kvalitativních cílů a jejich upřesnění

[plantuml, quality-tree, svg]
----
@startmindmap
* Kvalita
** Výkon
*** Doba odezvy
*** Propustnost
** Bezpečnost
*** Autentizace
*** Autorizace
** Udržovatelnost
*** Modularita
*** Testovatelnost
@endmindmap
----

== Scénáře kvality

=== Scénáře výkonu

[options="header",cols="1,2,1,1"]
|===
|ID |Scénář |Očekávaná odezva |Priorita
|PERF-1 |Uživatel požaduje dashboard při normální zátěži |< 200ms |Vysoká
|PERF-2 |Systém zvládne 1000 současných uživatelů |Žádná degradace |Střední
|===

=== Scénáře bezpečnosti

[options="header",cols="1,2,1,1"]
|===
|ID |Scénář |Očekávané chování |Priorita
|SEC-1 |Neplatný pokus o přihlášení |Zamknutí účtu po 5 pokusech |Vysoká
|SEC-2 |Neautorizovaný přístup k API |401 odpověď, auditní log |Vysoká
|===

=== Scénáře udržovatelnosti

[options="header",cols="1,2,1,1"]
|===
|ID |Scénář |Očekávaná náročnost |Priorita
|MAINT-1 |Přidání nového typu entity |< 2 dny vývoje |Střední
|MAINT-2 |Aktualizace verze závislosti |< 4 hodiny včetně testů |Střední
|===

.Další informace
Viz link:https://docs.arc42.org/section-10/[Požadavky na kvalitu] v dokumentaci arc42.
`;
}

function getTechnicalRisksTemplate(): string {
  return `= 11. Rizika a technické dluhy

*Účel*: Identifikujte a sledujte známá technická rizika a nahromaděný technický dluh.

== Technická rizika

[options="header",cols="1,2,1,2"]
|===
|Riziko |Popis |Pravděpodobnost |Zmírnění
|[např. Výpadek API třetí strany] |[Externí služba, na které závisíme] |Střední |[Circuit breaker, fallback]
|[např. Ztráta dat] |[Poškození databáze] |Nízká |[Zálohy, replikace]
|===

== Technický dluh

[options="header",cols="1,2,1,1"]
|===
|Položka |Popis |Dopad |Priorita
|[např. Zastaralá autentizace] |[Starý autentizační systém potřebuje nahrazení] |Vysoký |Střední
|[např. Chybějící testy] |[Pokrytí pod cílem v modulu X] |Střední |Nízká
|===

== Monitoring rizik

_[Popište, jak jsou rizika monitorována a kontrolována]_

* [např. Týdenní schůzky k rizikům]
* [např. Automatizovaná monitorovací upozornění]

.Další informace
Viz link:https://docs.arc42.org/section-11/[Rizika a technické dluhy] v dokumentaci arc42.
`;
}

function getGlossaryTemplate(): string {
  return `= 12. Slovník pojmů

*Účel*: Definujte důležité doménové a technické termíny používané v dokumentaci architektury.

== Doménové termíny

[options="header",cols="1,3"]
|===
|Termín |Definice
|[Doménový termín 1] |[Jasná, stručná definice]
|[Doménový termín 2] |[Jasná, stručná definice]
|===

== Technické termíny

[options="header",cols="1,3"]
|===
|Termín |Definice
|[Technický termín 1] |[Jasná, stručná definice]
|[Technický termín 2] |[Jasná, stručná definice]
|===

== Zkratky

[options="header",cols="1,3"]
|===
|Zkratka |Význam
|API |Application Programming Interface (Rozhraní pro programování aplikací)
|JWT |JSON Web Token
|REST |Representational State Transfer
|===

.Další informace
Viz link:https://docs.arc42.org/section-12/[Slovník pojmů] v dokumentaci arc42.
`;
}

/**
 * Get the Czech workflow guide in AsciiDoc format
 */
export function getWorkflowGuide(): string {
  return `= Průvodce pracovním postupem dokumentace architektury arc42

== Přehled

Tento průvodce vám pomáhá dokumentovat vaši softwarovou architekturu pomocí šablony arc42. Šablona arc42 je praktická, ověřená šablona pro dokumentaci softwarových a systémových architektur.

== Dostupné jazyky

Tento arc42 MCP Server podporuje více jazyků pro dokumentaci:

[options="header",cols="1,2,2"]
|===
|Kód |Jazyk |Název v národním jazyce
|EN |Angličtina |English
|DE |Němčina |Deutsch
|CZ |Čeština |Čeština
|ES |Španělština |Español
|FR |Francouzština |Français
|IT |Italština |Italiano
|NL |Holandština |Nederlands
|PT |Portugalština |Português
|RU |Ruština |Русский
|UKR |Ukrajinština |Українська
|ZH |Čínština |中文
|VI |Vietnamština |Tiếng Việt
|===

== Začátek práce

=== Krok 1: Inicializace pracovního prostoru

Použijte nástroj \`arc42-init\` k vytvoření pracovního prostoru pro dokumentaci:

[source]
----
arc42-init(projectName: "Můj projekt", language: "CZ")
----

Můžete specifikovat jiný jazyk pomocí ISO kódu jazyka.

=== Krok 2: Kontrola stavu

Použijte \`arc42-status\` pro zobrazení aktuálního stavu vaší dokumentace:

[source]
----
arc42-status()
----

=== Krok 3: Generování šablon sekcí

Použijte \`generate-template\` pro získání podrobných šablon pro každou sekci:

[source]
----
generate-template(section: "01_introduction_and_goals", language: "CZ")
----

== 12 sekcí arc42

. *Úvod a cíle* - Začněte zde! Definujte, co stavíte a proč.
. *Omezení na realizaci systému* - Co NESMÍTE dělat?
. *Vymezení a rozsah systému* - Co je uvnitř a co venku?
. *Strategie řešení* - Přístup na vysoké úrovni k řešení problému.
. *Perspektiva stavebních bloků* - Statická struktura vašeho systému.
. *Perspektiva chování za běhu (runtime)* - Dynamické chování a scénáře.
. *Perspektiva nasazení softwaru (deployment)* - Jak je systém nasazen a provozován?
. *Průřezové (cross-cutting) koncepty* - Vzory používané napříč systémem.
. *Rozhodnutí o architektuře* - Důležitá rozhodnutí a jejich zdůvodnění.
. *Požadavky na kvalitu* - Konkrétní scénáře kvality.
. *Rizika a technické dluhy* - Co se může pokazit?
. *Slovník pojmů* - Definujte své termíny.

== Osvědčené postupy

. *Začněte sekcí 1* - Pochopení cílů je základní
. *Buďte struční* - arc42 je pragmatický, ne byrokratický
. *Používejte diagramy* - Obrázek vydá za tisíc slov
. *Dokumentujte rozhodnutí* - Budoucí vy poděkujete současnému vám
. *Iterujte* - Dokumentace architektury není nikdy "hotova"

== Dostupné nástroje

* \`arc42-init\` - Inicializace pracovního prostoru dokumentace
* \`arc42-status\` - Kontrola stavu dokumentace
* \`generate-template\` - Generování šablon sekcí
* \`update-section\` - Aktualizace obsahu sekce
* \`edit-section\` - Úprava částí sekce
* \`add-decision\` - Přidání architektonického rozhodnutí (ADR)
* \`get-section\` - Čtení obsahu sekce
* \`arc42-check\` - Vyhledání mezer a rozporů
* \`arc42-workflow-guide\` - Zobrazení tohoto průvodce

== Zdroje

* link:https://arc42.org/[Webové stránky arc42]
* link:https://docs.arc42.org/[Dokumentace arc42]
* link:https://arc42.org/examples[Příklady arc42]
`;
}

/**
 * Get the Czech README content in AsciiDoc format
 */
export function getReadmeContent(projectName?: string): string {
  const name = projectName || 'Projekt';
  return `= ${name} - Dokumentace architektury

Tento adresář obsahuje dokumentaci architektury pro ${name}, následující šablonu arc42.

== Struktura

* \`sections/\` - Jednotlivé AsciiDoc soubory sekcí (12 sekcí)
* \`images/\` - Diagramy a obrázky
* \`arc42-documentation.adoc\` - Hlavní kombinovaná dokumentace
* \`config.yaml\` - Konfigurace

== 12 sekcí arc42

. *Úvod a cíle* - Požadavky, kvalitativní cíle, zainteresované strany
. *Omezení na realizaci systému* - Technická a organizační omezení
. *Vymezení a rozsah systému* - Obchodní a technický kontext
. *Strategie řešení* - Základní rozhodnutí a strategie
. *Perspektiva stavebních bloků* - Statická dekompozice
. *Perspektiva chování za běhu (runtime)* - Dynamické chování
. *Perspektiva nasazení softwaru (deployment)* - Infrastruktura a nasazení
. *Průřezové (cross-cutting) koncepty* - Celkové předpisy a přístupy
. *Rozhodnutí o architektuře* - Důležitá rozhodnutí (ADR)
. *Požadavky na kvalitu* - Přehled a scénáře
. *Rizika a technické dluhy* - Známé problémy a rizika
. *Slovník pojmů* - Důležité termíny

== Začátek práce

. Začněte sekcí 1: Úvod a cíle
. Pracujte na sekcích iterativně
. Používejte diagramy k ilustraci konceptů
. Zameřte se na rozhodnutí, ne na detaily implementace

== Generování dokumentace

Použijte MCP nástroje pro:

* Kontrolu stavu: \`arc42-status\`
* Generování šablon: \`generate-template\`
* Psaní a úpravy sekcí: \`update-section\`, \`edit-section\`
* Zaznamenání rozhodnutí: \`add-decision\`
* Vyhledání mezer: \`arc42-check\`

== Zdroje

* link:https://arc42.org/[Webové stránky arc42]
* link:https://docs.arc42.org/[Dokumentace arc42]
* link:https://arc42.org/examples[Příklady arc42]
`;
}
