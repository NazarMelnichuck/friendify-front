import { Fragment, ReactNode } from "react"

type Params = {
	component: ReactNode;
	quantity: number;
	isLoading: boolean;
};

export const useSkeleton = ({ component, isLoading, quantity }: Params) => {
	if (isLoading) {
		return Array.from({ length: quantity }, (_, i) => (
			<Fragment key={ i }>
				{ component }
			</Fragment>
		))
	} else {
		return null
	}
};