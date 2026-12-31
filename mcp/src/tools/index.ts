import type { Tool } from './define.ts';
import { designTools } from './design.ts';
import { discoveryTools } from './discovery.ts';
import { implementationTools } from './implementation.ts';
import { packageTools } from './package.ts';
import { qualityTools } from './quality.ts';

/** Add a tool by adding it to one of these lists. */
export const tools: Tool[] = [...discoveryTools, ...implementationTools, ...designTools, ...qualityTools, ...packageTools];
