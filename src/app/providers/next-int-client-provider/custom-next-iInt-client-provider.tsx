import { FC, ReactNode } from "react"
import { NextIntlClientProvider } from "next-intl"

type Props = {
	children: ReactNode
	locale: string
	messages: Record<string, string>
};

export const CustomNextIntClientProvider: FC<Props> = ({ children, messages, locale }) => {
	return (
		<NextIntlClientProvider
			locale={ locale }
			messages={ messages }
		>
			{ children }
		</NextIntlClientProvider>
	)
}