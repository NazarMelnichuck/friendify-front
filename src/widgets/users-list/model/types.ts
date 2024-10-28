export enum FriendStatusValue {
    FRIEND = "accepted",
    PENDING = "pending",
}

export type friendStatus = {
    id: number;
    status: FriendStatusValue;
}

export type User = {
    id: number;
    username: string;
    email: string;
    image: string;
    friend_status: friendStatus | null;
};

export type UsersListResponse = {
    data: User[];
    meta: Meta;
};