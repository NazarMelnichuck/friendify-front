import type { Config } from "tailwindcss"

const config: Config = {
	darkMode: [ "class" ],
	content: [
		"./src/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/**/*.{css,scss}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{css,scss}"
	],
	theme: {
		screens: {
			xs: "375px",
			"-xs": { max: "374px" },
			sm: "480px",
			"-sm": { max: "479px" },
			md: "768px",
			"-md": { max: "767px" },
			lg: "991px",
			"-lg": { max: "991px" },
			hd: "1024px",
			"-hd": { max: "1023px" },
			xl: "1280px",
			"-xl": { max: "1279px" },
			"2xl": "1440px",
			"-2xl": { max: "1440px" },
		},
		fontSize: {
			"4xs": "9px",
			"3xs": "12px",
			"2xs": "13px",
			xs: "14px",
			sm: "16px",
			base: "18px",
			lg: "28px",
			xl: "38px",
			"2xl": "46px",
			"3xl": "50px",
			"4xl": "150px",
			"5xl": "195px",
			"6xl": "210px",
		},
		extend: {
			colors: {
				error: "red",

				dark: "rgba(var(--dark))",
				white: "rgba(var(--white))",

				"blue-50": "rgba(var(--blue-50))",
				"blue-100": "rgba(var(--blue-100))",
				"blue-200": "rgba(var(--blue-200))",
				"blue-300": "rgba(var(--blue-300))",
				"blue-400": "rgba(var(--blue-400))",
				"blue-500": "rgba(var(--blue-500))",
				"blue-600": "rgba(var(--blue-600))",
				"blue-700": "rgba(var(--blue-700))",
				"blue-800": "rgba(var(--blue-800))",
				"blue-900": "rgba(var(--blue-900))",
				"blue-950": "rgba(var(--blue-950))",

				gray: {
					50: "rgba(var(--gray-50))",
					100: "rgba(var(--gray-100))",
					200: "rgba(var(--gray-200))",
					300: "rgba(var(--gray-300))",
					400: "rgba(var(--gray-400))",
					500: "rgba(var(--gray-500))",
					600: "rgba(var(--gray-600))",
					700: "rgba(var(--gray-700))",
					800: "rgba(var(--gray-800))",
					900: "rgba(var(--gray-900))",
					950: "rgba(var(--gray-950))",

					primary: "rgba(var(--gray-primary))",
					border: "rgba(var(--gray-border))",
					muted: "rgba(var(--gray-muted))",
				},

				status: {
					gray: "rgba(var(--status-gray))",
					base: "rgba(var(--status-base))",
					blue: "rgba(var(--status-blue))",
					danger: "rgba(var(--status-danger))",
					success: "rgba(var(--status-success))",
					active: "rgba(var(--status-active))",
				},
			},
			textColor: {
				white: "rgba(var(--text-color))",
			},
			boxShadow: {
				"shadow-4-10-5": "var(--shadow-4-10-5)",
				"shadow-4-7-2": "var(--shadow-4-7-2)",
				"shadow-back": "var(--shadow-back)",
				"shadow-block": "var(--shadow-block)",
			},
			borderRadius: {
				container: "20px",
				"form-input": "15px",
			},
		},
	},
	// eslint-disable-next-line @typescript-eslint/no-require-imports
	plugins: [ require("tailwindcss-animate") ],
}
export default config
