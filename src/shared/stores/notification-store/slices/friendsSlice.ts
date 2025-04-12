import { ImmerStateCreator } from "@/shared"

export type FriendsSlice = {
	friends: {
		count: number;
		setFriendsCount: (count: number) => void;
		deleteFriendsCount: () => void;
	}
};

export const createFriendsSlice: ImmerStateCreator<FriendsSlice> = (set) => ({
	friends: {
		count: 0,
		setFriendsCount: (count: number) => set((state) => {
			state.friends.count = count;
		}),
		deleteFriendsCount: () => set((state) => {
			state.friends.count -= 1;
		})
	}
});