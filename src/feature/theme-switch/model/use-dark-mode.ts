import { useEffect, useState } from "react"
import Cookies from "js-cookie"

export const useDarkMode = () => {
	const [ isDarkMode, setIsDarkMode ] = useState<boolean | null>(null);

	useEffect(() => {
		const theme = Cookies.get("theme");
		if (theme) {
			setIsDarkMode(theme === "dark");
		} else {
			setIsDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches);
		}
	}, []);

	useEffect(() => {
		if (isDarkMode === null) return;

		const root = window.document.documentElement;
		if (isDarkMode) {
			root.classList.add("dark");
			Cookies.set("theme", "dark");
		} else {
			root.classList.remove("dark");
			Cookies.set("theme", "light");
		}
	}, [ isDarkMode ]);

	const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

	return { isDarkMode, toggleDarkMode };
};