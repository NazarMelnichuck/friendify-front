import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react"
import { cookies } from "next/headers"

type ThemeContextType = {
	isDarkMode: boolean
};

const ThemeContext = createContext<ThemeContextType | null>(null)

export const ThemeProvider = async ({ children }: { children: ReactNode }) => {
	const cookie = await cookies()

	const themeCookie = cookie.get("theme")?.value

	const [ isDarkMode, setIsDarkMode ] = useState(false)

	useEffect(() => {
		if (themeCookie === "dark") {
			setIsDarkMode(true)
		} else {
			setIsDarkMode(false)
		}
	}, [])

	const value = useMemo(() => ({
		isDarkMode
	}), [
		isDarkMode
	])

	return (
		<ThemeContext.Provider value={ value }>
			{ children }
		</ThemeContext.Provider>
	)
}

export const useTheme = () => {
	const context = useContext(ThemeContext)

	if (!context) {
		throw new Error("useTheme must be used within a ThemeProvider")
	}

	return context
}