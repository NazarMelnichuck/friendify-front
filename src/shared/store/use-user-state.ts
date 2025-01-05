import { create } from "zustand"
import { UserFull, UserInfo } from "@/entities/profile-user-info/model/types"

type UserState = Omit<UserFull, "id" | "username" | "info"> & {
	id: number | null;
	username: string | null;
	info: Omit<UserInfo, "email"> & {
		email: string | null;
	};
};

type UserStore = {
	user: Omit<UserState, "friend_status">
	setUser: (user: Omit<UserFull, "friend_status">) => void
}

export const useUserStore = create<UserStore>()((set) => ({
	user: {
		id: null,
		username: null,
		first_name: null,
		image: null,
		last_name: null,
		status: null,
		info: {
			location: null,
			phone: null,
			email: null,
			work: null,
			birthday: null,
		},
	},
	setUser: (user) =>
		set((state) => ({
			user: {
				...state.user,
				...user,
			},
		})),
}))
