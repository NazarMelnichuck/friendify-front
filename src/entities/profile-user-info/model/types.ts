import { FriendStatus } from "../../../../global"

export type UserInfo = {
	location: string | null;
	phone: string | null;
	email: string;
	work: string | null;
	birthday: string | null;
}

export type UserFull = {
	id: number;
	username: string;
	first_name: string | null;
	last_name: string | null;
	status: string | null;
	image: string | null;
	info: UserInfo;
	friend_status: FriendStatus | null;
}
