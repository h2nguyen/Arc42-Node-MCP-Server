/**
 * Titles and templates of earlier versions.
 *
 * A project may still contain sections with them. Without them, the tools
 * would take an old placeholder for own content, or miss a part that is there
 * under its old title. When you change a title, add the previous one here.
 * When you change a template, add its previous text to the file of the
 * language. The files are loaded on demand, because a server usually needs one
 * language only.
 */

import type { Arc42Section } from '../../types.js';
import type { OutputFormatCode } from '../formats/index.js';
import type { LanguageCode } from '../locales/language-strategy.js';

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

/** Whole templates, or only the lines that differ from the version after it. */
export type PreviousTemplates = Partial<Record<Arc42Section, Partial<Record<OutputFormatCode, string[]>>>>;

const LOADERS: Record<LanguageCode, () => Promise<{ previous: PreviousTemplates }>> = {
  EN: () => import('./en.js'),
  DE: () => import('./de.js'),
  CZ: () => import('./cz.js'),
  ES: () => import('./es.js'),
  FR: () => import('./fr.js'),
  IT: () => import('./it.js'),
  NL: () => import('./nl.js'),
  PT: () => import('./pt.js'),
  RU: () => import('./ru.js'),
  UKR: () => import('./ukr.js'),
  ZH: () => import('./zh.js'),
  VI: () => import('./vi.js')
};

export async function getPreviousTemplates(section: Arc42Section, language: LanguageCode, format: OutputFormatCode) {
  return (await LOADERS[language]()).previous[section]?.[format] ?? [];
}
