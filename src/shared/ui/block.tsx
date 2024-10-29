import React, { FC } from "react";
import { clsx } from "clsx";

type Props = {
    children: React.ReactNode;
    classNames?: {
        root?: string;
        container?: string;
    };
};

export const Block: FC<Props> = ({ children, classNames }) => {
	return (
		<div className={clsx("p-5", classNames?.root)}>
			<div className={clsx("bg-blue-50 p-5 rounded-container", classNames?.container)}>
				{children}
			</div>
		</div>
	);
};