import { Meta, User } from "../../../../../../../global"

export type FriendsListResponse = {
    data: User[];
    meta: Meta
}