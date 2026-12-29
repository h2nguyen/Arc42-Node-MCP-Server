/**
 * Tests for the practical guidance per section
 */

import { describe, expect, it } from 'vitest';
import { PRACTICAL_GUIDANCE } from '../../templates/practical-guidance.js';
import { ARC42_SECTIONS } from '../../types.js';

/** Every call of generate-template costs the agent this text, so it has to stay short. */
const MAX_LENGTH = 2000;

describe('practical guidance', () => {
  it('covers exactly the 12 sections', () => {
    expect(Object.keys(PRACTICAL_GUIDANCE)).toEqual(ARC42_SECTIONS);
  });

  describe.each(ARC42_SECTIONS)('%s', section => {
    const { whereToLook, selfCheck, relatedSections, tips } = PRACTICAL_GUIDANCE[section];

    it('is short', () => {
      expect(JSON.stringify(PRACTICAL_GUIDANCE[section]).length).toBeLessThanOrEqual(MAX_LENGTH);
      expect(tips.length).toBeGreaterThanOrEqual(3);
      expect(tips.length).toBeLessThanOrEqual(5);
    });

    it('names places in the code base first, and at last what to ask the user', () => {
      expect(whereToLook.length).toBeGreaterThanOrEqual(4);
      expect(whereToLook.findIndex(place => place.startsWith('The user: '))).toBe(whereToLook.length - 1);
    });

    it('asks questions for the self-check', () => {
      expect(selfCheck.length).toBeGreaterThanOrEqual(4);
      for (const question of selfCheck) expect(question).toContain('?');
    });

    it('names related sections that name this section as well', () => {
      const names = relatedSections.map(related => related.section);
      expect(names).not.toHaveLength(0);
      expect(new Set(names).size).toBe(names.length);
      expect(names).not.toContain(section);
      for (const name of names) {
        expect(PRACTICAL_GUIDANCE[name].relatedSections.map(related => related.section)).toContain(section);
      }
    });

    it('links each tip to its page in the arc42 documentation', () => {
      const number = Number(section.slice(0, 2));
      expect(new Set(tips.map(({ url }) => url)).size).toBe(tips.length);
      for (const { title, url } of tips) {
        const id = title.match(/^Tip (\d+-\d+): \S/)?.[1];
        expect(id).toMatch(new RegExp(`^${number}-`));
        expect(url).toBe(`https://docs.arc42.org/tips/${id}/`);
      }
    });
  });
});
