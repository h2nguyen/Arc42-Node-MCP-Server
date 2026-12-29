/**
 * Tests for the comparison of sections, above all for what must not be reported
 */

import { describe, expect, it } from 'vitest';
import { analyzeSection } from '../section-reference.js';
import { compareSections, extractPartners, extractQualityGoals, type LoadedSection } from '../section-comparison.js';
import type { OutputFormatCode } from '../templates/formats/index.js';
import { getTemplateForFormat } from '../templates/index.js';
import type { LanguageCode } from '../templates/locales/index.js';
import type { Arc42Section } from '../types.js';

const FORMATS = ['asciidoc', 'markdown'] as const;

/** A goal that section 4 names, one that it does not name, and people in the words of the language */
const LANGUAGES: Record<LanguageCode, [covered: string, missing: string, ...people: string[]]> = {
  EN: ['Performance', 'Security', 'End users', 'Sales team'],
  DE: ['Performance', 'Sicherheit', 'Endkunden', 'Nutzer:in'],
  ES: ['Rendimiento', 'Seguridad', 'Usuario final', 'Clientes'],
  FR: ['Performance', 'Sécurité', 'Utilisateur final', 'Employés'],
  IT: ['Prestazioni', 'Sicurezza', 'Utente finale', 'Clienti'],
  NL: ['Prestaties', 'Beveiliging', 'Eindgebruiker', 'Klanten'],
  PT: ['Desempenho', 'Segurança', 'Usuário final', 'Funcionários'],
  RU: ['Производительность', 'Безопасность', 'Конечный пользователь', 'Клиенты'],
  CZ: ['Výkon', 'Bezpečnost', 'Koncový uživatel', 'Zákazníci'],
  UKR: ['Продуктивність', 'Безпека', 'Кінцевий користувач', 'Клієнти'],
  ZH: ['性能', '安全性', '最终用户', '企业客户'],
  VI: ['Hiệu năng', 'Tính bảo mật', 'Người dùng cuối', 'Khách hàng']
};

async function load(language: LanguageCode, format: OutputFormatCode, contents: Partial<Record<Arc42Section, string>>) {
  const loaded = new Map<Arc42Section, LoadedSection>();
  for (const [name, content] of Object.entries(contents)) {
    const section = name as Arc42Section;
    loaded.set(section, { section, path: '', format, content, analysis: await analyzeSection(content, section, format, language) });
  }
  return loaded;
}

describe.each(Object.keys(LANGUAGES) as LanguageCode[])('comparison in %s', language => {
  const [covered, missing, ...people] = LANGUAGES[language];

  it.each(FORMATS)('finds exactly the missing names in our own template (%s)', async format => {
    const mark = format === 'asciidoc' ? '=' : '#';
    const template = (section: Arc42Section) => getTemplateForFormat(section, language, format);
    const withPartners = (names: string[]) => {
      const lines = template('03_context_and_scope').split('\n');
      const row = lines.findIndex(line => /^\|\s*\[/.test(line));
      const width = lines[row].replace(/^\||\|\s*$/g, '').split('|').length;
      const rows = names.map(name => `| ${[name, ...Array(width - 1).fill('x')].join(' | ')}${format === 'markdown' ? ' |' : ''}`);
      return [...lines.slice(0, row), ...rows, ...lines.slice(row + 1)].join('\n');
    };
    const goalTable = template('01_introduction_and_goals').split('\n')
      .map(line => line.replace(/^(\|\s*1\s*\|)[^|]*(.*)$/, `$1 ${covered} $2`).replace(/^(\|\s*2\s*\|)[^|]*(.*)$/, `$1 ${missing} $2`))
      .join('\n');

    const { contradictions, questions } = await compareSections(await load(language, format, {
      '01_introduction_and_goals': goalTable,
      '03_context_and_scope': withPartners([...people, 'Stripe', 'SAP', 'Salesforce']),
      '04_solution_strategy': `${mark} 4\n\n${covered}: Redis.\n`,
      '05_building_block_view': `${mark} 5\n\nStripe, SAP.\n`,
      '10_quality_requirements': `${mark} 10\n\n${covered}, ${missing}: 200 ms.\n`
    }), language);

    expect(contradictions.map(({ rule, message }) => [rule, /"([^"]+)"/.exec(message)?.[1]])).toEqual([
      ['goal-without-approach', missing],
      ['partner-without-building-block', 'Salesforce']
    ]);
    expect(questions[0].question).toContain(`(${covered}, ${missing})`);
  });
});

