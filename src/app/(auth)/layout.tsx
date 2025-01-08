import React from "react"
import { ThemeSwitch } from "@/feature/theme-switch"

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex justify-center items-center h-dvh min-h-[400px] px-4">
			<div className="absolute top-5 right-5">
				<ThemeSwitch />
			</div>
			<div className="w-full max-w-[400px]">
				{ children }
			</div>
		</div>
	)
};