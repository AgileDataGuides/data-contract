/**
 * Language registry — maps language IDs to Language implementations.
 *
 * Usage:
 *   import { getLanguage, listLanguages } from '#lib/languages/index.ts';
 *   const bitol = getLanguage('bitol');
 *   const yaml = bitol?.export(graphData, rootNodeId);
 */

import type { Language } from './types.js';
import { bitol } from './bitol.js';
import { osi } from './osi.js';
import { dbtMetricflow } from './dbt-metricflow.js';
import { malloy } from './malloy.js';
import { openmetadata } from './openmetadata.js';
import { turtle, rdfXml } from './concept-model-rdf.js';

export type { Language, GraphData, ValidationResult } from './types.js';
export { detectRdfLanguage } from './concept-model-rdf.js';

const registry: Record<string, Language> = {
	bitol,
	osi,
	'dbt-metricflow': dbtMetricflow,
	malloy,
	openmetadata,
	// Concept Models as OWL 2 and SKOS, in two RDF syntaxes (concept-model-rdf.ts)
	turtle,
	'rdf-xml': rdfXml
};

/** Look up a language by ID. Returns undefined if not registered. */
export function getLanguage(id: string): Language | undefined {
	return registry[id];
}

/** List all registered languages. */
export function listLanguages(): Language[] {
	return Object.values(registry);
}

/** Re-export individual languages for direct import if preferred. */
export { bitol, osi, dbtMetricflow, malloy, openmetadata, turtle, rdfXml };