describe('extractQualityGoals', () => {
  it.each([
    ['a Markdown table', 'markdown', '## Quality Goals\n\n| Prio | Goal |\n|--|--|\n| 1 | **Speed** |\n| 2 | Safety |\n\n## Other\n\n| 1 | No |\n'],
    ['an AsciiDoc table with one row per line', 'asciidoc', '== Quality Goals\n\n|===\n|Prio |Goal\n|1 |*Speed*\n|2 |Safety\n|===\n'],
    ['an AsciiDoc table with one cell per line', 'asciidoc', '== Quality Goals\n\n|===\n|Prio |Goal\n\n|1\n|Speed\n\n|2\n|Safety\n|===\n'],
    ['a cell with a dash', 'asciidoc', '== Quality Goals\n\n|===\n|Prio |Goal |Example\n\n|1\n|Speed\n|-\n\n|2\n|Safety\n|-\n|===\n'],
    ['links', 'markdown', '## Quality Goals\n\n| Prio | Goal |\n|--|--|\n| 1 | [Speed](#speed) |\n| 2 | [Safety](#safety) |\n'],
    ['a list', 'markdown', '## Quality Goals\n\n1. **Speed**: fast\n2. Safety - no accidents\n'],
    ['a list with details', 'markdown', '## Quality Goals\n\n- Speed\n  - answers in 1 s\n- Safety\n    1. no accidents\n'],
    ['another column order', 'markdown', '## Quality Goals\n\n| Goal | Priority |\n|--|--|\n| Speed | Very high |\n| Safety | High |\n'],
    ['other ranks', 'markdown', '## Quality Goals\n\n| # | Attribute |\n|--|--|\n| #1 | Speed |\n| ⭐⭐ | Safety |\n'],
    ['ranks in words', 'markdown', '## Quality Goals\n\n| Priority | Attribute |\n|--|--|\n| Must have | Speed |\n| Should have | Safety |\n'],
    ['a goal with several rows', 'asciidoc', '== Quality Goals\n\n|===\n|Attribute |Example\n.2+|Speed |Search\n|Checkout\n|Safety |Login\n|===\n'],
    ['a goal that is named twice', 'markdown', '## Quality Goals\n\n| Prio | Goal |\n|--|--|\n| 1 | Speed |\n| 2 | Safety |\n| 3 | **Speed** |\n'],
    ['numbers with letters', 'markdown', '## Quality Goals\n\n| Label | Attribute |\n|--|--|\n| QG-1 | Speed |\n| QG-2 | Safety |\n'],
    ['numbers in a list', 'markdown', '## Quality Goals\n\n- **Q1**: Speed\n- Q2 - Safety: no accidents\n'],
    ['a heading per goal', 'markdown', '## Quality Goals\n\n### 1. Speed\n\n- **Target**: 1 s\n\n### 2. Safety\n\n- **Target**: 0 accidents\n'],
    ['a list before other headings', 'markdown', '## Quality Goals\n\n- Speed\n- Safety\n\n### Non-Goals\n\n- Offline mode\n']
  ] as const)('reads %s', (_, format, content) => {
    expect(extractQualityGoals(content, format, ['Quality Goals'])).toEqual(['Speed', 'Safety']);
  });

  it('finds the column by its title', () => {
    const content = '== Objectif\n\n|===\n|Priorité |Objectif de qualité |Motivation\n|Haute |Vitesse |x\n|===\n\n|===\n|Priorité |But\n|Basse |Coût\n|===\n';
    expect(extractQualityGoals(content, 'asciidoc', ['Objectif'], [['Priorité', 'Objectif de qualité', 'Motivation']]))
      .toEqual(['Vitesse', 'Coût']);
  });

  it('does not guess what stands below other headings', () => {
    const content = '## Quality Goals\n\n### 1.2.1 Overview\n\n- Three goals\n\n### 1.2.2 Details\n\n| Metric | Target |\n|--|--|\n| Time | 1 s |\n';
    expect(extractQualityGoals(content, 'markdown', ['Quality Goals'], [['Priority', 'Quality Goal']])).toEqual([]);
  });

  it('returns nothing without the heading', () => {
    expect(extractQualityGoals('# Goals\n\n- Speed\n', 'markdown', ['Quality Goals'])).toEqual([]);
  });
});

