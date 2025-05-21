import { FC } from "react";
import styles from "@/shared/styles/app-layout.module.scss"
import { Block } from "@/shared"
import { ThemeSwitch } from "@/feature/theme-switch"
import { LogoutButton } from "@/feature/logout-button"
import { getTranslations } from "next-intl/server";

export const Header = async () => {
	const t = await getTranslations("Test");
	console.log("[Header] translated value:", t("test"));

	return (
		<Block
			classNames={{
				root: styles.header,
				container: styles.headerContainer,
			}}
		>
			<span>{ t("test") }</span>
			<ThemeSwitch />
			<LogoutButton />
		</Block>
	);
};