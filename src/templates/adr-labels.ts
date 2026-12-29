/**
 * Headings and words of an architecture decision record per language,
 * matching the section 9 templates.
 */

import type { LanguageCode } from './locales/language-strategy.js';

export const ADR_STATUSES = ['proposed', 'accepted', 'deprecated', 'superseded'] as const;
export type AdrStatus = (typeof ADR_STATUSES)[number];

export interface AdrLabels {
  status: string;
  date: string;
  context: string;
  decision: string;
  consequences: string;
  positive: string;
  negative: string;
  alternatives: string;
  statuses: Record<AdrStatus, string>;
}

function labels(
  [status, date, context, decision, consequences, positive, negative, alternatives]: string[],
  [proposed, accepted, deprecated, superseded]: string[]
): AdrLabels {
  return {
    status, date, context, decision, consequences, positive, negative, alternatives,
    statuses: { proposed, accepted, deprecated, superseded }
  };
}

export const ADR_LABELS: Record<LanguageCode, AdrLabels> = {
  EN: labels(
    ['Status', 'Date', 'Context', 'Decision', 'Consequences', 'Positive', 'Negative', 'Alternatives Considered'],
    ['Proposed', 'Accepted', 'Deprecated', 'Superseded']
  ),
  DE: labels(
    ['Status', 'Datum', 'Kontext', 'Entscheidung', 'Konsequenzen', 'Positiv', 'Negativ', 'Betrachtete Alternativen'],
    ['Vorgeschlagen', 'Akzeptiert', 'Veraltet', 'Ersetzt']
  ),
  CZ: labels(
    ['Stav', 'Datum', 'Kontext', 'Rozhodnutí', 'Důsledky', 'Pozitivní', 'Negativní', 'Zvážené alternativy'],
    ['Navrženo', 'Přijato', 'Zastaralé', 'Nahrazeno']
  ),
  ES: labels(
    ['Estado', 'Fecha', 'Contexto', 'Decisión', 'Consecuencias', 'Positivas', 'Negativas', 'Alternativas Consideradas'],
    ['Propuesta', 'Aceptada', 'Obsoleta', 'Reemplazada']
  ),
  FR: labels(
    ['Statut', 'Date', 'Contexte', 'Décision', 'Conséquences', 'Positives', 'Négatives', 'Alternatives considérées'],
    ['Proposé', 'Accepté', 'Obsolète', 'Remplacé']
  ),
  IT: labels(
    ['Stato', 'Data', 'Contesto', 'Decisione', 'Conseguenze', 'Positive', 'Negative', 'Alternative Considerate'],
    ['Proposto', 'Accettato', 'Deprecato', 'Sostituito']
  ),
  NL: labels(
    ['Status', 'Datum', 'Context', 'Beslissing', 'Consequenties', 'Positief', 'Negatief', 'Overwogen Alternatieven'],
    ['Voorgesteld', 'Geaccepteerd', 'Verouderd', 'Vervangen']
  ),
  PT: labels(
    ['Status', 'Data', 'Contexto', 'Decisão', 'Consequências', 'Positivas', 'Negativas', 'Alternativas Consideradas'],
    ['Proposta', 'Aceita', 'Obsoleta', 'Substituída']
  ),
  RU: labels(
    ['Статус', 'Дата', 'Контекст', 'Решение', 'Последствия', 'Положительные', 'Отрицательные', 'Рассмотренные альтернативы'],
    ['Предложено', 'Принято', 'Устарело', 'Заменено']
  ),
  UKR: labels(
    ['Статус', 'Дата', 'Контекст', 'Рішення', 'Наслідки', 'Позитивні', 'Негативні', 'Розглянуті альтернативи'],
    ['Запропоновано', 'Прийнято', 'Застаріло', 'Замінено']
  ),
  ZH: labels(
    ['状态', '日期', '上下文', '决策', '后果', '正面', '负面', '考虑的替代方案'],
    ['提议', '已接受', '已弃用', '已取代']
  ),
  VI: labels(
    ['Trạng thái', 'Ngày', 'Bối cảnh', 'Quyết định', 'Hệ quả', 'Tích cực', 'Tiêu cực', 'Các phương án đã cân nhắc'],
    ['Đề xuất', 'Đã chấp nhận', 'Đã lỗi thời', 'Đã được thay thế']
  )
};
