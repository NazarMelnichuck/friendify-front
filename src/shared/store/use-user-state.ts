import { create } from "zustand"
import { UserFull } from "@/entities/profile-user-info/model/types"

type UserState = {
	user: Omit<UserFull, "friend_status">
	setUser: (user: Omit<UserFull, "friend_status">) => void
}

export const useUserStore = create<UserState>()((set) => ({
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
