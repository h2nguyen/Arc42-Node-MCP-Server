import type { SectionState } from '../content-analysis.js';
import { analyzeSection } from '../section-reference.js';
import { PRACTICAL_GUIDANCE } from '../templates/practical-guidance.js';
import { WRITING_ORDER } from '../templates/writing-order.js';
import type { Arc42Section } from '../types.js';
import { findSectionFile, readSection, type Workspace } from '../workspace.js';

export type SectionStates = Record<Arc42Section, SectionState>;

/** The first section in the recommended order that is not written yet, with the reason for its place, or the review. */
export function nextSection(states: SectionStates, current?: Arc42Section): string[] {
  const next = WRITING_ORDER.find(({ section }) => section !== current && states[section] !== 'written');
  if (next) {
    return [
      // Not "continue with": the user may want this one section only.
      `Next unfinished section: ${next.section} (${states[next.section]}). ${next.why}`,
      // Not every system needs all 12 sections.
      'If the documentation is complete without it, review it with arc42-check'
    ];
  }
  if (current && states[current] !== 'written') return [];
  return ['All sections are written: review the documentation with arc42-check'];
}

/** Only then there is something to compare. An open point does not make the other statements wrong. */
function hasOwnContent(state: SectionState): boolean {
  return state === 'written' || state === 'in-progress';
}

async function readStates(workspace: Workspace): Promise<SectionStates> {
  const entries = await Promise.all(WRITING_ORDER.map(async ({ section }) => {
    const file = findSectionFile(workspace, section);
    const content = file && await readSection(file.path);
    const state: SectionState = !file || content === undefined
      ? 'missing'
      : (await analyzeSection(content, section, file.format, workspace.config.language)).state;
    return [section, state] as const;
  }));
  return Object.fromEntries(entries) as SectionStates;
}

interface WriteResult {
  section: Arc42Section;
  state: SectionState;
  openPlaceholders?: string[];
  missingParts?: string[];
}

/**
 * What to do after a write: first the open points of the section, then the
 * related sections that have to match it, then the next section.
 */
export async function nextStepsAfterWrite(
  workspace: Workspace,
  { section, state, openPlaceholders, missingParts }: WriteResult,
  compare = 'Compare with'
): Promise<string[]> {
  const steps: string[] = [];
  if (openPlaceholders || missingParts) {
    steps.push('Complete the open points with edit-section, or ask the user for the missing facts');
  } else if (state !== 'written') {
    steps.push('The section has little or no content of its own yet. Add facts from the code base and the user');
  }

  let states: SectionStates;
  try {
    states = await readStates(workspace);
  } catch {
    // The section is saved. A problem with another one must not look like a failed write.
    return [...steps, 'See the state of the other sections with arc42-status'];
  }
  if (hasOwnContent(state)) {
    steps.push(...PRACTICAL_GUIDANCE[section].relatedSections
      .filter(related => hasOwnContent(states[related.section]))
      .map(related => `${compare} ${related.section}: ${related.why}`));
  }
  return [...steps, ...nextSection(states, section)];
}
