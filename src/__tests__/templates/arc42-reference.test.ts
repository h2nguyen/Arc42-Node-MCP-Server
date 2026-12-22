import { TEMPLATE_VERSIONS } from '../../templates/arc42-help/version.js';
import { describe, it, expect } from 'vitest';
import {
  ARC42_REFERENCE,
  Arc42Reference,
  getArc42ReferenceString,
  getArc42ReferenceMarkdown,
  getArc42ReferenceConfig,
  reloadArc42Reference,
  parseVersionProperties,
  getSubmoduleCommitSha
} from '../../templates/arc42-reference.js';

describe('arc42-reference', () => {
  describe('ARC42_REFERENCE', () => {
    it('should have a valid version format', () => {
      expect(ARC42_REFERENCE.version).toBeDefined();
      // Version format: X.X-LANG (e.g., "9.0-EN")
      expect(ARC42_REFERENCE.version).toMatch(/^\d+\.\d+(\.\d+)?-[A-Z]+$/);
    });

    it('should have a valid date', () => {
      expect(ARC42_REFERENCE.date).toBeDefined();
      // Date format: Month Year (e.g., "July 2025")
      expect(ARC42_REFERENCE.date).toMatch(/^[A-Za-z]+ \d{4}$/);
    });

    it('should have a commit SHA or unknown', () => {
      expect(ARC42_REFERENCE.commitSha).toBeDefined();
      // Either a 40-char hex string or 'unknown'
      expect(
        ARC42_REFERENCE.commitSha === 'unknown' ||
        /^[a-f0-9]{40}$/.test(ARC42_REFERENCE.commitSha)
      ).toBe(true);
    });

    it('should have the correct source repo URL', () => {
      expect(ARC42_REFERENCE.sourceRepo).toBe('https://github.com/arc42/arc42-template');
    });

    it('should indicate submodule availability', () => {
      expect(typeof ARC42_REFERENCE.submoduleAvailable).toBe('boolean');
    });

    it('should have notes array', () => {
      expect(ARC42_REFERENCE.notes).toBeDefined();
      expect(Array.isArray(ARC42_REFERENCE.notes)).toBe(true);
      expect(ARC42_REFERENCE.notes.length).toBeGreaterThan(0);
    });

    it('should implement Arc42Reference interface', () => {
      // Type check - this will fail at compile time if interface doesn't match
      const ref: Arc42Reference = ARC42_REFERENCE;
      expect(ref.version).toBeDefined();
      expect(ref.date).toBeDefined();
      expect(ref.commitSha).toBeDefined();
      expect(ref.sourceRepo).toBeDefined();
      expect(ref.submoduleAvailable).toBeDefined();
      expect(ref.notes).toBeDefined();
    });
  });

  describe('getArc42ReferenceString', () => {
    it('should return a formatted string with version and date', () => {
      const result = getArc42ReferenceString();
      
      expect(result).toContain('arc42 Template');
      expect(result).toContain(ARC42_REFERENCE.version);
      expect(result).toContain(ARC42_REFERENCE.date);
    });

    it('should match expected format', () => {
      const result = getArc42ReferenceString();
      
      // Expected format: "arc42 Template v9.0-EN (July 2025)"
      expect(result).toMatch(/arc42 Template v\d+\.\d+(\.\d+)?-[A-Z]+ \([A-Za-z]+ \d{4}\)/);
    });
  });

  describe('getArc42ReferenceMarkdown', () => {
    it('should return valid markdown', () => {
      const result = getArc42ReferenceMarkdown();
      
      expect(result).toContain('---'); // Has markdown dividers
      expect(result).toContain('**arc42 Template Reference**');
      expect(result).toContain('Version:');
      expect(result).toContain('Date:');
      expect(result).toContain('Source:');
      expect(result).toContain('Commit:');
    });

    it('should include version info', () => {
      const result = getArc42ReferenceMarkdown();
      
      expect(result).toContain(ARC42_REFERENCE.version);
      expect(result).toContain(ARC42_REFERENCE.date);
    });

    it('should include source link', () => {
      const result = getArc42ReferenceMarkdown();
      
      expect(result).toContain(ARC42_REFERENCE.sourceRepo);
      expect(result).toContain('[arc42-template]');
    });

    it('should include shortened commit SHA', () => {
      const result = getArc42ReferenceMarkdown();
      
      const shortSha = ARC42_REFERENCE.commitSha.substring(0, 7);
      expect(result).toContain(shortSha);
    });
  });

  describe('getArc42ReferenceConfig', () => {
    it('should return an object with all required fields', () => {
      const result = getArc42ReferenceConfig();
      
      expect(result).toHaveProperty('arc42_template_version');
      expect(result).toHaveProperty('arc42_template_date');
      expect(result).toHaveProperty('arc42_template_source');
      expect(result).toHaveProperty('arc42_template_commit');
    });

    it('should have correct values', () => {
      const result = getArc42ReferenceConfig();
      
      expect(result.arc42_template_version).toBe(ARC42_REFERENCE.version);
      expect(result.arc42_template_date).toBe(ARC42_REFERENCE.date);
      expect(result.arc42_template_source).toBe(ARC42_REFERENCE.sourceRepo);
      expect(result.arc42_template_commit).toBe(ARC42_REFERENCE.commitSha);
    });

    it('should return string values suitable for YAML config', () => {
      const result = getArc42ReferenceConfig();
      
      Object.values(result).forEach(value => {
        expect(typeof value).toBe('string');
        expect(value.length).toBeGreaterThan(0);
      });
    });
  });

  describe('reloadArc42Reference', () => {
    it('should return a valid Arc42Reference object', () => {
      const ref = reloadArc42Reference();
      
      expect(ref.version).toBeDefined();
      expect(ref.date).toBeDefined();
      expect(ref.commitSha).toBeDefined();
      expect(ref.sourceRepo).toBe('https://github.com/arc42/arc42-template');
      expect(typeof ref.submoduleAvailable).toBe('boolean');
      expect(Array.isArray(ref.notes)).toBe(true);
    });

    it('should return consistent values with ARC42_REFERENCE', () => {
      const ref = reloadArc42Reference();
      
      // Values should be the same since we're reading from the same source
      expect(ref.version).toBe(ARC42_REFERENCE.version);
      expect(ref.date).toBe(ARC42_REFERENCE.date);
      expect(ref.sourceRepo).toBe(ARC42_REFERENCE.sourceRepo);
    });

    it('should return a complete Arc42Reference with all required properties', () => {
      const ref = reloadArc42Reference();
      
      // Check all properties exist and have valid types
      expect(typeof ref.version).toBe('string');
      expect(typeof ref.date).toBe('string');
      expect(typeof ref.commitSha).toBe('string');
      expect(typeof ref.sourceRepo).toBe('string');
      expect(typeof ref.submoduleAvailable).toBe('boolean');
      expect(Array.isArray(ref.notes)).toBe(true);
      
      // Check values are non-empty
      expect(ref.version.length).toBeGreaterThan(0);
      expect(ref.date.length).toBeGreaterThan(0);
      expect(ref.commitSha.length).toBeGreaterThan(0);
      expect(ref.sourceRepo.length).toBeGreaterThan(0);
      expect(ref.notes.length).toBeGreaterThan(0);
    });

    it('should include correct notes depending on submodule availability', () => {
      const ref = reloadArc42Reference();
      
      expect(ref.notes).toContain('Templates adapted from AsciiDoc to Markdown format');
      expect(ref.notes).toContain('Section guidance text customized for AI-assisted documentation');
      
      if (!ref.submoduleAvailable) {
        expect(ref.notes).toContain('Fallback values used - submodule not available');
      } else {
        expect(ref.notes).not.toContain('Fallback values used - submodule not available');
      }
    });

    it('should be callable multiple times with consistent results', () => {
      const ref1 = reloadArc42Reference();
      const ref2 = reloadArc42Reference();
      const ref3 = reloadArc42Reference();
      
      expect(ref1.version).toBe(ref2.version);
      expect(ref2.version).toBe(ref3.version);
      expect(ref1.date).toBe(ref2.date);
      expect(ref2.date).toBe(ref3.date);
      expect(ref1.sourceRepo).toBe(ref2.sourceRepo);
      expect(ref2.sourceRepo).toBe(ref3.sourceRepo);
    });
  });

  describe('getSubmoduleCommitSha', () => {
    it('should return a string', () => {
      const result = getSubmoduleCommitSha();
      expect(typeof result).toBe('string');
    });

    it('should return either a valid SHA or "unknown"', () => {
      const result = getSubmoduleCommitSha();
      
      // Either a 40-char hex string or 'unknown'
      const isValidSha = /^[a-f0-9]{40}$/.test(result);
      const isUnknown = result === 'unknown';
      
      expect(isValidSha || isUnknown).toBe(true);
    });

    it('should return consistent values on repeated calls', () => {
      const result1 = getSubmoduleCommitSha();
      const result2 = getSubmoduleCommitSha();
      const result3 = getSubmoduleCommitSha();
      
      expect(result1).toBe(result2);
      expect(result2).toBe(result3);
    });

    it('should return same value as ARC42_REFERENCE.commitSha when submodule is available', () => {
      if (ARC42_REFERENCE.submoduleAvailable) {
        const result = getSubmoduleCommitSha();
        expect(result).toBe(ARC42_REFERENCE.commitSha);
      }
    });

    it('should have non-zero length result', () => {
      const result = getSubmoduleCommitSha();
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('dynamic loading from submodule', () => {
    it('should load the version of the generated guidance when submodule is available', () => {
      // This test verifies the current submodule version
      // It may need updating when the submodule is updated
      if (ARC42_REFERENCE.submoduleAvailable) {
        expect(ARC42_REFERENCE.version).toBe(TEMPLATE_VERSIONS.EN.version);
        expect(ARC42_REFERENCE.date).toBe(TEMPLATE_VERSIONS.EN.date);
      }
    });

    it('should use fallback when submodule is not available', () => {
      if (!ARC42_REFERENCE.submoduleAvailable) {
        // Fallback values should still be valid
        expect(ARC42_REFERENCE.version).toMatch(/^\d+\.\d+(\.\d+)?-[A-Z]+$/);
        expect(ARC42_REFERENCE.notes).toContain('Fallback values used - submodule not available');
      }
    });
  });

  describe('parseVersionProperties', () => {
    it('should parse valid version.properties content', () => {
      const content = `revnumber=9.0-EN
revdate=July 2025`;
      
      const result = parseVersionProperties(content);
      
      expect(result.revnumber).toBe('9.0-EN');
      expect(result.revdate).toBe('July 2025');
    });

    it('should handle content with comments', () => {
      const content = `# This is a comment
revnumber=9.0-EN
# Another comment
revdate=July 2025`;
      
      const result = parseVersionProperties(content);
      
      expect(result.revnumber).toBe('9.0-EN');
      expect(result.revdate).toBe('July 2025');
    });

    it('should handle empty lines', () => {
      const content = `
revnumber=9.0-EN

revdate=July 2025
`;
      
      const result = parseVersionProperties(content);
      
      expect(result.revnumber).toBe('9.0-EN');
      expect(result.revdate).toBe('July 2025');
    });

    it('should handle lines with only whitespace', () => {
      const content = `   
revnumber=9.0-EN
   
revdate=July 2025`;
      
      const result = parseVersionProperties(content);
      
      expect(result.revnumber).toBe('9.0-EN');
      expect(result.revdate).toBe('July 2025');
    });

    it('should return empty strings for missing properties', () => {
      const content = `someother=value`;
      
      const result = parseVersionProperties(content);
      
      expect(result.revnumber).toBe('');
      expect(result.revdate).toBe('');
    });

    it('should handle empty content', () => {
      const result = parseVersionProperties('');
      
      expect(result.revnumber).toBe('');
      expect(result.revdate).toBe('');
    });

    it('should handle content with only comments', () => {
      const content = `# comment 1
# comment 2`;
      
      const result = parseVersionProperties(content);
      
      expect(result.revnumber).toBe('');
      expect(result.revdate).toBe('');
    });

    it('should handle values containing equals signs', () => {
      const content = `revnumber=9.0-EN
revdate=July 2025
formula=a=b+c`;
      
      const result = parseVersionProperties(content);
      
      expect(result.revnumber).toBe('9.0-EN');
      expect(result.revdate).toBe('July 2025');
    });

    it('should trim whitespace from keys and values', () => {
      const content = `  revnumber  =  9.0-EN  
  revdate  =  July 2025  `;
      
      const result = parseVersionProperties(content);
      
      expect(result.revnumber).toBe('9.0-EN');
      expect(result.revdate).toBe('July 2025');
    });

    it('should handle lines without value part', () => {
      const content = `revnumber=9.0-EN
invalidline
revdate=July 2025`;
      
      const result = parseVersionProperties(content);
      
      expect(result.revnumber).toBe('9.0-EN');
      expect(result.revdate).toBe('July 2025');
    });

    it('should handle lines with empty value', () => {
      const content = `revnumber=
revdate=July 2025`;
      
      const result = parseVersionProperties(content);
      
      expect(result.revnumber).toBe('');
      expect(result.revdate).toBe('July 2025');
    });

    it('should handle Windows-style line endings', () => {
      const content = `revnumber=9.0-EN\r\nrevdate=July 2025\r\n`;
      
      const result = parseVersionProperties(content);
      
      expect(result.revnumber).toBe('9.0-EN');
      expect(result.revdate).toBe('July 2025');
    });
  });
});
