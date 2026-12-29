/**
 * Texts of the main document that arc42-init creates, per language. "About
 * arc42" follows about-arc42.adoc of the arc42 template.
 */

import type { LanguageCode } from './locales/language-strategy.js';

export interface MainDocumentLabels {
  /** Follows the project name in the title */
  title: string;
  /** The introduction before and after the project name */
  intro: readonly [string, string];
  contents: string;
  version: string;
  draft: string;
  language: string;
  aboutTitle: string;
  about: string;
  templateReference: string;
  acknowledgement: string;
}

export const MAIN_DOCUMENT_LABELS: Record<LanguageCode, MainDocumentLabels> = {
  EN: {
    title: 'Architecture Documentation',
    intro: ['This document describes the architecture of ', ' following the arc42 template.'],
    contents: 'Table of Contents',
    version: 'Version',
    draft: 'Draft',
    language: 'Language',
    aboutTitle: 'About arc42',
    about: 'arc42, the template for documentation of software and system architectures, was created by Dr. Gernot Starke and Dr. Peter Hruschka.',
    templateReference: 'Template Reference',
    acknowledgement: 'We acknowledge that this document uses material from the arc42 architecture template, https://arc42.org. Created by Dr. Gernot Starke, Dr. Peter Hruschka and contributors.'
  },
  DE: {
    title: 'Architektur-Dokumentation',
    intro: ['Dieses Dokument beschreibt die Architektur von ', ' nach dem arc42-Template.'],
    contents: 'Inhaltsverzeichnis',
    version: 'Version',
    draft: 'Entwurf',
    language: 'Sprache',
    aboutTitle: 'Über arc42',
    about: 'arc42, das Template zur Dokumentation von Software- und Systemarchitekturen, stammt von Dr. Gernot Starke und Dr. Peter Hruschka.',
    templateReference: 'Verwendetes Template',
    acknowledgement: 'Dieses Dokument verwendet Material aus dem arc42-Architektur-Template, https://arc42.org. Erstellt von Dr. Gernot Starke, Dr. Peter Hruschka und weiteren Mitwirkenden.'
  },
  CZ: {
    title: 'Dokumentace architektury',
    intro: ['Tento dokument popisuje architekturu projektu ', ' podle šablony arc42.'],
    contents: 'Obsah',
    version: 'Verze',
    draft: 'Koncept',
    language: 'Jazyk',
    aboutTitle: 'O arc42',
    about: 'arc42, šablonu pro dokumentaci architektury softwaru a systémů, vytvořili Dr. Gernot Starke a Dr. Peter Hruschka.',
    templateReference: 'Použitá šablona',
    acknowledgement: 'Tento dokument používá materiál ze šablony architektury arc42, https://arc42.org. Vytvořili Dr. Gernot Starke, Dr. Peter Hruschka a přispěvatelé.'
  },
  ES: {
    title: 'Documentación de Arquitectura',
    intro: ['Este documento describe la arquitectura de ', ' según la plantilla arc42.'],
    contents: 'Índice',
    version: 'Versión',
    draft: 'Borrador',
    language: 'Idioma',
    aboutTitle: 'Acerca de arc42',
    about: 'arc42, la plantilla de documentación para arquitectura de sistemas y de software, fue creada por Dr. Gernot Starke y Dr. Peter Hruschka.',
    templateReference: 'Plantilla utilizada',
    acknowledgement: 'Reconocemos que este documento utiliza material de la plantilla de arquitectura arc42, https://arc42.org. Creada por Dr. Gernot Starke, Dr. Peter Hruschka y otros contribuyentes.'
  },
  FR: {
    title: "Documentation d'Architecture",
    intro: ["Ce document décrit l'architecture de ", ' selon le modèle arc42.'],
    contents: 'Table des matières',
    version: 'Version',
    draft: 'Brouillon',
    language: 'Langue',
    aboutTitle: "À propos d'arc42",
    about: "arc42, le modèle de documentation de l'architecture des logiciels et des systèmes, a été créé par Dr. Gernot Starke et Dr. Peter Hruschka.",
    templateReference: 'Modèle utilisé',
    acknowledgement: "Ce document utilise du contenu du modèle d'architecture arc42, https://arc42.org. Créé par Dr. Gernot Starke, Dr. Peter Hruschka et les contributeurs."
  },
  IT: {
    title: "Documentazione dell'Architettura",
    intro: ["Questo documento descrive l'architettura di ", ' secondo il template arc42.'],
    contents: 'Indice',
    version: 'Versione',
    draft: 'Bozza',
    language: 'Lingua',
    aboutTitle: 'Informazioni su arc42',
    about: 'arc42, il template per la documentazione di architetture software e di sistema, è stato creato da Dr. Gernot Starke e Dr. Peter Hruschka.',
    templateReference: 'Template utilizzato',
    acknowledgement: 'Questo documento utilizza materiale del template di architettura arc42, https://arc42.org. Creato da Dr. Gernot Starke, Dr. Peter Hruschka e collaboratori.'
  },
  NL: {
    title: 'Architectuurdocumentatie',
    intro: ['Dit document beschrijft de architectuur van ', ' volgens het arc42-template.'],
    contents: 'Inhoudsopgave',
    version: 'Versie',
    draft: 'Concept',
    language: 'Taal',
    aboutTitle: 'Over arc42',
    about: 'arc42, het template voor documentatie van software- en systeemarchitectuur, is gemaakt door Dr. Gernot Starke en Dr. Peter Hruschka.',
    templateReference: 'Gebruikt template',
    acknowledgement: 'Dit document gebruikt materiaal van het arc42-architectuurtemplate, https://arc42.org. Gemaakt door Dr. Gernot Starke, Dr. Peter Hruschka en andere bijdragers.'
  },
  PT: {
    title: 'Documentação de Arquitetura',
    intro: ['Este documento descreve a arquitetura de ', ' de acordo com o template arc42.'],
    contents: 'Sumário',
    version: 'Versão',
    draft: 'Rascunho',
    language: 'Idioma',
    aboutTitle: 'Sobre o arc42',
    about: 'arc42, o template para documentação de arquitetura de software e de sistemas, foi criado por Dr. Gernot Starke e Dr. Peter Hruschka.',
    templateReference: 'Template utilizado',
    acknowledgement: 'Este documento utiliza material do template de arquitetura arc42, https://arc42.org. Criado por Dr. Gernot Starke, Dr. Peter Hruschka e colaboradores.'
  },
  RU: {
    title: 'Документация архитектуры',
    intro: ['Этот документ описывает архитектуру проекта ', ' по шаблону arc42.'],
    contents: 'Содержание',
    version: 'Версия',
    draft: 'Черновик',
    language: 'Язык',
    aboutTitle: 'Об arc42',
    about: 'arc42, шаблон для документации архитектуры программного обеспечения и систем, создали доктор Гернот Старке и доктор Петер Хрушка.',
    templateReference: 'Использованный шаблон',
    acknowledgement: 'В этом документе использованы материалы шаблона архитектуры arc42, https://arc42.org. Авторы: доктор Гернот Старке, доктор Петер Хрушка и другие участники.'
  },
  UKR: {
    title: 'Архітектурна документація',
    intro: ['Цей документ описує архітектуру проєкту ', ' за шаблоном arc42.'],
    contents: 'Зміст',
    version: 'Версія',
    draft: 'Чернетка',
    language: 'Мова',
    aboutTitle: 'Про arc42',
    about: 'arc42, шаблон для документації архітектури програмного забезпечення та систем, створили доктор Гернот Старке та доктор Пітер Хрушка.',
    templateReference: 'Використаний шаблон',
    acknowledgement: 'У цьому документі використано матеріали шаблону архітектури arc42, https://arc42.org. Автори: доктор Гернот Старке, доктор Пітер Хрушка та співавтори.'
  },
  ZH: {
    title: '架构文档',
    intro: ['本文档按照 arc42 模板描述 ', ' 的架构。'],
    contents: '目录',
    version: '版本',
    draft: '草稿',
    language: '语言',
    aboutTitle: '关于 arc42',
    about: 'arc42 是软件和系统架构文档模板，由 Dr. Gernot Starke 和 Dr. Peter Hruschka 创建。',
    templateReference: '所用模板',
    acknowledgement: '本文档使用了 arc42 架构模板（https://arc42.org ）的内容。该模板由 Dr. Gernot Starke、Dr. Peter Hruschka 及贡献者创建。'
  },
  VI: {
    title: 'Tài liệu kiến trúc',
    intro: ['Tài liệu này mô tả kiến trúc của ', ' theo mẫu arc42.'],
    contents: 'Mục lục',
    version: 'Phiên bản',
    draft: 'Bản nháp',
    language: 'Ngôn ngữ',
    aboutTitle: 'Về arc42',
    about: 'arc42, mẫu tài liệu cho kiến trúc phần mềm và hệ thống, do Dr. Gernot Starke và Dr. Peter Hruschka xây dựng.',
    templateReference: 'Mẫu được sử dụng',
    acknowledgement: 'Tài liệu này sử dụng nội dung của mẫu kiến trúc arc42, https://arc42.org. Tác giả: Dr. Gernot Starke, Dr. Peter Hruschka và những người đóng góp.'
  }
};
