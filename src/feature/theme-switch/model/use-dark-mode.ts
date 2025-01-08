import { useEffect, useState } from "react"

type Return = {
	isDarkMode: boolean
	toggleDarkMode: () => void
}

export const useDarkMode = (): Return => {
	const [ isDarkMode, setIsDarkMode ] = useState(
		typeof window !== "undefined" &&
		window.matchMedia("(prefers-color-scheme: dark)").matches
	);

	useEffect(() => {
		const root = window.document.documentElement;
		if (isDarkMode) {
			root.classList.add("dark");
		} else {
			root.classList.remove("dark");
		}
	}, [ isDarkMode ]);

	const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

	return { isDarkMode, toggleDarkMode };
};