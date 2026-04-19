import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unusedImports from 'eslint-plugin-unused-imports';
import boundaries from 'eslint-plugin-boundaries';

module.exports = {
	parser: '@typescript-eslint/parser',
	plugins: { boundaries, unusedImports, simpleImportSort },
	parserOptions: {
		ecmaVersion: 2020,
		sourceType: 'module',
		warnOnUnsupportedTypeScriptVersion: false,
	},
	settings: {
		react: {
			version: 'detect',
		},
		'import/resolver': {
			typescript: { alwaysTryTypes: true },
		},
		'boundaries/elements': [
			{ type: 'shared', pattern: 'src/shared/**' },
			{ type: 'entities', pattern: 'src/entities/**' },
			{ type: 'features', pattern: 'src/features/**' },
			{ type: 'widgets', pattern: 'src/widgets/**' },
			{ type: 'pages', pattern: 'src/pages/**' },
			{ type: 'app', pattern: 'src/app/**' },
		],
	},
	extends: [
		'plugin:@typescript-eslint/recommended',
		'plugin:prettier/recommended',
		'prettier',
		'plugin:react/recommended',
		'plugin:react-hooks/recommended',
		'plugin:import/errors',
		'plugin:import/warnings',
		'plugin:import/typescript',
		'plugin:jsx-a11y/recommended',
		'plugin:eslint-comments/recommended',
	],
	rules: {
		semi: [2, 'always'],
		quotes: [2, 'single', { avoidEscape: true }],
		'no-unused-vars': 'off',
		'@typescript-eslint/no-unused-vars': ['error'],
		'@typescript-eslint/no-var-requires': 'off',
		'react/prop-types': 'off',
		'react/jsx-uses-react': 'off',
		'react/react-in-jsx-scope': 'off',
		'@typescript-eslint/explicit-module-boundary-types': 'off',
		'boundaries/element-types': [
			'error',
			{
				default: 'disallow',
				rules: [
					{
						from: 'app',
						allow: ['pages', 'widgets', 'features', 'entities', 'shared'],
					},
					{
						from: 'pages',
						allow: ['widgets', 'features', 'entities', 'shared'],
					},
					{ from: 'widgets', allow: ['features', 'entities', 'shared'] },
					{ from: 'features', allow: ['entities', 'shared'] },
					{ from: 'entities', allow: ['shared'] },
					{ from: 'shared', allow: ['shared'] },
				],
			},
		],
		'simpleImportSort/imports': 'error',
		'simpleImportSort/exports': 'error',
		'unusedImports/no-unused-imports': 'error',
		'react-hooks/set-state-in-effect': 'off',
	},
};
