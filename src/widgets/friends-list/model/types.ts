import { User } from "@/widgets/users-list/model/types";

export type FriendsListResponse = {
    data: User[];
    meta: MetaType
}