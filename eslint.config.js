import prettier from 'eslint-config-prettier';
import path from 'node:path';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

/** @typedef {import('eslint').Linter.RulesRecord} RulesRecord */

/** Limits from CLAUDE.md. @type {RulesRecord} */
const cleanCodeRules = {
	'max-lines-per-function': ['error', { max: 20, skipBlankLines: true, skipComments: true }],
	'max-params': ['error', 3],
	'max-lines': ['warn', { max: 200, skipBlankLines: true, skipComments: true }],
	'@typescript-eslint/switch-exhaustiveness-check': [
		'error',
		{ considerDefaultExhaustiveForUnions: false, requireDefaultForNonUnion: true }
	]
};

/**
 * Import rules (light Clean Architecture, the Dependency Rule):
 * - domain code is plain TypeScript: no framework, no server code, no UI;
 * - the shared design system knows nothing about features.
 */
/** @type {RulesRecord} */
const domainImportRules = {
	'no-restricted-imports': [
		'error',
		{
			patterns: [
				{
					group: ['svelte', 'svelte/*', '@sveltejs/*', '$app/*', '$env/*'],
					message: 'Domain code stays framework-free.'
				},
				{
					group: ['**/server/**', '**/*.server', '**/*.server.js'],
					message: 'Domain code must not import server code.'
				},
				{ group: ['**/*.svelte'], message: 'Domain code must not import components.' }
			]
		}
	]
};

/** @type {RulesRecord} */
const designSystemImportRules = {
	'no-restricted-imports': [
		'error',
		{
			patterns: [
				{
					group: ['#lib/features/*', '#lib/site/*', '**/features/**'],
					message: 'The design system must not depend on features.'
				}
			]
		}
	]
};

export default defineConfig(
	includeIgnoreFile(gitignorePath),
	{ ignores: ['coverage/', 'playwright-report/'] },
	js.configs.recommended,
	ts.configs.recommendedTypeChecked,
	svelte.configs.recommended,
	prettier,
	svelte.configs.prettier,
	{
		languageOptions: {
			parserOptions: { projectService: true },
			globals: { ...globals.browser, ...globals.node }
		},
		rules: {
			// typescript-eslint strongly recommend that you do not use the no-undef lint rule on TypeScript projects.
			// see: https://typescript-eslint.io/troubleshooting/faqs/eslint/#i-get-errors-from-the-no-undef-rule-about-global-variables-not-being-defined-even-though-there-are-no-typescript-errors
			'no-undef': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: ['.svelte'],
				parser: ts.parser
			}
		}
	},
	{
		files: ['**/*.{js,ts,svelte}'],
		rules: cleanCodeRules
	},
	{
		// The file limits apply to tests, the function limit does not: `describe` and `test`
		// callbacks group many small cases.
		files: ['**/*.{test,spec}.ts', 'e2e/**/*.ts'],
		rules: { 'max-lines-per-function': 'off' }
	},
	{
		files: ['src/lib/features/*/domain/**/*.ts'],
		rules: domainImportRules
	},
	{
		files: ['src/lib/design-system/**/*.{ts,svelte}'],
		rules: designSystemImportRules
	}
);
