/**
 * Core types for arc42 MCP server
 */

// Re-export output format types for convenience
export type {
  OutputFormatStrategy,
  OutputFormatCode
} from './templates/formats/output-format-strategy.js';

export {
  SUPPORTED_OUTPUT_FORMAT_CODES,
  OUTPUT_FORMAT_ALIASES,
  DEFAULT_OUTPUT_FORMAT,
  isOutputFormatCode,
  normalizeOutputFormatCode
} from './templates/formats/output-format-strategy.js';

export interface ToolContext {
  projectPath: string;
  /** Where the documentation is or gets created, unless the tools find it in another usual folder */
  workspaceRoot: string;
}

export interface ToolResponse {
  success: boolean;
  message: string;
  data?: any;
  nextSteps?: string[];
}

// MCP-compliant response format (matches CallToolResult from SDK)
export interface MCPToolResponse {
  content: Array<{
    type: "text";
    text: string;
  }>;
  structuredContent?: Record<string, unknown>;
  isError?: boolean;
  [key: string]: unknown;  // Allow additional properties for SDK compatibility
}

// Arc42 section definitions
export type Arc42Section = 
  | '01_introduction_and_goals'
  | '02_architecture_constraints'
  | '03_context_and_scope'
  | '04_solution_strategy'
  | '05_building_block_view'
  | '06_runtime_view'
  | '07_deployment_view'
  | '08_concepts'
  | '09_architecture_decisions'
  | '10_quality_requirements'
  | '11_technical_risks'
  | '12_glossary';

export const ARC42_SECTIONS: readonly Arc42Section[] = [
  '01_introduction_and_goals',
  '02_architecture_constraints',
  '03_context_and_scope',
  '04_solution_strategy',
  '05_building_block_view',
  '06_runtime_view',
  '07_deployment_view',
  '08_concepts',
  '09_architecture_decisions',
  '10_quality_requirements',
  '11_technical_risks',
  '12_glossary'
] as const;

export function isArc42Section(value: unknown): value is Arc42Section {
  return (ARC42_SECTIONS as readonly unknown[]).includes(value);
}

// Helper function to convert ToolResponse to MCP format.
// The text repeats the structured content for clients that only read text;
// it is not indented, because indentation costs an agent tokens.
export function toMCPResponse(response: ToolResponse, isError: boolean = false): MCPToolResponse {
  return {
    content: [{
      type: "text",
      text: JSON.stringify(response)
    }],
    structuredContent: { ...response },
    isError
  };
}

// Helper function to extract error message from unknown error type
// This handles both Error instances and non-Error thrown values
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}

// Helper function to count words consistently across tools
// (a naive split on whitespace counts empty/padded strings incorrectly)
export function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}