describe('extractPartners', () => {
  const partners = (names: string[], before = '', stakeholders: string[] = [], language: LanguageCode = 'EN', title = 'Partner') => {
    const table = (title: string, rows: string[]) => `| ${title} | Input |\n|---|---|\n${rows.map(name => `| ${name} | x |`).join('\n')}\n`;
    return extractPartners(
      { content: `# 3\n\n## Business Context\n\n${before}\n\n${table(title, names)}`, format: 'markdown' },
      { content: `# 1\n\n## Stakeholders\n\n${table('Role', stakeholders)}`, format: 'markdown' },
      language
    );
  };

  it('keeps systems whose names contain a word for people', async () => {
    const systems = [
      'Customer Portal', 'User Directory (LDAP)', 'Microsoft Teams', 'Steam', 'phpMyAdmin', 'MCP Clients', 'Password Manager',
      'Database of customers'
    ];
    expect(await partners(systems)).toEqual(systems);
    const german = ['Kundenportal', 'Mitarbeiterverwaltung', 'Personendatenbank'];
    expect(await partners(german, '', [], 'DE')).toEqual(german);
    const vietnamese = ['Thư viện quốc gia', 'Ngân hàng'];
    expect(await partners(vietnamese, '', [], 'VI')).toEqual(vietnamese);
  });

  it.each<[LanguageCode, string[]]>([
    ['EN', ['Users of the web portal', 'Operator', 'Guest', 'Manager', 'Librarian (person)', '👤 Librarian', 'Customers / Visitors']],
    ['DE', ['Mitarbeiter Vertrieb', 'Mitarbeiter/-innen', 'Kunden im Webshop', 'Team Vertrieb', 'Kund*innen', 'Nutzende Person', 'Users']],
    ['NL', ['Medewerker magazijn', 'Bezoekers']],
    ['IT', ['Team Vendite', 'Operatore']],
    ['RU', ['Оператор', 'Конечные пользователи']],
    ['ZH', ['用户（浏览器）', '管理员(后台)', '使用者', '操作员']],
    ['VI', ['Người quản trị', 'Quản trị viên', 'Nhân viên kho', 'Lập trình viên', 'Nhóm vận hành']]
  ])('leaves out people in %s', async (language, names) => {
    expect(await partners([...names, 'Stripe'], '', [], language)).toEqual(['Stripe']);
  });

  it.each([
    ['PlantUML', 'actor "Shop\\nOwner" as owner\nactor :Editor:\nactor Auditor as a\nactor pa as "Press Agency"'],
    ['Mermaid', 'actor o as Shop Owner\nactor e as Editor\nactor Auditor\nactor p as Press Agency'],
    ['C4', 'Person(o, "Shop Owner", "Sells")\nPerson_Ext(e, "Editor")\nPerson(a, "Auditor")\nPerson(p, "Press Agency")'],
    ['Structurizr', 'o = person "Shop Owner"\ne = person "Editor"\na = person "Auditor"\np = person "Press Agency"'],
    ['Mermaid flowchart', 'o([Shop Owner]) --> s\ne(("Editor")) --> s[Shop]\na[👤 Auditor] --> s\np["fa:fa-users Press Agency"] --> s\ns --> b[Bank]']
  ])('leaves out the people in a %s diagram', async (_, diagram) => {
    const names = ['Shop owners', 'Editor (freelance)', 'Auditor', 'Press Agency', 'Bank'];
    expect(await partners(names, `\`\`\`x\n${diagram}\n\`\`\``)).toEqual(['Bank']);
  });

  it('leaves out stakeholders, also if one cell names several', async () => {
    expect(await partners(['Restaurant Operator (B2B)', 'SRE', 'Payment provider'], '', ['Restaurant operators (Mario)', 'Platform lead / SRE']))
      .toEqual(['Payment provider']);
    expect(await partners(['Users / Customers', 'Users / CRM'])).toEqual(['Users / CRM']);
    expect(await partners(['SRE', 'Bank'], '', ['1 | SRE', '2 | Lead'])).toEqual(['Bank']);
  });

  it('finds the stakeholders in a list', async () => {
    const context = { content: '# 3\n\n## Business Context\n\n| Partner | Input |\n|---|---|\n| Auditor | x |\n| Bank | x |\n', format: 'markdown' } as const;
    const goals = { content: '# 1\n\n## Stakeholders\n\n- **Auditor**: wants reports\n', format: 'markdown' } as const;
    expect(await extractPartners(context, goals, 'EN')).toEqual(['Bank']);
  });

  it('names each partner once, and no placeholders', async () => {
    expect(await partners(['Stripe', '**Stripe** (EU)', '[System name]', '-'])).toEqual(['Stripe']);
  });

  it('does not take a number for the name, but a short name with a digit', async () => {
    expect(await partners(['S3', 'DB2'])).toEqual(['S3', 'DB2']);
    expect(await partners(['P1 | S3', 'P2 | Bank'], '', [], 'EN', 'ID | Partner')).toEqual(['S3', 'Bank']);
    expect(await partners(['1 | S3', '2. | Bank'], '', [], 'EN', '# | System')).toEqual(['S3', 'Bank']);
  });

  it('does not take the next column for the name if a partner has several rows', async () => {
    expect(await partners(['Bank', ' | Nightly file', 'Shop'])).toEqual(['Bank', 'Shop']);
  });

  it('finds the column and the table by the title', async () => {
    expect(await partners(['Inbound | Bank', 'Outbound | Shop'], '', [], 'EN', 'Direction | Communication partner')).toEqual(['Bank', 'Shop']);
    expect(await partners(['Bank'], '| Term | Meaning |\n|---|---|\n| B2B | x |\n')).toEqual(['Bank']);
  });

  it('does not take "None" for a partner', async () => {
    expect(await partners(['None', 'N/A', 'Keine', '无', 'TBD'])).toEqual([]);
  });

  it('uses the technical context only without a table in the business context', async () => {
    const technical = (title: string) => `## Technical Context\n\n| ${title} | Protocol |\n|---|---|\n| Bank | REST |\n`;
    const read = (content: string) => extractPartners({ content: `# 3\n\n${content}`, format: 'markdown' }, undefined, 'EN');

    expect(await read(`## Business Context\n\nText.\n\n${technical('Partner')}`)).toEqual(['Bank']);
    expect(await read(`## Business Context\n\nText.\n\n${technical('Port')}`)).toEqual([]);
    expect(await read(`## Business Context\n\n| Actor | Input |\n|---|---|\n| Shop | x |\n\n${technical('Partner')}`)).toEqual(['Shop']);
  });
});

