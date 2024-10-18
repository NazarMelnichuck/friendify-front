export type User = {
    id: number;
    username: string;
    image: ImageType;
    email: string;
    userStatus: string;
    isFriend: boolean;
    provider: string;
    confirmed: boolean;
    blocked: boolean;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    locale: string | null;
    documentId: string;
};

export type UsersListResponse = User[];