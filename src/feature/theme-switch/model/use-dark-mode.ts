import { useEffect, useState } from "react"

type Return = {
	isDarkMode: boolean
	toggleDarkMode: () => void
}

export const useDarkMode = (): Return => {
	const [ isDarkMode, setIsDarkMode ] = useState(() => {
		if (typeof window !== "undefined") {
			const storedTheme = window.localStorage.getItem("dark-mode");
			if (storedTheme) {
				return storedTheme === "dark";
			}
			return window.matchMedia("(prefers-color-scheme: dark)").matches;
		}
		return false;
	});

	useEffect(() => {
		const root = window.document.documentElement;
		if (isDarkMode) {
			root.classList.add("dark");
			window.localStorage.setItem("dark-mode", "dark");
		} else {
			root.classList.remove("dark");
			window.localStorage.setItem("dark-mode", "light");
		}
	}, [ isDarkMode ]);

	const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

	return { isDarkMode, toggleDarkMode };
};