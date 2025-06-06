import { FC } from "react";
import styles from "@/shared/styles/app-layout.module.scss"
import { Block } from "@/shared"
import { ThemeSwitch } from "@/feature/theme-switch"
import { LogoutButton } from "@/feature/logout-button"
import { LocaleSwitcher } from "@/feature/locale-switcher"

export const Header: FC = () => {

	return (
		<Block
			classNames={{
				root: styles.header,
				container: styles.headerContainer,
			}}
		>
			<ThemeSwitch />
			<div className="flex gap-7 items-center">
				<LocaleSwitcher />
				<LogoutButton />
			</div>
		</Block>
	);
};