export enum FriendStatus {
    FRIEND = "friend",
    NOT_FRIEND = "not_friend",
    PENDING = "pending",
}

export type User = {
    id: number;
    username: string;
    email: string;
    image: string;
    friend_status: FriendStatus;
};

export type UsersListResponse = {
    data: User[];
    meta: Meta;
};