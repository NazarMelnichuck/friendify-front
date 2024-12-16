import { useCallback } from "react";
import { useSearchParams } from "next/navigation";

export const useQueryString = () => {
	const searchParams = useSearchParams();

	const createQueryString = useCallback((name: string, value: string | number) => {
		const params = new URLSearchParams(searchParams.toString());
		if (value) {
			params.set(name, value.toString());
		} else {
			params.delete(name);
		}
		return params.toString();
	}, [searchParams]);

	return { createQueryString };
};