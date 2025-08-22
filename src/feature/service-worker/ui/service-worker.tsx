"use client"

import { FC, useEffect } from "react"

export const ServiceWorker: FC = () => {
	useEffect(() => {
		if ("serviceWorker" in navigator) {
			try {
				navigator.serviceWorker.register("/sw.js")
			} catch (error) {
				console.error("Service Worker registration failed:", error)
			}
		}
	}, [])

	return null
}