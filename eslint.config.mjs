import globals from "globals"
import js from "@eslint/js"
import tseslint from "typescript-eslint"
import pluginReact from "eslint-plugin-react"
import airbnb from "eslint-config-airbnb"
import airbnbHooks from "eslint-config-airbnb/hooks"
import airbnbTypescript from "eslint-config-airbnb-typescript"
import prettier from "eslint-plugin-prettier"
import eslintConfigPrettier from "eslint-config-prettier"

import stylisticJs from "@stylistic/eslint-plugin-js"
import stylisticTs from "@stylistic/eslint-plugin-ts"
import stylisticJsx from "@stylistic/eslint-plugin-jsx"

const importRules = {
	"import/extensions": [ 0 ],
	"import/order": [ 0 ],
	"import/prefer-default-export": [ 0 ],
	"import/no-cycle": [ 0 ],
	"import/no-extraneous-dependencies": [ 0 ],
	"import/no-named-as-default": [ 0 ],
	"eslint/no-restricted-imports": [
		0,
		{
			allowTypeImports: true,
		},
	],
};

const reactRules = {
	"@stylistic/jsx/jsx-indent": [
		"error",
		"tab",
		{
			checkAttributes: true,
			indentLogicalExpressions: true
		}
	],

	"@stylistic/jsx/jsx-indent-props": [
		"error",
		{
			indentMode: "tab",
			ignoreTernaryOperator: true
		}
	],

	"@stylistic/jsx/jsx-max-props-per-line": [
		"error",
		{
			"when": "always",
			maximum: 1
		}
	],

	"react/jsx-no-useless-fragment": [ 0 ],
	"react/jsx-props-no-spreading": [ 0 ],
	"react/no-array-index-key": [ 0 ],
	"react/no-children-prop": [ 0 ],
	"react/no-danger": [ 0 ],
	"react/prop-types": [ 0 ],
	"react/react-in-jsx-scope": [ 0 ],
	"react/require-default-props": [ 0 ],
	// "react/jsx-wrap-multilines": [
	// 	1,
	// 	{
	// 		declaration: "parens",
	// 		assignment: "parens",
	// 		return: "parens",
	// 		arrow: "parens",
	// 		condition: "ignore",
	// 		logical: "ignore",
	// 		prop: "ignore",
	// 	},
	// ],
	"react-hooks/rules-of-hooks": [ 0 ],
	"@stylistic/jsx/jsx-closing-bracket-location": [
		"error",
		{
			nonEmpty: "line-aligned",
			selfClosing: "line-aligned"
		}
	],
	"@stylistic/jsx/jsx-closing-tag-location": [ "error", "tag-aligned" ],
	"@stylistic/jsx/jsx-curly-spacing": [
		2,
		{
			"when": "always",
			"children": true,
			"spacing": {
				"objectLiterals": "never",
			}
		}
	],
	"@stylistic/jsx/jsx-equals-spacing": [ "error", "never" ],

	"@stylistic/jsx/jsx-tag-spacing": [
		"error",
		{
			"closingSlash": "never",
			"beforeSelfClosing": "always",
			"afterOpening": "never",
			"beforeClosing": "never"
		}
	],

	"@stylistic/jsx/jsx-wrap-multilines": [
		"error",
		{
			declaration: "parens-new-line",
			assignment: "parens-new-line",
			return: "parens-new-line",
			arrow: "parens-new-line",
			condition: "parens-new-line",
			logical: "parens-new-line"
		}
	],
};

const typescriptRules = {
	"@/quotes": [ 2, "double" ],
	"@typescript-eslint/comma-dangle": [ 0 ],
	"@typescript-eslint/no-redeclare": [ 0 ],
	"@typescript-eslint/no-shadow": [ 0 ],
	"@typescript-eslint/no-throw-literal": [ 0 ],
	"@typescript-eslint/no-use-before-define": [ 0 ],
	"@typescript-eslint/ban-ts-comment": [ 0 ],
};

const otherRules = {
	"arrow-body-style": [ 0 ],
	"no-console": [ 0 ],
	"no-mixed-operators": [ 0 ],
	"no-param-reassign": [ 0 ],
	"no-plusplus": [ 0 ],
	"no-restricted-globals": [ 0 ],
	"no-return-assign": [ 0 ],
	"no-underscore-dangle": [ 0 ],
	"func-names": [ 0 ],
	"eqeqeq": [ 0 ],
	"consistent-return": [ 0 ],
	"operator-linebreak": [ 0 ],
	"radix": [ 0 ],
	"linebreak-style": [ 0 ],
	"react/jsx-one-expression-per-line": [ 0 ],
	"react/jsx-boolean-value": [ 0 ],
	"react/no-unescaped-entities": [ 0 ],
	"no-case-declarations": [ 0 ],
};

const formattingRules = {
	"indent": "off",
	"@stylistic/js/indent": [ "error", "tab", {
		"SwitchCase": 1
	} ],
	"@stylistic/jsx/jsx-first-prop-new-line": [ "error", "multiline" ],
	"object-curly-spacing": [ "warn", "always" ],
	"no-mixed-spaces-and-tabs": [ "error", "smart-tabs" ],
	"no-multi-spaces": [ 0 ],
	"array-bracket-spacing": [
		"error",
		"always"
	],
	"arrow-spacing": [
		"error"
	],
};


export default [
	js.configs.recommended,
	...tseslint.configs.recommended,
	pluginReact.configs.flat.recommended,
	{
		files: [ "**/*.{js,mjs,cjs,ts,jsx,tsx}" ],
	},
	{
		languageOptions: {
			globals: globals.browser,
		},
	},
	{
		plugins: {
			"@stylistic/js": stylisticJs,
			"@stylistic/ts": stylisticTs,
			"@stylistic/jsx": stylisticJsx,
			// prettier: prettier,
		},
	},
	{
		rules: {
			...airbnbHooks.rules.browser,
			...airbnbTypescript.rules.browser,
			...airbnb.rules.browser,
			...importRules,
			...reactRules,
			...typescriptRules,
			...otherRules,
			...formattingRules,
			// "prettier/prettier": "warn",
		},
	},
	// eslintConfigPrettier,
]
