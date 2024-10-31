/** @type {import('stylelint').Config} */
export default {
	extends: ["stylelint-config-standard", "stylelint-prettier/recommended", "stylelint-config-tailwindcss"],
	plugins: [
		// "stylelint-order"
	],
	rules: {
		"selector-class-pattern": "^[a-zA-Z]+$"
		// "declaration-empty-line-before": "never",
		// "block-closing-brace-newline-before": "always",
		// "declaration-block-semicolon-newline-after": "always",
		// "declaration-block-semicolon-space-after": "always-single-line",
		// "declaration-block-trailing-semicolon": "always",
	},
}
