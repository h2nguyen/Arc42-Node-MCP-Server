import type { ToolAnnotations } from '@modelcontextprotocol/server';
import type { z } from 'zod';
import { getErrorMessage, toMCPResponse, type MCPToolResponse, type ToolContext, type ToolResponse } from '../types.js';
import {
  addDecisionDescription,
  addDecisionHandler,
  addDecisionInputSchema,
  addDecisionOutputSchema
} from './add-decision.js';
import {
  arc42CheckDescription,
  arc42CheckHandler,
  arc42CheckInputSchema,
  arc42CheckOutputSchema
} from './arc42-check.js';
import {
  arc42InitDescription,
  arc42InitHandler,
  arc42InitInputSchema,
  arc42InitOutputSchema
} from './arc42-init.js';
import {
  arc42StatusDescription,
  arc42StatusHandler,
  arc42StatusInputSchema,
  arc42StatusOutputSchema
} from './arc42-status.js';
import {
  arc42WorkflowGuideDescription,
  arc42WorkflowGuideHandler,
  arc42WorkflowGuideInputSchema,
  arc42WorkflowGuideOutputSchema
} from './arc42-workflow-guide.js';
import {
  editSectionDescription,
  editSectionHandler,
  editSectionInputSchema,
  editSectionOutputSchema
} from './edit-section.js';
import {
  generateTemplateDescription,
  generateTemplateHandler,
  generateTemplateInputSchema,
  generateTemplateOutputSchema
} from './generate-template.js';
import {
  getSectionDescription,
  getSectionHandler,
  getSectionInputSchema,
  getSectionOutputSchema
} from './get-section.js';
import {
  updateSectionDescription,
  updateSectionHandler,
  updateSectionInputSchema,
  updateSectionOutputSchema
} from './update-section.js';

// Re-export tool handlers and schemas (Single Source of Truth pattern)
export * from './add-decision.js';
export * from './arc42-check.js';
export * from './arc42-init.js';
export * from './arc42-status.js';
export * from './arc42-workflow-guide.js';
export * from './edit-section.js';
export * from './generate-template.js';
export * from './get-section.js';
export * from './update-section.js';

/**
 * A complete tool definition
 */
export interface ToolDefinition {
  name: string;
  /** Name for people, shown by clients */
  title: string;
  description: string;
  inputSchema: z.ZodRawShape;
  outputSchema: z.ZodObject;
  /** Hints that let clients decide about confirmation and parallel calls */
  annotations: ToolAnnotations;
  handler: (args: Record<string, unknown>, context: ToolContext) => Promise<ToolResponse>;
}

const READS: ToolAnnotations = { readOnlyHint: true, openWorldHint: false };
const ADDS: ToolAnnotations = {
  readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false
};
const OVERWRITES: ToolAnnotations = {
  readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: false
};

/**
 * Single Source of Truth for all tools exposed by the server.
 *
 * Both the MCP registration (server.ts) and handleToolCall dispatch from
 * this registry, so adding a tool requires exactly one new entry here.
 */
export const TOOL_REGISTRY: readonly ToolDefinition[] = [
  {
    name: 'arc42-workflow-guide',
    title: 'Read the arc42 workflow guide',
    description: arc42WorkflowGuideDescription,
    inputSchema: arc42WorkflowGuideInputSchema,
    outputSchema: arc42WorkflowGuideOutputSchema,
    annotations: READS,
    handler: arc42WorkflowGuideHandler
  },
  {
    name: 'arc42-init',
    title: 'Create the arc42 workspace',
    description: arc42InitDescription,
    inputSchema: arc42InitInputSchema,
    outputSchema: arc42InitOutputSchema,
    annotations: OVERWRITES,
    handler: arc42InitHandler
  },
  {
    name: 'arc42-status',
    title: 'Show the documentation status',
    description: arc42StatusDescription,
    inputSchema: arc42StatusInputSchema,
    outputSchema: arc42StatusOutputSchema,
    annotations: READS,
    handler: arc42StatusHandler
  },
  {
    name: 'generate-template',
    title: 'Get section template and guidance',
    description: generateTemplateDescription,
    inputSchema: generateTemplateInputSchema,
    outputSchema: generateTemplateOutputSchema,
    annotations: READS,
    handler: generateTemplateHandler
  },
  {
    name: 'get-section',
    title: 'Read a section',
    description: getSectionDescription,
    inputSchema: getSectionInputSchema,
    outputSchema: getSectionOutputSchema,
    annotations: READS,
    handler: getSectionHandler
  },
  {
    name: 'update-section',
    title: 'Write a section',
    description: updateSectionDescription,
    inputSchema: updateSectionInputSchema,
    outputSchema: updateSectionOutputSchema,
    annotations: OVERWRITES,
    handler: updateSectionHandler
  },
  {
    name: 'edit-section',
    title: 'Edit parts of a section',
    description: editSectionDescription,
    inputSchema: editSectionInputSchema,
    outputSchema: editSectionOutputSchema,
    annotations: OVERWRITES,
    handler: editSectionHandler
  },
  {
    name: 'add-decision',
    title: 'Add an architecture decision',
    description: addDecisionDescription,
    inputSchema: addDecisionInputSchema,
    outputSchema: addDecisionOutputSchema,
    annotations: ADDS,
    handler: addDecisionHandler
  },
  {
    name: 'arc42-check',
    title: 'Check the documentation',
    description: arc42CheckDescription,
    inputSchema: arc42CheckInputSchema,
    outputSchema: arc42CheckOutputSchema,
    annotations: READS,
    handler: arc42CheckHandler
  }
];

/**
 * Handle tool invocation
 */
export async function handleToolCall(
  name: string,
  args: Record<string, unknown>,
  context: ToolContext
): Promise<MCPToolResponse> {
  let response: ToolResponse;
  try {
    const tool = TOOL_REGISTRY.find(t => t.name === name);
    if (!tool) {
      throw new Error(`Unknown tool: ${name}`);
    }
    response = await tool.handler(args, context);
  } catch (error: unknown) {
    response = { success: false, message: `Tool execution failed: ${getErrorMessage(error)}` };
  }
  return toMCPResponse(response, !response.success);
}
