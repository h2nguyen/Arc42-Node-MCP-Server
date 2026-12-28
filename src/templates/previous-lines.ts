/**
 * Lines that templates of earlier versions had and the current ones do not.
 *
 * A project may still contain a section with such lines. Without them, the
 * tools would take an old placeholder for own content. When you change or
 * remove a line of a template, add the previous one here.
 */

import type { Arc42Section } from '../types.js';
import type { OutputFormatCode } from './formats/index.js';
import type { LanguageCode } from './locales/language-strategy.js';

type PreviousLines = Partial<Record<LanguageCode, Record<OutputFormatCode, string>>>;

export const PREVIOUS_TEMPLATE_LINES: Partial<Record<Arc42Section, PreviousLines>> = {
  // Until 3.1.1, the stakeholder table asked for expectations of the architecture.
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
      asciidoc: `|Propietario del Producto |[Nombre/Email] |[Lo que esperan de la arquitectura]
|Equipo de Desarrollo |[Nombre del equipo] |[Lo que necesitan saber]
|Operaciones |[Equipo/Persona] |[Preocupaciones de despliegue y operaciones]
|Usuarios Finales |[Tipo] |[Expectativas de experiencia de usuario]`,
      markdown: `| Product Owner | [Nombre/Email] | [Expectativas respecto a la arquitectura] |
| Equipo de Desarrollo | [Nombre del equipo] | [Qué necesitan saber] |
| Operaciones | [Equipo/Persona] | [Aspectos de despliegue y operación] |
| Usuarios Finales | [Tipo] | [Expectativas de experiencia de usuario] |`
    },
    FR: {
      asciidoc: `|Product Owner |[Nom/Email] |[Ce qu'il attend de l'architecture]
|Équipe de développement |[Nom de l'équipe] |[Ce qu'ils doivent savoir]
|Opérations |[Équipe/Personne] |[Préoccupations de déploiement et d'exploitation]
|Utilisateurs finaux |[Type] |[Attentes en matière d'expérience utilisateur]`,
      markdown: `| Product Owner | [Nom/Email] | [Attentes vis-à-vis de l'architecture] |
| Équipe de développement | [Nom de l'équipe] | [Ce qu'ils doivent savoir] |
| Opérations | [Équipe/Personne] | [Préoccupations de déploiement et d'exploitation] |
| Utilisateurs finaux | [Type] | [Attentes d'expérience utilisateur] |`
    },
    IT: {
      asciidoc: `|Product Owner |[Nome/Email] |[Cosa si aspettano dall'architettura]
|Team di Sviluppo |[Nome del team] |[Cosa devono sapere]
|Operations |[Team/Persona] |[Preoccupazioni su deployment e operazioni]
|Utenti Finali |[Tipo] |[Aspettative sull'esperienza utente]`,
      markdown: `| Product Owner | [Nome/Email] | [Aspettative riguardo l'architettura] |
| Team di Sviluppo | [Nome team] | [Cosa devono sapere] |
| Operations | [Team/Persona] | [Preoccupazioni di deployment e operations] |
| Utenti Finali | [Tipo] | [Aspettative sull'esperienza utente] |`
    },
    NL: {
      asciidoc: `|Product Owner |[Naam/Email] |[Wat verwachten zij van de architectuur]
|Development Team |[Team naam] |[Wat moeten zij weten]
|Operations |[Team/Persoon] |[Deployment en operations zorgen]
|Eindgebruikers |[Type] |[Verwachtingen gebruikerservaring]`,
      markdown: `| Product Owner | [Naam/Email] | [Verwachtingen van de architectuur] |
| Ontwikkelteam | [Teamnaam] | [Wat ze moeten weten] |
| Operations | [Team/Persoon] | [Deployment- en operationele zorgen] |
| Eindgebruikers | [Type] | [Verwachtingen gebruikerservaring] |`
    },
    PT: {
      asciidoc: `|Product Owner |[Nome/Email] |[O que esperam da arquitetura]
|Equipe de Desenvolvimento |[Nome da equipe] |[O que precisam saber]
|Operações |[Equipe/Pessoa] |[Preocupações de implantação e operações]
|Usuários Finais |[Tipo] |[Expectativas de experiência do usuário]`,
      markdown: `| Product Owner | [Nome/Email] | [Expectativas sobre a arquitetura] |
| Equipe de Desenvolvimento | [Nome da equipe] | [O que precisam saber] |
| Operações | [Equipe/Pessoa] | [Preocupações de deployment e operação] |
| Usuários Finais | [Tipo] | [Expectativas de experiência do usuário] |`
    },
    RU: {
      asciidoc: `|Владелец продукта |[Имя/Email] |[Ожидания от архитектуры]
|Команда разработки |[Название команды] |[Что им нужно знать]
|Операции |[Команда/Человек] |[Вопросы развертывания и эксплуатации]`,
      markdown: `| Владелец продукта | [Имя/Email] | [Ожидания от архитектуры] |
| Команда разработки | [Название команды] | [Что им нужно знать] |
| Операции | [Команда/Человек] | [Вопросы развертывания и эксплуатации] |`
    },
    UKR: {
      asciidoc: `|Власник продукту |[Ім'я/Email] |[Що вони очікують від архітектури]
|Команда розробників |[Назва команди] |[Що їм потрібно знати]
|Операційна команда |[Команда/Особа] |[Питання розгортання та експлуатації]
|Кінцеві користувачі |[Тип] |[Очікування щодо користувацького досвіду]`,
      markdown: `| Власник продукту | [Ім'я/Email] | [Що вони очікують від архітектури] |
| Команда розробників | [Назва команди] | [Що їм потрібно знати] |
| Операційна команда | [Команда/Особа] | [Питання розгортання та експлуатації] |
| Кінцеві користувачі | [Тип] | [Очікування щодо користувацького досвіду] |`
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
  }
};