describe('compareSections', () => {
  const missing = async (language: LanguageCode, target: '04_solution_strategy' | '05_building_block_view', name: string, text: string) => {
    const goals = `# 1\n\n## Quality Goals\n\n| Priority | Quality Goal |\n|---|---|\n| 1 | ${name} |\n`;
    const context = `# 3\n\n## Business Context\n\n| Partner | Input |\n|---|---|\n| ${name} | x |\n`;
    const { contradictions } = await compareSections(await load(language, 'markdown', {
      ...(target === '04_solution_strategy' ? { '01_introduction_and_goals': goals } : { '03_context_and_scope': context }),
      [target]: `# Section\n\n${text}\n`
    }), language);
    return contradictions.length > 0;
  };

  it.each<[LanguageCode, string, string, boolean]>([
    ['EN', 'Security', 'Secure by default', false],
    ['EN', 'Internationalization', 'Every interface is internal', true],
    ['EN', 'Internationalization', 'International texts', false],
    ['DE', 'Interoperabilität', 'Interoperable Formate', false],
    ['RU', 'Надёжность', 'Надежная доставка', false],
    ['ZH', '安全性', '默认安全', false],
    ['ZH', '可维护性', '易于维护', false],
    ['ZH', '安全性', '性能优先', true],
    ['EN', 'Scalability', 'Containers scale horizontally', false],
    ['EN', 'Testability', 'Unittests for every module', false],
    ['EN', 'Testability', 'Always the latest version', true],
    ['EN', 'Usability', 'A usable interface', false],
    ['EN', 'Usability', 'Reusable modules', true],
    ['EN', 'Safety', 'Safe defaults', false],
    ['EN', 'Portability', 'Runs on portable containers', false],
    ['EN', 'Portability', 'We support reports', true],
    ['EN', 'Stability', 'An established framework', true],
    ['DE', 'Testbarkeit', 'Automatische Integrationstests', false],
    ['DE', 'Wartbarkeit', 'Schichten erleichtern die Wartung', false],
    ['NL', 'Schaalbaarheid', 'Containers opschalen', false],
    ['NL', 'Schaalbaarheid', 'Een schaalbare database', false],
    ['CZ', 'Testovatelnost', 'Automatické testy', false],
    ['CZ', 'Udržovatelnost', 'Snadná údržba', false],
    ['RU', 'Тестируемость', 'Автоматические тесты', false],
    ['UKR', 'Тестованість', 'Автоматичні тести', false],
    ['ES', 'Escalabilidad', 'Los contenedores escalan', false],
    ['FR', 'Testabilité', 'Des tests automatiques', false]
  ])('%s: goal %s, section 4 says "%s"', async (language, goal, text, expected) => {
    expect(await missing(language, '04_solution_strategy', goal, text)).toBe(expected);
  });

  it.each<[LanguageCode, string, string, boolean]>([
    ['EN', 'SAP', 'The adapter for SAP', false],
    ['EN', 'SAP', 'Data flows through a sapphire queue', true],
    ['EN', 'E-Mail server', 'The email adapter', false],
    ['EN', 'External payment service', 'A service for external systems', true],
    ['EN', 'External service', 'The external service', false],
    ['EN', 'Payment (Stripe, PayPal)', 'The Stripe adapter', false],
    ['EN', 'Bank of API', 'The API', true],
    ['DE', 'Zahlungsdienst', 'Modul Zahlung', false],
    ['ZH', '支付服务', '订单服务', true],
    ['ZH', '支付服务', '支付模块', false],
    ['VI', 'Hệ thống thanh toán', 'Hệ thống có hai khối', true],
    ['VI', 'Hệ thống thanh toán', 'Khối thanh toán', false],
    ['EN', 'SAP', '`SapAdapter` sends orders', false],
    ['EN', 'CRM', '`CRMClient` reads customers', false],
    ['EN', 'GitHub', 'The github module', false],
    ['EN', 'Git server', 'The Git adapter', false],
    ['EN', 'Git server', 'A digital server', true],
    ['EN', 'npm registry', 'The npm client', false],
    ['EN', 'The CRM', 'The shop', true],
    ['EN', 'Stripe', 'Strict types, no strings', true],
    ['EN', 'Banks', 'The bank adapter', false],
    ['DE', 'Banken', 'Die Bankanbindung', false],
    ['ES', 'Banco', 'El adaptador bancario', false],
    ['CZ', 'Pošta', 'Komunikuje s poštou', false],
    ['RU', 'Биржа', 'Обмен с биржей', false],
    ['VI', 'Kho SAP', 'Khối thanh toán', true]
  ])('%s: partner %s, section 5 says "%s"', async (language, partner, text, expected) => {
    expect(await missing(language, '05_building_block_view', partner, text)).toBe(expected);
  });

  it('does not judge a section whose text is in other files', async () => {
    const loaded = await load('EN', 'asciidoc', {
      '01_introduction_and_goals': '= 1\n\n== Quality Goals\n\n* Security: x\n',
      '04_solution_strategy': '= 4\n\nSee below.\n\ninclude::strategy/security.adoc[]\n'
    });
    expect((await compareSections(loaded, 'EN')).contradictions).toEqual([]);
  });

  it.each([
    ['![Level 1](images/level1.svg)', false], ['Two modules.', true], ['`a::b` calls [x](y.md)', true]
  ])('looks for partners in section 5 only without a diagram in another file: %s', async (text, expected) => {
    expect(await missing('EN', '05_building_block_view', 'Stripe', text)).toBe(expected);
  });

  it('shortens long names and lists', async () => {
    const rows = Array.from({ length: 9 }, (_, index) => `| System ${index} ${'x'.repeat(80)} | y |`).join('\n');
    const { expected, contradictions } = await compareSections(await load('EN', 'markdown', {
      '03_context_and_scope': `# 3\n\n## Business Context\n\n| Partner | Input |\n|---|---|\n${rows}\n`
    }), 'EN');
    expect(contradictions).toEqual([]);
    expect(expected['05_building_block_view']).toMatch(/…, and 3 more$/);
    expect(expected['05_building_block_view']!.length).toBeLessThan(500);
  });
});
