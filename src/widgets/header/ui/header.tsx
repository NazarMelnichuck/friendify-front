import { FC } from "react";
import styles from "@/shared/styles/app-layout.module.scss"
import { Block } from "@/shared"
import { ThemeSwitch } from "@/feature/theme-switch"

export const Header: FC = ({}) => {
	return (
		<Block
			classNames={{
				root: styles.header,
				container: styles.headerContainer,
			}}
		>
			<ThemeSwitch />
		</Block>
	);
};