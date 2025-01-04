import { FriendStatus } from "../../../../global"

type UserInfo = {
	location: string;
	phone: string;
	email: string;
	work: string;
	birthday: string;
}

export type UserFull = {
	id: number;
	username: string;
	first_name: string;
	last_name: string;
	status: string;
	image: string;
	info: UserInfo;
	friend_status: FriendStatus | null;
}
