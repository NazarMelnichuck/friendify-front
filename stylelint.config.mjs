/** @type {import('stylelint').Config} */
export default {
	extends: [
		"stylelint-config-standard",
		"stylelint-prettier/recommended",
		"stylelint-config-tailwindcss",
		"stylelint-config-standard-scss",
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

		// "declaration-empty-line-before": "never",
		// "block-closing-brace-newline-before": "always",
		// "declaration-block-semicolon-newline-after": "always",
		// "declaration-block-semicolon-space-after": "always-single-line",
		// "declaration-block-trailing-semicolon": "always",
	},
}
