/**
 * Words for people who use a system, to tell them from external systems in the
 * context tables of section 3.
 *
 * Only the usual words: people are also recognized by the diagram and by the
 * stakeholders. A word that software uses as well, such as "Teams", is left out.
 */

import type { LanguageCode } from './locales/index.js';

export interface PersonWords {
  /** Where the word stands in a name: "end user", "utilisateur final" */
  position: 'first' | 'last' | 'both' | 'any';
  /** The word may end a compound, such as "Endkunde" */
  compound?: boolean;
  words: readonly string[];
  /** Words that only mean people if the name has no other words: a "password manager" is software */
  alone?: readonly string[];
  /** What follows one of these words describes the people: "users of the portal" */
  prepositions?: readonly string[];
  /** For titles that have an ending in common */
  pattern?: RegExp;
}

export const PERSON_WORDS: Readonly<Record<LanguageCode, PersonWords>> = {
  EN: {
    position: 'last',
    words: [
      'user', 'users', 'customer', 'customers', 'employee', 'employees', 'person', 'persons', 'people', 'staff', 'team',
      'admin', 'admins', 'administrator', 'administrators', 'developer', 'developers', 'operator', 'operators', 'visitor',
      'visitors', 'guest', 'guests', 'member', 'members', 'owner', 'owners', 'engineer', 'engineers', 'architect', 'architects'
    ],
    alone: ['manager', 'managers', 'agent', 'agents', 'client', 'clients', 'editor', 'editors', 'author', 'authors'],
    prepositions: ['of', 'in', 'on', 'at', 'for', 'from', 'with', 'via', 'using', 'who', 'that']
  },
  DE: {
    position: 'both',
    compound: true,
    words: [
      'nutzer', 'nutzern', 'nutzerin', 'nutzerinnen', 'nutzende', 'anwender', 'anwenderin', 'anwenderinnen', 'anwendende',
      'kunde', 'kunden', 'kundin', 'kundinnen', 'mitarbeiter', 'mitarbeiterin', 'mitarbeiterinnen', 'mitarbeitende',
      'person', 'personen', 'administrator', 'administratoren', 'entwickler', 'entwicklerin', 'entwicklerinnen', 'betreiber',
      'betreiberin', 'besucher', 'besucherin', 'sachbearbeiter', 'sachbearbeiterin', 'redakteur', 'redakteurin', 'abteilung',
      'team'
    ],
    prepositions: ['im', 'in', 'am', 'an', 'auf', 'aus', 'bei', 'beim', 'der', 'des', 'fuer', 'mit', 'von', 'vom']
  },
  ES: {
    position: 'first',
    words: [
      'usuario', 'usuarios', 'usuaria', 'usuarias', 'cliente', 'clientes', 'empleado', 'empleados', 'persona', 'personas',
      'administrador', 'administradores', 'desarrollador', 'desarrolladores', 'operador', 'operadores', 'visitante',
      'visitantes', 'equipo'
    ]
  },
  FR: {
    position: 'first',
    words: [
      'utilisateur', 'utilisateurs', 'utilisatrice', 'utilisatrices', 'client', 'clients', 'employé', 'employés', 'personne',
      'personnes', 'administrateur', 'administrateurs', 'développeur', 'développeurs', 'opérateur', 'opérateurs', 'visiteur',
      'visiteurs', 'équipe'
    ]
  },
  IT: {
    position: 'first',
    words: [
      'utente', 'utenti', 'cliente', 'clienti', 'dipendente', 'dipendenti', 'impiegato', 'impiegati', 'persona', 'persone', 'amministratore',
      'amministratori', 'sviluppatore', 'sviluppatori', 'operatore', 'operatori', 'visitatore', 'visitatori',
      'team'
    ]
  },
  NL: {
    position: 'both',
    compound: true,
    words: [
      'gebruiker', 'gebruikers', 'klant', 'klanten', 'medewerker', 'medewerkers', 'persoon', 'personen', 'beheerder',
      'beheerders', 'ontwikkelaar', 'ontwikkelaars', 'bezoeker', 'bezoekers', 'team'
    ],
    prepositions: ['van', 'in', 'met', 'via', 'bij', 'voor', 'op', 'uit']
  },
  PT: {
    position: 'first',
    words: [
      'usuário', 'usuários', 'utilizador', 'utilizadores', 'cliente', 'clientes', 'funcionário', 'funcionários', 'pessoa',
      'pessoas', 'administrador', 'administradores', 'desenvolvedor', 'desenvolvedores', 'operador', 'operadores', 'visitante',
      'visitantes', 'equipe', 'equipa'
    ]
  },
  RU: {
    position: 'any',
    words: [
      'пользователь', 'пользователи', 'клиент', 'клиенты', 'покупатель', 'покупатели', 'сотрудник', 'сотрудники',
      'администратор', 'администраторы', 'разработчик', 'разработчики', 'оператор', 'операторы', 'посетитель', 'посетители',
      'команда'
    ]
  },
  CZ: {
    position: 'any',
    words: [
      'uživatel', 'uživatelé', 'zákazník', 'zákazníci', 'zaměstnanec', 'zaměstnanci', 'osoba', 'osoby', 'správce', 'správci',
      'administrátor', 'administrátoři', 'vývojář', 'vývojáři', 'operátor', 'operátoři', 'návštěvník', 'návštěvníci', 'tým'
    ]
  },
  UKR: {
    position: 'any',
    words: [
      'користувач', 'користувачі', 'клієнт', 'клієнти', 'покупець', 'покупці', 'працівник', 'працівники', 'співробітник',
      'співробітники', 'адміністратор', 'адміністратори', 'розробник', 'розробники', 'оператор', 'оператори', 'відвідувач',
      'відвідувачі', 'команда'
    ]
  },
  ZH: {
    position: 'last',
    compound: true,
    // Words that end in 员 or 者 name people, such as 管理员 (administrator) or 开发者 (developer).
    words: ['用户', '客户', '顾客', '员工', '访客', '团队', '员', '者']
  },
  // Words and the ending of "lập trình viên" (developer) from the Vietnamese arc42 template. With its accents,
  // because "viện" is an institute.
  VI: { position: 'first', words: ['người', 'khách hàng', 'nhóm'], pattern: /(?:^|\s)viên(?=\s|$)/iu }
};
