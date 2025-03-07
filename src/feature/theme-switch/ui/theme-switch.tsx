"use client"

import { FC } from "react"
import { useDarkMode } from "@/feature/theme-switch/model/use-dark-mode"
import { Button } from "@/shared"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/app/providers/theme-provider"

export const ThemeSwitch: FC = () => {
	const { isDarkMode } = useTheme();

	return (
		<Button
			className="p-2 rounded-full"
			// onClick={ toggleDarkMode }
		>
			{ isDarkMode ? <Sun /> : <Moon /> }
		</Button>
	);
}