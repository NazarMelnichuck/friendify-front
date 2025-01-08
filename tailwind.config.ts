import type { Config } from "tailwindcss"

const config: Config = {
	darkMode: [ "class" ],
	content: [ "./src/**/*.{js,ts,jsx,tsx,mdx}" ],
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

				dark: "var(--dark)",
				white: "var(--white)",
				primary: "#2D609D",
				primaryLight: "#DFE7EF",
				primaryHover: "#2d609dc7",
				yellow: "#FFD600",
				warning: "#991B1B",
				darken: "#414650",

				"blue-50": "var(--blue-50)",
				"blue-100": "var(--blue-100)",
				"blue-200": "var(--blue-200)",
				"blue-300": "var(--blue-300)",
				"blue-400": "var(--blue-400)",
				"blue-500": "var(--blue-500)",
				"blue-600": "var(--blue-600)",
				"blue-700": "var(--blue-700)",
				"blue-800": "var(--blue-800)",
				"blue-900": "var(--blue-900)",
				"blue-950": "var(--blue-950)",

				gray: {
					50: "var(--gray-50)",
					100: "var(--gray-100)",
					200: "var(--gray-200)",
					300: "var(--gray-300)",
					400: "var(--gray-400)",
					500: "var(--gray-500)",
					600: "var(--gray-600)",
					700: "var(--gray-700)",
					800: "var(--gray-800)",
					900: "var(--gray-900)",
					950: "var(--gray-950)",

					primary: "var(--gray-primary)",
					border: "var(--gray-border)",
					muted: "var(--gray-muted)",
				},

				status: {
					gray: "var(--status-gray)",
					base: "var(--status-base)",
					blue: "var(--status-blue)",
					danger: "var(--status-danger)",
					success: "var(--status-success)",
					active: "var(--status-active)",
				},
			},
			textColor: {
				white: "var(--text-color)",
			},
			boxShadow: {
				"shadow-4-10-5": "var(--shadow-4-10-5)",
				"shadow-4-7-2": "var(--shadow-4-7-2)",
				"shadow-back": "var(--shadow-back)",
				"shadow-block": "var(--shadow-block)",
			},
			borderRadius: {
				container: "20px",
			},
		},
	},
	// eslint-disable-next-line @typescript-eslint/no-require-imports
	plugins: [ require("tailwindcss-animate") ],
}
export default config
