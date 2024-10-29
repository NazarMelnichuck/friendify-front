import { FC } from "react";
import style from "./header.module.scss";
import { UserMenu } from "@/feature/user-menu";

export const Header: FC = ({}) => {
	return (
		<header className={style.header}>
			<div className={style.container}>
				<h1>Chat</h1>
				<UserMenu />
			</div>
		</header>
	);
};