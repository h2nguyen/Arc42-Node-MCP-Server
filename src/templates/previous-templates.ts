/**
 * Titles and lines that templates of earlier versions had and the current
 * ones do not.
 *
 * A project may still contain sections with them. Without this list, the tools
 * would take an old placeholder for own content, or miss a part that is there
 * under its old title. When you change a title or a line of a template, add
 * the previous one here.
 */

import type { Arc42Section } from '../types.js';
import type { OutputFormatCode } from './formats/index.js';
import type { LanguageCode } from './locales/language-strategy.js';

type PerSection<T> = Partial<Record<Arc42Section, Partial<Record<LanguageCode, T>>>>;

/** Section titles until 3.1.1, which arc42-init wrote into new section files. */
export const PREVIOUS_SECTION_TITLES: PerSection<string> = {
  '01_introduction_and_goals': {
    IT: 'Introduzione e Obiettivi',
    UKR: 'Вступ та цілі',
    ZH: '简介和目标'
  },
  '02_architecture_constraints': {
    CZ: 'Omezení architektury',
    FR: 'Contraintes Architecturales',
    IT: "Vincoli dell'Architettura",
    NL: 'Beperkingen',
    PT: 'Restrições da Arquitetura',
    RU: 'Ограничения архитектуры',
    UKR: 'Обмеження архітектури'
  },
  '03_context_and_scope': {
    CZ: 'Kontext a rozsah',
    FR: 'Portée et Contexte',
    IT: 'Contesto e Ambito',
    NL: 'Scope en Context',
    RU: 'Контекст и область',
    UKR: 'Контекст та обсяг',
    ZH: '上下文和范围'
  },
  '04_solution_strategy': {
    FR: 'Stratégie de Solution',
    IT: 'Strategia di Soluzione',
    NL: 'Oplossingsstrategie'
  },
  '05_building_block_view': {
    CZ: 'Pohled stavebních bloků',
    FR: 'Vue des Blocs de Construction',
    IT: 'Vista dei Building Block',
    NL: 'Bouwstenenweergave',
    PT: 'Visão de Building Blocks',
    UKR: 'Вигляд будівельних блоків'
  },
  '06_runtime_view': {
    CZ: 'Pohled běhu',
    FR: "Vue d'Exécution",
    IT: 'Vista Runtime',
    NL: 'Runtime-weergave',
    PT: 'Visão de Runtime',
    UKR: 'Вигляд часу виконання'
  },
  '07_deployment_view': {
    CZ: 'Pohled nasazení',
    FR: 'Vue de Déploiement',
    IT: 'Vista di Deployment',
    NL: 'Deployment-weergave',
    RU: 'Представление развертывания',
    UKR: 'Вигляд розгортання'
  },
  '08_concepts': {
    CZ: 'Průřezové koncepty',
    ES: 'Conceptos Transversales',
    FR: 'Concepts Transversaux',
    IT: 'Concetti Trasversali',
    ZH: '横切概念'
  },
  '09_architecture_decisions': {
    CZ: 'Architektonická rozhodnutí',
    FR: "Décisions d'Architecture",
    IT: 'Decisioni Architetturali',
    NL: 'Architectuurbeslissingen',
    PT: 'Decisões de Arquitetura'
  },
  '10_quality_requirements': {
    FR: 'Exigences de Qualité',
    IT: 'Requisiti di Qualita',
    NL: 'Kwaliteitseisen',
    PT: 'Requisitos de Qualidade',
    ZH: '质量要求'
  },
  '11_technical_risks': {
    EN: 'Risks and Technical Debt',
    CZ: 'Rizika a technický dluh',
    ES: 'Riesgos y Deuda Técnica',
    FR: 'Risques et Dette Technique',
    IT: 'Rischi e Debito Tecnico',
    NL: "Risico's en Technische Schuld",
    PT: 'Riscos e Dívida Técnica',
    UKR: 'Ризики та технічний борг'
  },
  '12_glossary': {
    CZ: 'Slovník'
  }
};

