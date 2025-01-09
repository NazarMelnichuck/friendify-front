"use client"

import { FC, useEffect, useState } from "react"
import { useDarkMode } from "@/feature/theme-switch/model/use-dark-mode"
import { Button } from "@/shared"

type Props = {};

export const ThemeSwitch: FC<Props> = ({}) => {
	const { isDarkMode, toggleDarkMode } = useDarkMode();

	return (
		<Button onClick={ toggleDarkMode }>
			{ isDarkMode ? "Світла тема" : "Темна тема" }
		</Button>
	);
}