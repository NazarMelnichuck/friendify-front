import { Meta, User } from "../../../../global";

export enum FriendStatusValue {
    FRIEND = "accepted",
    PENDING = "pending",
}

export type friendStatus = {
    id: number;
    status: FriendStatusValue;
}

export type UsersListResponse = {
    data: User[] & { friend_status: friendStatus | null };
    meta: Meta;
};