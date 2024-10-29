import { FC } from "react";
import { routes } from "@/shared/lib/routes";
import Link from "next/link";

export const Aside: FC = () => {
	return (
		<div>
			<ul>
				{routes.map((route) => (
					<li key={route.href}>
						<Link href={route.href}>{route.label}</Link>
					</li>
				))}
			</ul>
		</div>
	);
};