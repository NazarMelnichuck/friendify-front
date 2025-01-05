import { FriendStatus } from "../../../../global"

type UserInfo = {
	location: string | null;
	phone: string | null;
	email: string | null;
	work: string | null;
	birthday: string | null;
}

export type UserFull = {
	id: number | null;
	username: string | null;
	first_name: string | null;
	last_name: string | null;
	status: string | null;
	image: string | null;
	info: UserInfo;
	friend_status: FriendStatus | null;
}
