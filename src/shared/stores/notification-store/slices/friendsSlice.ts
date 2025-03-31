import { ImmerStateCreator } from "@/shared"

export type FriendsSlice = {
	friends: {
		count: number;
		setFriendsCount: (count: number) => void;
	}
};

export const createFriendsSlice: ImmerStateCreator<FriendsSlice> = (set) => ({
	friends: {
		count: 9,
		setFriendsCount: (count: number) => set((state) => {
			state.friends.count = count;
		})
	}
});