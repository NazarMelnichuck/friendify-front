import globals from "globals"
import js from "@eslint/js"
import tseslint from "typescript-eslint"
import pluginReact from "eslint-plugin-react"
import airbnb from "eslint-config-airbnb"
import airbnbHooks from "eslint-config-airbnb/hooks"
import airbnbTypescript from "eslint-config-airbnb-typescript"
import prettier from "eslint-plugin-prettier"
import eslintConfigPrettier from "eslint-config-prettier"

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
	"react/jsx-first-prop-new-line": [ "error", "multiline" ],
	"react/jsx-indent": [ 2, "tab" ],
	"react/jsx-indent-props": [ 2, "tab" ],
	"react/jsx-max-props-per-line": [
		2,
		{
			maximum: 1,
		},
	],
	"react/jsx-no-useless-fragment": [ 0 ],
	"react/jsx-props-no-spreading": [ 0 ],
	"react/jsx-tag-spacing": [
		1,
		{
			beforeSelfClosing: "always",
		},
	],
	"react/no-array-index-key": [ 0 ],
	"react/no-children-prop": [ 0 ],
	"react/no-danger": [ 0 ],
	"react/prop-types": [ 0 ],
	"react/react-in-jsx-scope": [ 0 ],
	"react/require-default-props": [ 0 ],
	"react/jsx-wrap-multilines": [
		1,
		{
			declaration: "parens",
			assignment: "parens",
			return: "parens",
			arrow: "parens",
			condition: "ignore",
			logical: "ignore",
			prop: "ignore",
		},
	],
	"react-hooks/exhaustive-deps": [ 0 ],
	"react-hooks/rules-of-hooks": [ 0 ],
	"react/jsx-closing-bracket-location": [
		"error",
		{
			nonEmpty: "line-aligned",
			selfClosing: "line-aligned"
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
};

const formattingRules = {
	"indent": [ 1, "tab", { SwitchCase: 1 } ],
	"react/jsx-first-prop-new-line": [ "error", "multiline" ],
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
	// {
	// 	plugins: {
	// 		prettier: prettier,
	// 	},
	// },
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
