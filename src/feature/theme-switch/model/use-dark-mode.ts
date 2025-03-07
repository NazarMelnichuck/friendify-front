import { useEffect, useState } from "react"
import Cookies from "js-cookie"

type Return = {
	isDarkMode: boolean
	toggleDarkMode: () => void
}

export const useDarkMode = (): Return => {
	const initialTheme = typeof window !== "undefined"
		? document.documentElement.classList.contains("dark")
		: false;

	const [ isDarkMode, setIsDarkMode ] = useState(initialTheme);

	useEffect(() => {
		const theme = Cookies.get("theme");
		if (theme) {
			setIsDarkMode(theme === "dark");
		}
	}, []);

	const [ hasMounted, setHasMounted ] = useState(false);

	useEffect(() => {
		setHasMounted(true);
	}, []);

	const toggleDarkMode = () => {
		setIsDarkMode((prev) => {
			const newTheme = !prev;
			Cookies.set("theme", newTheme ? "dark" : "light");
			document.documentElement.classList.toggle("dark", newTheme);
			document.documentElement.classList.toggle("light", !newTheme);
			return newTheme;
		});
	};

	return { isDarkMode, toggleDarkMode, hasMounted };
};