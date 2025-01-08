"use client"

import { FC, useEffect, useState } from "react"
import { useDarkMode } from "@/feature/theme-switch/model/use-dark-mode"

type Props = {};

export const ThemeSwitch: FC<Props> = ({}) => {
	const { isDarkMode, toggleDarkMode } = useDarkMode();

	return (
		<button
			onClick={ toggleDarkMode }
			className="p-2 bg-primary text-text rounded"
		>
			{ isDarkMode ? "Світла тема" : "Темна тема" }
		</button>
	);
}