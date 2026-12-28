/** Czech templates of earlier versions; see index.ts. */

import type { PreviousTemplates } from './index.js';

export const previous: PreviousTemplates = {
  '01_introduction_and_goals': {
    asciidoc: [
      `|Product Owner |[Jméno/Email] |[Co očekávají od architektury]
|Vývojový tým |[Název týmu] |[Co potřebují vědět]
|Provoz |[Tým/Osoba] |[Požadavky na nasazení a provoz]
|Koncoví uživatelé |[Typ] |[Očekávání uživatelského rozhraní]`
    ],
    markdown: [
      `| Product Owner | [Jméno/Email] | [Co očekávají od architektury] |
| Vývojový tým | [Název týmu] | [Co potřebují vědět] |
| Provoz | [Tým/Osoba] | [Požadavky na nasazení a provoz] |
| Koncoví uživatelé | [Typ] | [Očekávání uživatelského rozhraní] |`
    ]
  },
  '02_architecture_constraints': {
    asciidoc: [
      `Viz link:https://docs.arc42.org/section-2/[Omezení architektury] v dokumentaci arc42.`
    ],
    markdown: [
      `Viz [Omezení architektury](https://docs.arc42.org/section-2/) v dokumentaci arc42.`
    ]
  },
  '03_context_and_scope': {
    asciidoc: [
      `Viz link:https://docs.arc42.org/section-3/[Kontext a rozsah] v dokumentaci arc42.`
    ],
    markdown: [
      `Viz [Kontext a rozsah](https://docs.arc42.org/section-3/) v dokumentaci arc42.`
    ]
  },
  '06_runtime_view': {
    asciidoc: [
      `[Popište kroky a interakce]`,
      `Viz link:https://docs.arc42.org/section-6/[Perspektiva runtime] v dokumentaci arc42.`
    ],
    markdown: [
      `[Popište kroky a interakce]`,
      `Viz [Perspektiva runtime](https://docs.arc42.org/section-6/) v dokumentaci arc42.`
    ]
  },
  '07_deployment_view': {
    asciidoc: [
      `[Proč byla zvolena tato architektura nasazení]
[Jak toto nasazení podporuje kvalitativní cíle]`,
      `Viz link:https://docs.arc42.org/section-7/[Perspektiva nasazení] v dokumentaci arc42.`
    ],
    markdown: [
      `[Proč byla zvolena tato architektura nasazení]
[Jak toto nasazení podporuje kvalitativní cíle]`,
      `Viz [Perspektiva nasazení](https://docs.arc42.org/section-7/) v dokumentaci arc42.`
    ]
  },
  '08_concepts': {
    asciidoc: [
      `[Popište přístup k autentizaci: JWT, OAuth2, atd.]
[Popište přístup k autorizaci: RBAC, ABAC, atd.]
[Popište, jak jsou chyby zpracovávány v celém systému]`,
      `Viz link:https://docs.arc42.org/section-8/[Průřezové koncepty] v dokumentaci arc42.`
    ],
    markdown: [
      `[Popište přístup k autentizaci: JWT, OAuth2, atd.]
[Popište přístup k autorizaci: RBAC, ABAC, atd.]
[Popište, jak jsou chyby zpracovávány v celém systému]`,
      `Viz [Průřezové koncepty](https://docs.arc42.org/section-8/) v dokumentaci arc42.`
    ]
  },
  '09_architecture_decisions': {
    asciidoc: [
      `[Navrženo | Přijato | Zastaralé | Nahrazeno]
[Popište problém motivující toto rozhodnutí]
[Popište rozhodnutí, které bylo učiněno]`
    ],
    markdown: [
      `[Navrženo | Přijato | Zastaralé | Nahrazeno]
[Popište problém motivující toto rozhodnutí]
[Popište rozhodnutí, které bylo učiněno]`
    ]
  },
  '11_technical_risks': {
    asciidoc: [
      `[Popište, jak jsou rizika monitorována a kontrolována]`,
      `Viz link:https://docs.arc42.org/section-11/[Rizika a technický dluh] v dokumentaci arc42.`
    ],
    markdown: [
      `[Popište, jak jsou rizika monitorována a kontrolována]`,
      `Viz [Rizika a technický dluh](https://docs.arc42.org/section-11/) v dokumentaci arc42.`
    ]
  }
};
