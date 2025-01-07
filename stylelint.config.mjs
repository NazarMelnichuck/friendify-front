/** @type {import('stylelint').Config} */
export default {
	extends: [
		"stylelint-config-standard",
		"stylelint-config-standard-scss",
		"stylelint-config-tailwindcss",
		"stylelint-prettier/recommended",
	],
	plugins: [
		// "stylelint-order"
		"stylelint-scss"
	],
	files: ["**/*.module.scss"],
	rules: {
		"selector-class-pattern": "^[a-zA-Z]+$",
		"media-feature-range-notation": false,

		"color-hex-length": "short",

		"scss/at-rule-no-unknown": [
			true,
			{
				ignoreAtRules: ["screen", "tailwind", "apply", "layer", "variants", "responsive"],
			},
		],

		// "declaration-empty-line-before": "never",
		// "block-closing-brace-newline-before": "always",
		// "declaration-block-semicolon-newline-after": "always",
		// "declaration-block-semicolon-space-after": "always-single-line",
		// "declaration-block-trailing-semicolon": "always",
	},
}
