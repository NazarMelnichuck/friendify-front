import { ImmerSliceCreator } from "@/shared"
import { FriendStatusWithUser, NotificationsStore } from "@/shared/stores/notification-store/types"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"
import { FriendStatus } from "../../../../../global"

export type FriendsSlice = {
	friends: {
		friend_requests_count: number;
		friendRelationsData: FriendStatusWithUser[],
		initFriendRelationsData: ({ friend_requests, data }: {friend_requests: number, data: FriendStatusWithUser[]}) => void;
		setFriendRequestRelation: (relation: FriendStatusWithUser | FriendStatusWithUser[]) => void;
		decrementFriendRequestCount: () => void;
	}
};

export const createFriendsSlice: ImmerSliceCreator<NotificationsStore, FriendsSlice> = (set) => ({
	friends: {
		friend_requests_count: 0,
		friendRelationsData: [],
		initFriendRelationsData: ({ friend_requests, data }) =>
			set((state) => {
				state.friends.friend_requests_count = friend_requests;
				state.friends.friendRelationsData.push(...data)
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

					if (!relation.is_sender && relation.status === FriendStatusValue.PENDING) {
						state.friends.friend_requests_count += 1;
					}
				}
			}),
		decrementFriendRequestCount: () =>
			set((state) => {
				if (state.friends.friend_requests_count > 0) {
					state.friends.friend_requests_count -= 1;
				}
			}),
	},
});