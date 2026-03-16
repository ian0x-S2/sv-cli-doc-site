/**
 * Domain types for documentation.
 */

export interface DocMetadata {
	title?: string;
	description?: string;
	date?: string;
	[key: string]: any;
}

export interface DocPage {
	slug: string;
	component: any;
	metadata: DocMetadata;
}
