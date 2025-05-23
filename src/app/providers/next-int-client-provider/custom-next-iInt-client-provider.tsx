import { FC, ReactNode } from "react"
import { NextIntlClientProvider } from "next-intl"
import { routing } from "@/shared/lib/i18n"

type Props = {
	children: ReactNode
	locale: (typeof routing.locales)[number];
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