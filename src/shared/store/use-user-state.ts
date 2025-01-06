import { create } from "zustand"
import { UserFull, UserInfo } from "@/entities/profile-user-info/model/types"

export type UserState = Omit<UserFull, "id" | "username" | "info" | "friend_status"> & {
	id: number | null;
	username: string | null;
	info: Omit<UserInfo, "email"> & {
		email: string | null;
	};
};

type UserStore = {
	user: UserState
	token: string | null
	setUser: (user: Partial<UserState>) => void
	setToken: (token: string) => void
	clearUser: () => void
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
	token: null,
	setUser: (user) =>
		set((state) => ({
			user: {
				...state.user,
				...user,
			},
		})),
	setToken: (token) => set(() => ({
		token: token,
	})),
	clearUser: () =>
		set(() => ({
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
			token: null,
		})),
}));
