/**
 * Schema parts shared by the tools
 */

import { z } from 'zod';
import { FORMAT_INPUT_VALUES } from '../templates/formats/index.js';
import { SUPPORTED_LANGUAGE_CODES } from '../templates/locales/index.js';
import { ARC42_SECTIONS, isArc42Section, type Arc42Section, type ToolResponse } from '../types.js';

export const sectionSchema = z.enum(ARC42_SECTIONS);

export const targetFolderSchema = z.string().optional().describe(
  'Absolute path of the project, or of its arc42 documentation folder. Default: the project the server was started for.'
);

export const languageSchema = z.enum(SUPPORTED_LANGUAGE_CODES);

export const formatSchema = z.enum(FORMAT_INPUT_VALUES);

export const stateSchema = z.enum(['missing', 'empty', 'template', 'in-progress', 'written']);

/** The envelope every tool returns, around the data of the tool. */
export function responseSchema(data: z.ZodRawShape) {
  return z.object({
    success: z.boolean(),
    message: z.string(),
    data: z.object(data).optional(),
    nextSteps: z.array(z.string()).optional()
  });
}

/** Handlers are also called directly, so they check the section themselves. */
export function requireSection(value: unknown): Arc42Section | ToolResponse {
  if (isArc42Section(value)) return value;
  return {
    success: false,
    message: value === undefined
      ? 'The section parameter is required.'
      : `Unknown section "${String(value)}". Valid sections: ${ARC42_SECTIONS.join(', ')}`
  };
}
