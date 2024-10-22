export type User = {
    id: number;
    username: string;
    email: string;
    image: string;
};

export type UsersListResponse = {
    data: User[];
    meta: Meta;
};