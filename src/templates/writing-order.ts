/**
 * The recommended order to write the sections in: the ones that the others
 * build on come first. The skill and docs/usage.md show the same order, and a
 * test compares them.
 *
 * English only, because it is written for the agent; see ADR-020.
 */

import type { Arc42Section } from '../types.js';

export interface WritingStep {
  section: Arc42Section;
  /** Why the section comes at this place */
  why: string;
}

export const WRITING_ORDER: readonly WritingStep[] = [
  { section: '01_introduction_and_goals', why: 'The quality goals and stakeholders decide what matters in all other sections' },
  { section: '03_context_and_scope', why: 'Every view needs the boundary of the system and its external partners' },
  { section: '04_solution_strategy', why: 'It names the approaches that shape the structure of the system' },
  { section: '05_building_block_view', why: 'The runtime view, the deployment view, and the concepts refer to its building blocks' },
  { section: '09_architecture_decisions', why: 'It records the reasons behind sections 4 and 5 while they are fresh' },
  { section: '02_architecture_constraints', why: 'It explains what was given from outside, and which decisions that forced' },
  { section: '06_runtime_view', why: 'It shows how the building blocks from section 5 work together' },
  { section: '07_deployment_view', why: 'It shows where the building blocks from section 5 run' },
  { section: '08_concepts', why: 'It describes once what several building blocks have in common' },
  { section: '10_quality_requirements', why: 'It makes the quality goals from section 1 measurable' },
  { section: '11_technical_risks', why: 'It collects the problems that the other sections brought up' },
  { section: '12_glossary', why: 'It defines the terms that the other sections use' }
];
