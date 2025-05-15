import { FriendStatus } from "../../../../../global"
import { ImmerSliceCreator } from "@/shared"
import { NotificationsStore } from "@/shared/stores/notification-store/types"

export type FriendsSlice = {
	friends: {
		friend_requests_count: number;
		friendRequestRelationsData: FriendStatus[]
		setFriendRequestRelation: (friendStatus: FriendStatus | FriendStatus[]) => void;
		removeFriendRequestRelation: (friendStatus: FriendStatus) => void;
		setFriendRequestsCount: (count: number) => void;
	}
};

export const createFriendsSlice: ImmerSliceCreator<NotificationsStore, FriendsSlice> = (set, get) => ({
	friends: {
		friend_requests_count: 0,
		friendRequestRelationsData: [],
		setFriendRequestsCount: (count) =>
			set((state) => {
				state.friends.friend_requests_count = count;
			}),
		setFriendRequestRelation: (friendStatus) =>
			set((state) => {
				if (Array.isArray(friendStatus)) {
					state.friends.friendRequestRelationsData = friendStatus;
					state.friends.friend_requests_count = friendStatus.length;
				} else {
					state.friends.friendRequestRelationsData.push(friendStatus);
					state.friends.friend_requests_count += 1;
				}
			}),
		removeFriendRequestRelation: (friendStatus) =>
			set((state) => {
				state.friends.friendRequestRelationsData = state.friends.friendRequestRelationsData.filter(
					(item) => item.id !== friendStatus.id
				);
				state.friends.friend_requests_count = state.friends.friendRequestRelationsData.length;
			}),
	},
});