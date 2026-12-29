/**
 * Practical guidance per section: how to get to good content. The official
 * help texts in arc42-help/ explain what belongs into a section.
 *
 * English only, because it is written for the agent and not for the
 * documentation; see ADR-020. The tips are titles and links from
 * docs.arc42.org (CC BY-SA 4.0), quoted word for word. The rest is our own.
 */

import type { Arc42Section } from '../types.js';

export interface PracticalGuidance {
  /** Places that usually hold the facts. The last one is the user, for what the code does not show */
  whereToLook: readonly string[];
  /** Questions to answer before saving. "Yes" is the good answer */
  selfCheck: readonly string[];
  /** Relations go both ways: if A names B, then B names A */
  relatedSections: ReadonlyArray<{ section: Arc42Section; why: string }>;
  tips: ReadonlyArray<{ title: string; url: string }>;
}

export const TIPS_SOURCE = 'arc42 documentation, https://docs.arc42.org, CC BY-SA 4.0';

function tip(id: string, text: string) {
  return { title: `Tip ${id}: ${text}`, url: `https://docs.arc42.org/tips/${id}/` };
}

export const PRACTICAL_GUIDANCE: Readonly<Record<Arc42Section, PracticalGuidance>> = {
  '01_introduction_and_goals': {
    whereToLook: [
      'README, product pages, and the docs folder: the purpose and the main features',
      'Routes, UI pages, CLI commands, and the public API: the essential use cases',
      'Issues, epics, and the changelog: who asks for what',
      'The user: the most important quality goals, and who needs this documentation for what'
    ],
    selfCheck: [
      'Does a newcomer understand after the first paragraph what the system does, for whom, and why?',
      'Is it clear how you can tell that the system is successful?',
      'Are there only three to five quality goals, by priority, each with a concrete example instead of a keyword?',
      'Did the user confirm the quality goals, or are they marked as assumptions?',
      'Does the stakeholder table say what each role needs from the documentation?'
    ],
    relatedSections: [
      { section: '03_context_and_scope', why: 'The users and partners mentioned here appear there' },
      { section: '04_solution_strategy', why: 'It names an approach for every quality goal' },
      { section: '06_runtime_view', why: 'The essential use cases are candidates for its scenarios' },
      { section: '10_quality_requirements', why: 'It makes every quality goal measurable' }
    ],
    tips: [
      tip('1-2', 'Limit yourself to the essential tasks and use cases!'),
      tip('1-13', 'If you do not get quality requirements, make your assumptions *explicit*!'),
      tip('1-16', 'Describe only the top 3-5 quality goals in the introduction!'),
      tip('1-20', 'Describe the expectations of stakeholders!')
    ]
  },
  '02_architecture_constraints': {
    whereToLook: [
      'Package manifests, base images, and CI settings: required runtimes, platforms, and versions',
      'License files, and policies for security, data protection, and compliance: legal limits',
      'Contribution guide, linter, and formatter settings: conventions',
      'The user: budget, deadlines, team, company standards, and products or hosting that are prescribed'
    ],
    selfCheck: [
      'Does every entry come from outside? What the team chose freely is a decision and belongs into section 9',
      'Does every constraint state its consequence for the architecture?',
      'Did you consider laws and rules, such as data protection, industry regulations, and accessibility?',
      'Are the conventions for code, documentation, and tests named or linked?'
    ],
    relatedSections: [
      { section: '04_solution_strategy', why: 'The strategy has to stay within the constraints' },
      { section: '09_architecture_decisions', why: 'A decision that a constraint forced should name it' }
    ],
    tips: [
      tip('2-2', 'Clarify the consequences of constraints!'),
      tip('2-3', 'Document organizational constraints!'),
      tip('2-5', 'Differentiate different categories of constraints!')
    ]
  },
  '03_context_and_scope': {
    whereToLook: [
      'API clients, SDK imports, and webhooks: systems that are called or that call',
      'Names of environment variables and settings with hosts or URLs: external systems. Never copy secrets',
      'OpenAPI, GraphQL, protobuf, or AsyncAPI files, and message topics: interfaces and data formats',
      'Login, roles, and permissions: the kinds of users',
      'Imports, exports, scheduled jobs, and e-mail: partners that are easily overlooked',
      'Calls at startup or in the background, such as update checks, and downloads during the build or on first use',
      'The user: the business meaning of an interface, and who owns the other side'
    ],
    selfCheck: [
      'Is every external interface from the code shown, with the same names in diagram and table?',
      'Does every interface state its purpose and the data that is exchanged?',
      'Is the system shown as one black box, without its internal parts?',
      'Is it clear which protocol or channel carries which business interface, where this matters?'
    ],
    relatedSections: [
      { section: '01_introduction_and_goals', why: 'The users here match its use cases and stakeholders' },
      { section: '05_building_block_view', why: 'Level 1 has to show the same external interfaces' },
      { section: '07_deployment_view', why: 'Technical channels appear there as connections between nodes' },
      { section: '11_technical_risks', why: 'A partner that can fail, cost money, or leak data is a risk' }
    ],
    tips: [
      tip('3-3', 'Combine the context diagram with a table!'),
      tip('3-4', 'Explicitly indicate risks in the context!'),
      tip('3-5', 'Restrict the context to an overview, avoid too many details!'),
      tip('3-9', 'Show all (all!) external interfaces!')
    ]
  },
  '04_solution_strategy': {
    whereToLook: [
      'Package manifests, base images, and infrastructure files: the main technologies',
      'Top-level folders and entry points: the decomposition and the architectural style',
      'Existing ADRs, design documents, pull requests, and commit messages: the reasons',
      'The user: why these approaches, and which alternatives were rejected'
    ],
    selfCheck: [
      'Does every quality goal from section 1 have an approach that helps to reach it?',
      'Does every approach state its reason and its trade-off?',
      'Are technologies, top-level decomposition, and organizational decisions covered, as far as they matter?',
      'Is the section short, with links to sections 5, 8, and 9 instead of details?'
    ],
    relatedSections: [
      { section: '01_introduction_and_goals', why: 'Its quality goals are the reason for the strategy' },
      { section: '02_architecture_constraints', why: 'Constraints rule out some of the options' },
      { section: '08_concepts', why: 'It explains in detail how an approach works' },
      { section: '09_architecture_decisions', why: 'It holds the full reasoning for the main choices' }
    ],
    tips: [
      tip('4-1', 'Explain the solution strategy as compact as possible (e.g. as list of keywords)!'),
      tip('4-2', 'Describe the solution approaches as a table!'),
      tip('4-4', 'In the solution strategy, refer to concepts, views or code!'),
      tip('4-6', 'Justify the solution strategy!')
    ]
  },
  '05_building_block_view': {
    whereToLook: [
      'Top-level source folders, packages, modules, and services: candidates for level 1',
      'Imports and build dependencies: the relations between the building blocks',
      'Public exports, controllers, and interface definitions: the interfaces',
      'Module READMEs, header comments, and tests: the responsibilities',
      'The user: why the system is divided this way'
    ],
    selfCheck: [
      'Does level 1 cover all source code of the system, and does each building block name its folder or package?',
      'Does every building block state its responsibility in one or two sentences?',
      'Does every white box give the reason for its decomposition?',
      'Do diagram and text name the same building blocks, and the same external interfaces as section 3?',
      'Is there a level 2 or 3 only where the detail helps?'
    ],
    relatedSections: [
      { section: '03_context_and_scope', why: 'Its external interfaces have to appear on level 1' },
      { section: '06_runtime_view', why: 'Its scenarios use the building blocks and their names' },
      { section: '07_deployment_view', why: 'It maps the building blocks to infrastructure' },
      { section: '08_concepts', why: 'What several building blocks have in common is described there once' },
      { section: '09_architecture_decisions', why: 'It holds the reasons for the structure' }
    ],
    tips: [
      tip('5-3', "Always describe level-1 of the building block view ('Level-1 is your friend')!"),
      tip('5-5', 'Describe the responsibility or purpose of every (important) blackbox!'),
      tip('5-8', 'Justify every whitebox structure!'),
      tip('5-14', 'Explain where to find the source code of your building blocks!'),
      tip('5-27', 'Refine only a few building blocks!')
    ]
  },
  '06_runtime_view': {
    whereToLook: [
      'Controllers, command handlers, message consumers, and scheduled jobs: where a scenario starts',
      'End-to-end and integration tests: the important flows, step by step',
      'Error handlers, retries, timeouts, and transactions: what happens when something fails',
      'Status fields and state machines, startup and shutdown code: flows that are easily overlooked',
      'The user: which scenarios are critical or often misunderstood'
    ],
    selfCheck: [
      'Are there only a few scenarios, chosen because they are important, risky, or hard to understand?',
      'Is every participant a building block from section 5 or a partner from section 3, with the same name?',
      'Is at least one error or recovery case shown?',
      'Did you follow every step in the code?'
    ],
    relatedSections: [
      { section: '01_introduction_and_goals', why: 'Its essential use cases are the first candidates for scenarios' },
      { section: '05_building_block_view', why: 'It defines the participants. A missing one is a gap there' }
    ],
    tips: [
      tip('6-1', 'Always map existing building blocks to the activities within runtime scenarios!'),
      tip('6-2', 'Document only a few runtime scenarios!'),
      tip('6-3', "Document 'schematic' (instead of detailed) scenarios!"),
      tip('6-6', 'Describe excerpts of scenarios (partial scenarios)!')
    ]
  },
  '07_deployment_view': {
    whereToLook: [
      'Dockerfile, Compose, Kubernetes, and Helm files: artifacts, nodes, ports, and health checks',
      'Terraform, CloudFormation, or other infrastructure code: networks, storage, and managed services',
      'CI/CD pipelines: how a version is built, tested, deployed, and rolled back',
      'Settings per environment: the differences between development, staging, and production',
      'The user: what really runs in production, and who operates it'
    ],
    selfCheck: [
      'Is every building block that runs on its own mapped to an infrastructure element?',
      'Are the differences between the environments described?',
      'Is there a reason for the chosen infrastructure, such as a quality goal or a constraint?',
      'Is it clear how a new version gets into production, and how to go back?',
      'Are scaling, its limits, and the protection of the network described, as far as they matter?'
    ],
    relatedSections: [
      { section: '03_context_and_scope', why: 'Its technical channels match the connections here' },
      { section: '05_building_block_view', why: 'Every deployed artifact consists of its building blocks' }
    ],
    tips: [
      tip('7-2', 'Explain hardware and infrastructure decisions!'),
      tip('7-3', 'Document the various environments!'),
      tip('7-5', 'Document the mapping of building-blocks to hardware!'),
      tip('7-9', 'Explain what (else) is relevant for productive use (aka operation) of the system!')
    ]
  },
  '08_concepts': {
    whereToLook: [
      'Middleware, decorators, base classes, and shared libraries: solutions that are used in many places',
      'Code for login, validation, error handling, logging, and transactions: the technical concepts',
      'Loading of settings, handling of secrets, and backup scripts: concepts for operation',
      'Entities, schemas, and migrations: the domain model',
      'The user: which of these are rules for the team, and which only happened'
    ],
    selfCheck: [
      'Does every concept concern several building blocks? Otherwise it belongs into section 5',
      'Does every concept explain how it works, with a link to an example in the code?',
      'Are only the concepts left that matter for this system?',
      'Did you consider security, sensitive data, error handling, logging, settings, and tests?',
      'Does the code follow the concept, and are exceptions named?'
    ],
    relatedSections: [
      { section: '04_solution_strategy', why: 'It names the approaches that are explained here' },
      { section: '05_building_block_view', why: 'It shows the building blocks that apply a concept' },
      { section: '12_glossary', why: 'It defines the terms of the domain model' }
    ],
    tips: [
      tip('8-3', 'Restrict documentation of concepts to the most important topics!'),
      tip('8-4', 'In concepts, explain HOW it works!'),
      tip('8-8', 'Document concepts with source code!'),
      tip('8-10', 'Use the collection from arc42 as checklist for concepts!')
    ]
  },
  '09_architecture_decisions': {
    whereToLook: [
      'Folders such as docs/adr or docs/decisions, and design documents: decisions that are already recorded',
      'Commits and pull requests that add or replace a central dependency, or move many files',
      'Comments that say "because", "instead of", or "workaround"',
      'The user: the reasons, the rejected alternatives, and who decided. The code only shows the result'
    ],
    selfCheck: [
      'Is every decision relevant for the architecture: expensive to change, or important for structure or quality?',
      'Does every decision name alternatives with the reason against them, and also its negative consequences?',
      'Do the reasons come from a source or from the user, and not from a guess?',
      'Is a decision only "accepted" if the user confirmed it, and does a replaced one name its successor?'
    ],
    relatedSections: [
      { section: '02_architecture_constraints', why: 'A constraint is often the reason for a decision' },
      { section: '04_solution_strategy', why: 'It summarizes the most important decisions' },
      { section: '05_building_block_view', why: 'A decision can add, split, or replace building blocks' },
      { section: '11_technical_risks', why: 'Negative consequences can be risks or technical debt' }
    ],
    tips: [
      tip('9-1', 'Document only architecturally relevant decisions!'),
      tip('9-2', 'Document decision criteria!'),
      tip('9-3', 'Provide reasons for important decisions!'),
      tip('9-6', 'Document rejected alternatives!')
    ]
  },
  '10_quality_requirements': {
    whereToLook: [
      'Tests for performance, load, security, and accessibility: expectations with numbers',
      'Timeouts, rate limits, retries, and size limits: the behavior under load and in case of errors',
      'Alerts, dashboards, and service level agreements: what operation measures',
      'Quality gates in CI, such as coverage, audits, and static analysis',
      'The user: the target values. A limit in the code shows what was built, not what is required'
    ],
    selfCheck: [
      'Does every quality goal from section 1 have at least one scenario?',
      'Does every scenario name a trigger, the reaction of the system, and a value that can be measured?',
      'Are there scenarios for usage and peak load, for changes, and for failures?',
      'Did the user confirm the target values?',
      'Is it clear which requirement wins if two of them conflict?'
    ],
    relatedSections: [
      { section: '01_introduction_and_goals', why: 'It holds the top quality goals. The details belong here' },
      { section: '11_technical_risks', why: 'A requirement that the system does not meet yet is a risk' }
    ],
    tips: [
      tip('10-5', 'Consider usage or application (quality) scenarios!'),
      tip('10-6', 'Consider change (quality) scenarios!!'),
      tip('10-7', 'Consider fault/error/failure (quality) scenarios!!'),
      tip('10-8', 'Use (quality) scenarios for architecture analysis or evaluation!')
    ]
  },
  '11_technical_risks': {
    whereToLook: [
      'TODO, FIXME, and HACK comments, skipped tests, and suppressed warnings',
      'Dependencies that are outdated, unmaintained, or vulnerable: run the audit of the package manager',
      'Large files that change often, and important code without tests',
      'External systems without timeout or fallback, and parts that exist only once',
      'Update and migration code: whether there is a way back, and a backup of the data',
      'Error handlers that only write to the log: failures that nobody notices',
      'Promises in the README, the privacy policy, and UI texts that the code does not keep',
      'Issues and incident reports: known problems and their workarounds',
      'The user: what worries the team, and what is planned'
    ],
    selfCheck: [
      'Are the entries ordered by priority?',
      'Does every entry state its effect, and a measure to avoid, reduce, or accept it?',
      'Is every entry backed by something you can link, such as a file, an issue, or a number?',
      'Is it clear what may happen (risk) and what already slows the team down (technical debt)?'
    ],
    relatedSections: [
      { section: '03_context_and_scope', why: 'Every external partner can be the source of a risk' },
      { section: '09_architecture_decisions', why: 'Its negative consequences can be risks or debt' },
      { section: '10_quality_requirements', why: 'A requirement that is not met yet belongs here' }
    ],
    tips: [
      tip('11-1', 'Search for problems and risks with different stakeholders!'),
      tip('11-2', 'Analyze (external) interfaces for problems and risks!'),
      tip('11-3', 'Identify problems or risks by qualitative evaluation!'),
      tip('11-6', 'Analyze source-code for problems and risks!')
    ]
  },
  '12_glossary': {
    whereToLook: [
      'Names of entities, tables, API resources, and events: the terms of the domain',
      'Abbreviations in code, UI texts, and documents',
      'The other sections: terms that they use without an explanation',
      'The user: the exact meaning, above all where two teams use a word differently'
    ],
    selfCheck: [
      'Are there only terms that are specific to the domain or the system, and no common knowledge?',
      'Does every term have one definition, and do synonyms and old names point to the preferred term?',
      'Do code and other sections use the terms in this meaning?',
      'Are there translations, if the team works in more than one language?'
    ],
    relatedSections: [
      { section: '08_concepts', why: 'Its domain model shows how the terms are related' }
    ],
    tips: [
      tip('12-2', 'Document the glossary as a table!'),
      tip('12-4', 'Include translations in the glossary!'),
      tip('12-5', 'Keep the glossary compact! Avoid trivia.')
    ]
  }
};
