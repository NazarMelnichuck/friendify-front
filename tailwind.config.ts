import type { Config } from "tailwindcss"

const config: Config = {
	darkMode: ["class"],
	content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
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

				dark: "#000",
				white: "#FFF",
				primary: "#2D609D",
				primaryLight: "#DFE7EF",
				primaryHover: "#2d609dc7",
				yellow: "#FFD600",
				warning: "#991B1B",
				darken: "#414650",

				"blue-50": "#eff6ff",
				"blue-100": "#dbeafe",
				"blue-200": "#bfdbfe",
				"blue-300": "#93c5fd",
				"blue-400": "#60a5fa",
				"blue-500": "#3b82f6",
				"blue-600": "#2563eb",
				"blue-700": "#1d4ed8",
				"blue-800": "#1e40af",
				"blue-900": "#1e3a8a",
				"blue-950": "#172554",

				gray: {
					primary: "#6E757E",
					border: "#d8d8d8",
					muted: "#B5BBC1",
				},

				status: {
					gray: "#9F9F9F",
					base: "#061017",
					blue: "#3C54D0",
					danger: "#E21D02",
					success: "#3DAD2A",
					active: "#60a5fa",
				},
			},
			boxShadow: {
				"shadow-4-10-5": "0 4px 10px 0 rgb(0 0 0 / 0.05)",
				"shadow-4-7-2": "0 4px 7px 0 rgb(0 0 0 / 0.02)",
				"shadow-back": "0 0px 5px 2px rgb(0 0 0 / 0.05)",
				"shadow-block": "0 0px 10px 0px rgb(0 0 0 / 20%)",
			},
			borderRadius: {
				container: "20px",
			},
		},
	},
	// eslint-disable-next-line @typescript-eslint/no-require-imports
	plugins: [require("tailwindcss-animate")],
}
export default config
