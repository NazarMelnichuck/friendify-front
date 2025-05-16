import { ImmerSliceCreator } from "@/shared"
import { FriendStatusWithUser, NotificationsStore } from "@/shared/stores/notification-store/types"

export type FriendsSlice = {
	friends: {
		friend_requests_count: number;
		friendRelationsData: FriendStatusWithUser[],
		setFriendRequestRelation: (relation: FriendStatusWithUser | FriendStatusWithUser[]) => void;
		removeFriendRelation: (relation: FriendStatusWithUser) => void;
		setFriendRequestsCount: (count: number) => void;
	}
};

export const createFriendsSlice: ImmerSliceCreator<NotificationsStore, FriendsSlice> = (set) => ({
	friends: {
		friend_requests_count: 0,
		friendRelationsData: [],
		setFriendRequestsCount: (count) =>
			set((state) => {
				state.friends.friend_requests_count = count;
			}),
		setFriendRequestRelation: (relation) =>
			set((state) => {
				if (Array.isArray(relation)) {
					state.friends.friendRelationsData = relation;
					state.friends.friend_requests_count = relation.length;
				} else {
					const index = state.friends.friendRelationsData.findIndex(r => r.user_id === relation.user_id);

					if (index !== -1) {
						state.friends.friendRelationsData[index] = relation;
					} else {
						state.friends.friendRelationsData.push(relation);
					}
				}
			}),
		removeFriendRelation: (relation) => set((state) => {
			state.friends.friendRelationsData = state.friends.friendRelationsData.filter(
				r => r.user_id !== relation.user_id
			);
			state.friends.friend_requests_count = state.friends.friendRelationsData.length;
		}),
	},
});