/** Titles of the parts that arc42 expects in a section until 3.1.1, in their order. */
export const PREVIOUS_PART_TITLES: PerSection<string[][]> = {
  '01_introduction_and_goals': {
    IT: [['Descrizione dei Requisiti'], [], ['Stakeholder']],
    NL: [['Probleemstelling'], ['Kwaliteitsdoelen'], ['Stakeholders']],
    PT: [[], [], ['Stakeholders']],
    RU: [[], ['Цели качества'], []]
  },
  '03_context_and_scope': {
    NL: [['Zakelijke Context'], []],
    PT: [['Contexto de Negócio'], []]
  },
  '10_quality_requirements': {
    FR: [[], ['Scénarios de Qualité']],
    IT: [['Albero della Qualità'], []],
    NL: [['Kwaliteitsboom'], ["Kwaliteitsscenario's"]]
  }
};

/** Lines until 3.1.1. */
export const PREVIOUS_TEMPLATE_LINES: PerSection<Partial<Record<OutputFormatCode, string>>> = {
  '01_introduction_and_goals': {
    EN: {
      asciidoc: `|Product Owner |[Name/Email] |[What they expect from the architecture]
|Development Team |[Team name] |[What they need to know]
|Operations |[Team/Person] |[Deployment and operations concerns]
|End Users |[Type] |[User experience expectations]`,
      markdown: `| Product Owner | [Name/Email] | [What they expect from the architecture] |
| Development Team | [Team name] | [What they need to know] |
| Operations | [Team/Person] | [Deployment and operations concerns] |
| End Users | [Type] | [User experience expectations] |`
    },
    DE: {
      asciidoc: `|Product Owner |[Name/Email] |[Was sie von der Architektur erwarten]
|Entwicklungsteam |[Teamname] |[Was sie wissen müssen]
|Betrieb |[Team/Person] |[Deployment- und Betriebsbelange]
|Endbenutzer |[Typ] |[User-Experience-Erwartungen]`,
      markdown: `| Product Owner | [Name/Email] | [Erwartungen an die Architektur] |
| Entwicklungsteam | [Teamname] | [Was sie wissen müssen] |
| Betrieb | [Team/Person] | [Deployment- und Betriebsbelange] |
| Endbenutzer | [Typ] | [Erwartungen an die Benutzererfahrung] |`
    },
    CZ: {
      asciidoc: `|Product Owner |[Jméno/Email] |[Co očekávají od architektury]
|Vývojový tým |[Název týmu] |[Co potřebují vědět]
|Provoz |[Tým/Osoba] |[Požadavky na nasazení a provoz]
|Koncoví uživatelé |[Typ] |[Očekávání uživatelského rozhraní]`,
      markdown: `| Product Owner | [Jméno/Email] | [Co očekávají od architektury] |
| Vývojový tým | [Název týmu] | [Co potřebují vědět] |
| Provoz | [Tým/Osoba] | [Požadavky na nasazení a provoz] |
| Koncoví uživatelé | [Typ] | [Očekávání uživatelského rozhraní] |`
    },
    ES: {
      asciidoc: `== Partes Interesadas (Stakeholders)
|Propietario del Producto |[Nombre/Email] |[Lo que esperan de la arquitectura]
|Equipo de Desarrollo |[Nombre del equipo] |[Lo que necesitan saber]
|Operaciones |[Equipo/Persona] |[Preocupaciones de despliegue y operaciones]
|Usuarios Finales |[Tipo] |[Expectativas de experiencia de usuario]`,
      markdown: `## Partes Interesadas (Stakeholders)
| Product Owner | [Nombre/Email] | [Expectativas respecto a la arquitectura] |
| Equipo de Desarrollo | [Nombre del equipo] | [Qué necesitan saber] |
| Operaciones | [Equipo/Persona] | [Aspectos de despliegue y operación] |
| Usuarios Finales | [Tipo] | [Expectativas de experiencia de usuario] |`
    },
    FR: {
      asciidoc: `|Product Owner |[Nom/Email] |[Ce qu'il attend de l'architecture]
|Équipe de développement |[Nom de l'équipe] |[Ce qu'ils doivent savoir]
|Opérations |[Équipe/Personne] |[Préoccupations de déploiement et d'exploitation]
|Utilisateurs finaux |[Type] |[Attentes en matière d'expérience utilisateur]
Voir link:https://docs.arc42.org/section-1/[Introduction and Goals] dans la documentation arc42.`,
      markdown: `| Product Owner | [Nom/Email] | [Attentes vis-à-vis de l'architecture] |
| Équipe de développement | [Nom de l'équipe] | [Ce qu'ils doivent savoir] |
| Opérations | [Équipe/Personne] | [Préoccupations de déploiement et d'exploitation] |
| Utilisateurs finaux | [Type] | [Attentes d'expérience utilisateur] |`
    },
    IT: {
      asciidoc: `== Stakeholder
|Product Owner |[Nome/Email] |[Cosa si aspettano dall'architettura]
|Team di Sviluppo |[Nome del team] |[Cosa devono sapere]
|Operations |[Team/Persona] |[Preoccupazioni su deployment e operazioni]
|Utenti Finali |[Tipo] |[Aspettative sull'esperienza utente]
Vedi link:https://docs.arc42.org/section-1/[Introduzione e Obiettivi] nella documentazione arc42.`,
      markdown: `# 1. Introduzione e Obiettivi
## Descrizione dei Requisiti
## Obiettivi di Qualità
## Stakeholder
| Product Owner | [Nome/Email] | [Aspettative riguardo l'architettura] |
| Team di Sviluppo | [Nome team] | [Cosa devono sapere] |
| Operations | [Team/Persona] | [Preoccupazioni di deployment e operations] |
| Utenti Finali | [Tipo] | [Aspettative sull'esperienza utente] |`
    },
    NL: {
      asciidoc: `|Product Owner |[Naam/Email] |[Wat verwachten zij van de architectuur]
|Development Team |[Team naam] |[Wat moeten zij weten]
|Operations |[Team/Persoon] |[Deployment en operations zorgen]
|Eindgebruikers |[Type] |[Verwachtingen gebruikerservaring]`,
      markdown: `## Probleemstelling
## Kwaliteitsdoelen
| Product Owner | [Naam/Email] | [Verwachtingen van de architectuur] |
| Ontwikkelteam | [Teamnaam] | [Wat ze moeten weten] |
| Operations | [Team/Persoon] | [Deployment- en operationele zorgen] |
| Eindgebruikers | [Type] | [Verwachtingen gebruikerservaring] |`
    },
    PT: {
      asciidoc: `|Product Owner |[Nome/Email] |[O que esperam da arquitetura]
|Equipe de Desenvolvimento |[Nome da equipe] |[O que precisam saber]
|Operações |[Equipe/Pessoa] |[Preocupações de implantação e operações]
|Usuários Finais |[Tipo] |[Expectativas de experiência do usuário]
Consulte link:https://docs.arc42.org/section-1/[Introduction and Goals] na documentação do arc42.`,
      markdown: `| Product Owner | [Nome/Email] | [Expectativas sobre a arquitetura] |
| Equipe de Desenvolvimento | [Nome da equipe] | [O que precisam saber] |
| Operações | [Equipe/Pessoa] | [Preocupações de deployment e operação] |
| Usuários Finais | [Tipo] | [Expectativas de experiência do usuário] |`
    },
    RU: {
      asciidoc: `== Цели качества
|Владелец продукта |[Имя/Email] |[Ожидания от архитектуры]
|Команда разработки |[Название команды] |[Что им нужно знать]
|Операции |[Команда/Человек] |[Вопросы развертывания и эксплуатации]`,
      markdown: `## Цели качества
| Владелец продукта | [Имя/Email] | [Ожидания от архитектуры] |
| Команда разработки | [Название команды] | [Что им нужно знать] |
| Операции | [Команда/Человек] | [Вопросы развертывания и эксплуатации] |`
    },
    UKR: {
      asciidoc: `|Власник продукту |[Ім'я/Email] |[Що вони очікують від архітектури]
|Команда розробників |[Назва команди] |[Що їм потрібно знати]
|Операційна команда |[Команда/Особа] |[Питання розгортання та експлуатації]
|Кінцеві користувачі |[Тип] |[Очікування щодо користувацького досвіду]
Див. link:https://docs.arc42.org/section-1/[Вступ і Цілі] в документації arc42.`,
      markdown: `| Власник продукту | [Ім'я/Email] | [Що вони очікують від архітектури] |
| Команда розробників | [Назва команди] | [Що їм потрібно знати] |
| Операційна команда | [Команда/Особа] | [Питання розгортання та експлуатації] |
| Кінцеві користувачі | [Тип] | [Очікування щодо користувацького досвіду] |
Див. [Вступ і Цілі](https://docs.arc42.org/section-1/) в документації arc42.`
    },
    ZH: {
      asciidoc: `|产品负责人 |[姓名/邮箱] |[他们对架构的期望]
|开发团队 |[团队名称] |[他们需要了解什么]
|运维团队 |[团队/人员] |[部署和运维关注点]
|最终用户 |[类型] |[用户体验期望]`,
      markdown: `| 产品负责人 | [姓名/邮箱] | [他们对架构的期望] |
| 开发团队 | [团队名称] | [他们需要了解什么] |
| 运维团队 | [团队/人员] | [部署和运维关注点] |
| 最终用户 | [类型] | [用户体验期望] |`
    }
  },
  '02_architecture_constraints': {
    CZ: {
      asciidoc: `Viz link:https://docs.arc42.org/section-2/[Omezení architektury] v dokumentaci arc42.`,
      markdown: `Viz [Omezení architektury](https://docs.arc42.org/section-2/) v dokumentaci arc42.`
    },
    ES: {
      asciidoc: `Vea link:https://docs.arc42.org/section-2/[Restricciones de Arquitectura] en la documentación de arc42.`
    },
    FR: {
      asciidoc: `Voir link:https://docs.arc42.org/section-2/[Architecture Constraints] dans la documentation arc42.`,
      markdown: `# 2. Contraintes Architecturales`
    },
    IT: {
      asciidoc: `Vedi link:https://docs.arc42.org/section-2/[Vincoli di Architettura] nella documentazione arc42.`,
      markdown: `# 2. Vincoli dell'Architettura`
    },
    NL: {
      markdown: `# 2. Beperkingen`
    },
    PT: {
      asciidoc: `Consulte link:https://docs.arc42.org/section-2/[Architecture Constraints] na documentação do arc42.`,
      markdown: `# 2. Restrições da Arquitetura`
    },
    RU: {
      markdown: `# 2. Ограничения архитектуры`
    }
  },
  '03_context_and_scope': {
    CZ: {
      asciidoc: `Viz link:https://docs.arc42.org/section-3/[Kontext a rozsah] v dokumentaci arc42.`,
      markdown: `Viz [Kontext a rozsah](https://docs.arc42.org/section-3/) v dokumentaci arc42.`
    },
    ES: {
      asciidoc: `Vea link:https://docs.arc42.org/section-3/[Alcance y Contexto] en la documentación de arc42.`
    },
    FR: {
      asciidoc: `Voir link:https://docs.arc42.org/section-3/[Context and Scope] dans la documentation arc42.`,
      markdown: `# 3. Portée et Contexte
## Contexte Métier`
    },
    IT: {
      asciidoc: `Vedi link:https://docs.arc42.org/section-3/[Ambito e Contesto] nella documentazione arc42.`,
      markdown: `# 3. Contesto e Ambito`
    },
    NL: {
      asciidoc: `Zie link:https://docs.arc42.org/section-3/[Context en Scope] in de arc42 documentatie.`,
      markdown: `# 3. Scope en Context
## Zakelijke Context`
    },
    PT: {
      asciidoc: `Consulte link:https://docs.arc42.org/section-3/[Context and Scope] na documentação do arc42.`,
      markdown: `## Contexto de Negócio`
    },
    RU: {
      asciidoc: `== Бизнес-контекст`,
      markdown: `# 3. Контекст и область
## Бизнес-контекст`
    },
    UKR: {
      asciidoc: `Див. link:https://docs.arc42.org/section-3/[Контекст і область дії] в документації arc42.`,
      markdown: `Див. [Контекст і область дії](https://docs.arc42.org/section-3/) в документації arc42.`
    }
  },
  '04_solution_strategy': {
    ES: {
      asciidoc: `= 4. Estrategia de Solución
Vea link:https://docs.arc42.org/section-4/[Estrategia de Solución] en la documentación de arc42.`,
      markdown: `# 4. Estrategia de Solución`
    },
    FR: {
      asciidoc: `Voir link:https://docs.arc42.org/section-4/[Solution Strategy] dans la documentation arc42.`,
      markdown: `# 4. Stratégie de Solution`
    },
    IT: {
      asciidoc: `Vedi link:https://docs.arc42.org/section-4/[Strategia della Soluzione] nella documentazione arc42.`,
      markdown: `# 4. Strategia di Soluzione`
    },
    NL: {
      markdown: `# 4. Oplossingsstrategie`
    },
    PT: {
      asciidoc: `Consulte link:https://docs.arc42.org/section-4/[Solution Strategy] na documentação do arc42.`
    }
  },
  '05_building_block_view': {
    FR: {
      asciidoc: `Voir link:https://docs.arc42.org/section-5/[Building Block View] dans la documentation arc42.`,
      markdown: `# 5. Vue des Blocs de Construction`
    },
    IT: {
      markdown: `# 5. Vista dei Building Block`
    },
    NL: {
      markdown: `# 5. Bouwstenenweergave`
    },
    PT: {
      asciidoc: `Consulte link:https://docs.arc42.org/section-5/[Building Block View] na documentação do arc42.`,
      markdown: `# 5. Visão de Building Blocks`
    },
    UKR: {
      asciidoc: `= 5. Представлення будівельних блоків
Див. link:https://docs.arc42.org/section-5/[Представлення будівельних блоків] в документації arc42.`,
      markdown: `# 5. Представлення будівельних блоків
Див. [Представлення будівельних блоків](https://docs.arc42.org/section-5/) в документації arc42.`
    }
  },
  '06_runtime_view': {
    CZ: {
      asciidoc: `Viz link:https://docs.arc42.org/section-6/[Perspektiva runtime] v dokumentaci arc42.`,
      markdown: `Viz [Perspektiva runtime](https://docs.arc42.org/section-6/) v dokumentaci arc42.`
    },
    FR: {
      asciidoc: `Voir link:https://docs.arc42.org/section-6/[Runtime View] dans la documentation arc42.`,
      markdown: `# 6. Vue d'Exécution`
    },
    IT: {
      markdown: `# 6. Vista Runtime`
    },
    NL: {
      markdown: `# 6. Runtime-weergave`
    },
    PT: {
      asciidoc: `Consulte link:https://docs.arc42.org/section-6/[Runtime View] na documentação do arc42.`,
      markdown: `# 6. Visão de Runtime`
    },
    UKR: {
      asciidoc: `Див. link:https://docs.arc42.org/section-6/[Представлення часу виконання] в документації arc42.`,
      markdown: `Див. [Представлення часу виконання](https://docs.arc42.org/section-6/) в документації arc42.`
    }
  },
  '07_deployment_view': {
    CZ: {
      asciidoc: `Viz link:https://docs.arc42.org/section-7/[Perspektiva nasazení] v dokumentaci arc42.`,
      markdown: `Viz [Perspektiva nasazení](https://docs.arc42.org/section-7/) v dokumentaci arc42.`
    },
    FR: {
      asciidoc: `Voir link:https://docs.arc42.org/section-7/[Deployment View] dans la documentation arc42.`,
      markdown: `# 7. Vue de Déploiement`
    },
    IT: {
      markdown: `# 7. Vista di Deployment`
    },
    NL: {
      markdown: `# 7. Deployment-weergave`
    },
    PT: {
      asciidoc: `Consulte link:https://docs.arc42.org/section-7/[Deployment View] na documentação do arc42.`
    },
    RU: {
      markdown: `# 7. Представление развертывания`
    }
  },
  '08_concepts': {
    CZ: {
      asciidoc: `Viz link:https://docs.arc42.org/section-8/[Průřezové koncepty] v dokumentaci arc42.`,
      markdown: `Viz [Průřezové koncepty](https://docs.arc42.org/section-8/) v dokumentaci arc42.`
    },
    ES: {
      asciidoc: `= 8. Conceptos Transversales
Vea link:https://docs.arc42.org/section-8/[Conceptos Transversales] en la documentación de arc42.`,
      markdown: `# 8. Conceptos Transversales`
    },
    FR: {
      asciidoc: `Voir link:https://docs.arc42.org/section-8/[Cross-cutting Concepts] dans la documentation arc42.`,
      markdown: `# 8. Concepts Transversaux`
    },
    IT: {
      asciidoc: `Vedi link:https://docs.arc42.org/section-8/[Concetti Trasversali] nella documentazione arc42.`,
      markdown: `# 8. Concetti Trasversali`
    },
    PT: {
      asciidoc: `Consulte link:https://docs.arc42.org/section-8/[Cross-cutting Concepts] na documentação do arc42.`
    }
  },
  '09_architecture_decisions': {
    ES: {
      asciidoc: `= 9. Decisiones de Arquitectura
Vea link:https://docs.arc42.org/section-9/[Decisiones de Arquitectura] en la documentación de arc42.`
    },
    FR: {
      asciidoc: `Voir link:https://docs.arc42.org/section-9/[Architecture Decisions] dans la documentation arc42.`,
      markdown: `# 9. Décisions d'Architecture`
    },
    IT: {
      asciidoc: `Vedi link:https://docs.arc42.org/section-9/[Decisioni di Architettura] nella documentazione arc42.`,
      markdown: `# 9. Decisioni Architetturali`
    },
    NL: {
      markdown: `# 9. Architectuurbeslissingen`
    },
    PT: {
      asciidoc: `Consulte link:https://docs.arc42.org/section-9/[Architecture Decisions] na documentação do arc42.`,
      markdown: `# 9. Decisões de Arquitetura`
    }
  },
  '10_quality_requirements': {
    ES: {
      asciidoc: `== Escenarios de Calidad`,
      markdown: `## Escenarios de Calidad`
    },
    FR: {
      asciidoc: `Voir link:https://docs.arc42.org/section-10/[Quality Requirements] dans la documentation arc42.`,
      markdown: `# 10. Exigences de Qualité
## Scénarios de Qualité`
    },
    IT: {
      asciidoc: `== Albero di Qualità
== Scenari di Qualità`,
      markdown: `## Albero della Qualità
## Scenari di Qualità`
    },
    NL: {
      markdown: `# 10. Kwaliteitseisen
## Kwaliteitsboom
## Kwaliteitsscenario's`
    },
    PT: {
      asciidoc: `= 10. Requisitos de Qualidade
== Árvore de Qualidade
Consulte link:https://docs.arc42.org/section-10/[Quality Requirements] na documentação do arc42.`,
      markdown: `# 10. Requisitos de Qualidade
## Árvore de Qualidade`
    }
  },
  '11_technical_risks': {
    EN: {
      asciidoc: `= 11. Technical Risks and Technical Debt
See link:https://docs.arc42.org/section-11/[Risks and Technical Debt] in the arc42 documentation.`,
      markdown: `# 11. Risks and Technical Debt`
    },
    CZ: {
      asciidoc: `Viz link:https://docs.arc42.org/section-11/[Rizika a technický dluh] v dokumentaci arc42.`,
      markdown: `Viz [Rizika a technický dluh](https://docs.arc42.org/section-11/) v dokumentaci arc42.`
    },
    ES: {
      asciidoc: `= 11. Riesgos Técnicos y Deuda Técnica
Vea link:https://docs.arc42.org/section-11/[Riesgos y Deuda Técnica] en la documentación de arc42.`,
      markdown: `# 11. Riesgos y Deuda Técnica`
    },
    FR: {
      asciidoc: `Voir link:https://docs.arc42.org/section-11/[Risks and Technical Debt] dans la documentation arc42.`,
      markdown: `# 11. Risques et Dette Technique`
    },
    IT: {
      asciidoc: `Vedi link:https://docs.arc42.org/section-11/[Rischi e Debito Tecnico] nella documentazione arc42.`,
      markdown: `# 11. Rischi e Debito Tecnico`
    },
    NL: {
      markdown: `# 11. Risico's en Technische Schuld`
    },
    PT: {
      asciidoc: `Consulte link:https://docs.arc42.org/section-11/[Risks and Technical Debt] na documentação do arc42.`,
      markdown: `# 11. Riscos e Dívida Técnica`
    },
    UKR: {
      asciidoc: `Див. link:https://docs.arc42.org/section-11/[Ризики та технічний борг] в документації arc42.`,
      markdown: `Див. [Ризики та технічний борг](https://docs.arc42.org/section-11/) в документації arc42.`
    }
  },
  '12_glossary': {
    FR: {
      asciidoc: `Voir link:https://docs.arc42.org/section-12/[Glossary] dans la documentation arc42.`
    },
    PT: {
      asciidoc: `Consulte link:https://docs.arc42.org/section-12/[Glossary] na documentação do arc42.`
    }
  }
};
