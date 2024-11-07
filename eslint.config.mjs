import globals from "globals"
import js from "@eslint/js"
import tseslint from "typescript-eslint"
import pluginReact from "eslint-plugin-react"
import airbnb from "eslint-config-airbnb"
import airbnbHooks from "eslint-config-airbnb/hooks"
import airbnbTypescript from "eslint-config-airbnb-typescript"
import prettier from "eslint-plugin-prettier"
import eslintConfigPrettier from "eslint-config-prettier"

const overwrittenAirbnbRules = {
	"import/order": [0],
	"react/react-in-jsx-scope": [0],
	"@/quotes": [2, "double"],
	indent: [1, "tab", { SwitchCase: 1 }],
	"no-tabs": [0],
	"react/jsx-indent-props": [2, "tab"],
	"react/jsx-indent": [2, "tab"],
	"import/extensions": [0],
	"react/prop-types": [0],
	"react/require-default-props": [0],
	"react/jsx-props-no-spreading": [0],
	"react/jsx-props-no-multi-spaces": "error",
	"react/jsx-first-prop-new-line": ["error", "multiline"],
	"react/jsx-max-props-per-line": [
		2,
		{
			maximum: 1,
		},
	],
	"react/jsx-closing-bracket-location": [2, "tag-aligned"],
	"arrow-body-style": [0],
	"import/prefer-default-export": [0],
	"jsx-a11y/click-events-have-key-events": [0],
	"no-underscore-dangle": [0],
	"no-param-reassign": [0],
	"eslint/no-restricted-imports": [
		0,
		{
			allowTypeImports: true,
		},
	],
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
	"react/jsx-tag-spacing": [
		1,
		{
			beforeSelfClosing: "always",
		},
	],
	"react-hooks/exhaustive-deps": [0],
	"no-new": [0],
	"react/jsx-one-expression-per-line": [0],
	"func-names": [0],
	"no-restricted-globals": [0],
	"no-console": [0],
	eqeqeq: [0],
	"consistent-return": [0],
	"operator-linebreak": [0],
	radix: [0],
	"@typescript-eslint/comma-dangle": [0],
	"react/no-array-index-key": [0],
	"no-unsafe-optional-chaining": [0],
	"no-fallthrough": [0],
	"react/no-danger": [0],
	"no-plusplus": [0],
	"@typescript-eslint/no-redeclare": [0],
	"jsx-a11y/label-has-associated-control": [0],
	"react/no-children-prop": [0],
	"react-hooks/rules-of-hooks": [0],
	"jsx-a11y/img-redundant-alt": [0],
	"no-mixed-operators": [0],
	"react/jsx-no-useless-fragment": [0],
	"eslint-disable-next-line no-return-assign": [0],
	"@typescript-eslint/no-throw-literal": [0],
	"linebreak-style": [0],
	"no-useless-catch": [0],
	"no-return-assign": [0],
	"jsx-a11y/no-redundant-roles": [0],
	"react/ jsx-boolean-value": [0],
	"quote-props": [0],
	"@typescript-eslint/no-use-before-define": [0],
	"no-empty-pattern": [0],
	"object-curly-spacing": ["warn", "always"],
	"@typescript-eslint/ban-ts-comment": [0],
}

const temporarilyDisabled = {
	"@typescript-eslint/no-unused-vars": [0],
	"max-len": [0],
	"react/button-has-type": [0],
	"@typescript-eslint/naming-convention": [0],
	"import/no-cycle": [0],
	"import/no-extraneous-dependencies": [0],
	"@typescript-eslint/no-shadow": [0],
	"import/no-named-as-default": [0],
	"jsx-a11y/alt-text": [0],
	"jsx-a11y/no-static-element-interactions": [0],
	"jsx-a11y/control-has-associated-label": [0],
	"react/destructuring-assignment": [0],
	eqeqeq: [0],
	"no-mixed-spaces-and-tabs": [0],
	"@typescript-eslint/indent:": [0],
	"react/jsx-indent": [0],
}

export default [
	js.configs.recommended,
	...tseslint.configs.recommended,
	pluginReact.configs.flat.recommended,
	{
		files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"],
	},
	{
		languageOptions: {
			globals: globals.browser,
		},
	},
	{
		plugins: {
			prettier: prettier,
		},
	},
	{
		rules: {
			...airbnbHooks.rules.browser,
			...airbnbTypescript.rules.browser,
			...airbnb.rules.browser,
			...overwrittenAirbnbRules,
			...temporarilyDisabled,
			"prettier/prettier": "warn",
		},
	},
	eslintConfigPrettier,
]
