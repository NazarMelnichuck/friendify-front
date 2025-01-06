"use client"
import React from "react"
import { QueryClient, QueryClientProvider } from "react-query"
import { createTheme, MantineProvider } from "@mantine/core"
import { AuthProvider } from "@/shared/lib/providers/auth/auth-provider"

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

const theme = createTheme({
	cursorType: "pointer",
});

export const Providers = ({ children }: { children: React.ReactNode }) => {
	return (
		<QueryClientProvider client={ queryClient }>
			<AuthProvider>
				<MantineProvider
					theme={ theme }
					defaultColorScheme="light"
				>
					{ children }
				</MantineProvider>
			</AuthProvider>
		</QueryClientProvider>
	)
}
