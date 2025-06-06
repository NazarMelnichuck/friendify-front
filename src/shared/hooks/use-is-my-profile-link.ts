import { useUserStore } from "@/shared"

export const useIsMyProfileLink = (userId: number) => {
	const { user } = useUserStore();

	return userId === user?.id;
};