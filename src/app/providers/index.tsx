"use client"
import React from "react"
import { QueryClient, QueryClientProvider } from "react-query"
import { MantineProvider } from "@mantine/core"
import { AuthProvider } from "@/app/providers/auth/auth-provider"
import { mantineThemeOverride } from "./theme"

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: true,
			cacheTime: 0,
			staleTime: 0,
			retry: 0
		},
	},
})

export const Index = ({ children }: { children: React.ReactNode }) => {
	return (
		<QueryClientProvider client={ queryClient }>
			<AuthProvider>
				<MantineProvider
					theme={ mantineThemeOverride }
					defaultColorScheme="light"
				>
					{ children }
				</MantineProvider>
			</AuthProvider>
		</QueryClientProvider>
	)
}
