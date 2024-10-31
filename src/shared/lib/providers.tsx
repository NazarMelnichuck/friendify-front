"use client"
import React from "react"
import { QueryClient, QueryClientProvider } from "react-query"
import { ColorSchemeScript, createTheme, MantineProvider } from "@mantine/core"

const theme = createTheme({})

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
		},
	},
})

export const Providers = ({ children }: { children: React.ReactNode }) => {
	return (
		<QueryClientProvider client={queryClient}>
			<MantineProvider theme={theme}>
				<ColorSchemeScript />
				{children}
			</MantineProvider>
		</QueryClientProvider>
	)
}
