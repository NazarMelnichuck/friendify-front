import { FC } from "react";
import { routes } from "@/shared/lib/routes";

import styles from "./style.module.scss";
import { Block, NavLink } from "@/shared";

export const Aside: FC = () => {
	return (
		<Block
			classNames={{
				container: styles.container,
			}}
		>
			<div className="sdf"></div>
			<ul className={styles.links}>
				{routes.map((route) => (
					<li key={route.href}>
						<NavLink href={route.href}>{route.label}</NavLink>
					</li>
				))}
			</ul>
		</Block>
	);
};