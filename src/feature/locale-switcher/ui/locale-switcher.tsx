"use client";

import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { FC } from "react"
import { Link, routing } from "@/shared/lib/i18n"
import { clsx } from "clsx"

export const LocaleSwitcher: FC = () => {
	const pathname = usePathname();
	const currentLocale = useLocale();

	return (
		<div className="flex gap-2">
			{ routing.locales.map((lang) => (
				<Link
					key={ lang }
					href={ pathname.replace(currentLocale, "") }
					locale={ lang }
					className={ clsx("hover:underline",{
						"opacity-60 pointer-events-none": lang === currentLocale,
					}) }
				>
					{ lang.toUpperCase() }
				</Link>
			)) }
		</div>
	);
};