import { Fragment, ReactNode } from "react"
import { randomId } from "@mantine/hooks"

type Params = {
	component: ReactNode;
	quantity: number;
	isLoading: boolean;
};

export const useSkeleton = ({ component, isLoading, quantity }: Params) => {
	if (isLoading) {
		return Array.from({ length: quantity }, () => (
			<Fragment key={ randomId() }>
				{ component }
			</Fragment>
		))
	} else {
		return null
	}
};