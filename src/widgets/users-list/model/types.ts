export type User = {
    id: number,
    name: string,
    photos: {
        small: string | null,
        large: string | null
    }
    followed: boolean,
    status: string | null,
    uniqueUrlName: string | null
}

export type UsersListResponse = {
    error: string | null,
    items: User[],
    totalCount: number,
}