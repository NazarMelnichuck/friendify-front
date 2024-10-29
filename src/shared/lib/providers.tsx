"use client";
import React from "react";
import { QueryClient, QueryClientProvider } from "react-query";
import { createTheme, MantineProvider } from "@mantine/core";

const theme = createTheme({})

const queryClient = new QueryClient()

export const Providers = ({ children }: {children: React.ReactNode}) => {
	return (
		<QueryClientProvider client={queryClient}>
			<MantineProvider
				theme={theme}
			>
				{children}
			</MantineProvider>
		</QueryClientProvider>
	);
};