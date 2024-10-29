"use client";

import { FC, ReactNode } from "react";
import { clsx } from "clsx";
import { Menu } from "@mantine/core";

import ArrowIcon from "@/shared/assets/images/svg/arrow.svg"

import "./style.scss"

type Props = {
    triggerContent: ReactNode;
    contentBody: ReactNode;
    contentFooter?: ReactNode;
    paddingSize?: "sm" | "l";
    buttonBorder?: boolean;
    closeOnItemClick?: boolean;
};

export const MenuComponent: FC<Props> = ({
	buttonBorder,
	contentBody,
	paddingSize,
	triggerContent,
	closeOnItemClick,
	contentFooter
}) => {
	return (
		<div
			className={clsx("c-menu", {
				"c-menu--l": paddingSize == "l",
			})}
		>
			<Menu
				withinPortal={false}
				closeOnItemClick={closeOnItemClick ?? false}
				width="100%"
				offset={0}
				classNames={{
					divider: "c-menu-divider",
					item: "c-menu-item",
				}}
			>
				<Menu.Target>
					<button
						className={clsx(
							{
								"c-menu-btn": true,
								"c-menu-btn--border": buttonBorder === true,
								"c-menu-btn--sm": paddingSize == "sm",
								"c-menu-btn--l": paddingSize == "l",
							},
						)}
					>
						{triggerContent}
						<ArrowIcon />
					</button>
				</Menu.Target>

				<Menu.Dropdown
					classNames={{
						dropdown: clsx(
							{
								"c-menu-dropdown": true,
								"c-menu-dropdown--sm": paddingSize == "sm",
								"c-menu-dropdown--up": buttonBorder,
							},
						),
					}}
				>
					{contentBody
                        && (
                        	<>
                        		<Menu.Divider className="mt-1.5 mb-2" />
                        		{contentBody}
                        	</>
                        )}
					{contentFooter
                        && (
                        	<>
                        		<Menu.Divider className="my-2" />
                        		<Menu.Item>
                        			{contentFooter}
                        		</Menu.Item>
                        	</>
                        )}
				</Menu.Dropdown>
			</Menu>
		</div>
	);
};