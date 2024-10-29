import { FC, ReactNode } from "react";
import Link from "next/link";
import { clsx } from "clsx";

import styles from "./style.module.scss";

type Props = {
	href: string;
	variant?: "default" | "primary";
	children: ReactNode;
};

export const NavLink: FC<Props> = ({ href, children, variant = "default" }) => {
	return (
		<Link
			href={href}
			className={clsx({
				[styles.link]: variant === "default",
				[styles.linkPrimary]: variant === "primary",
			})}
		>
			<button
				className="test"
				type="button"
			>
				sdf
			</button>
			{children}
		</Link>
	);
};
