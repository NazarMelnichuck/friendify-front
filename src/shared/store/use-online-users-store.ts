import { create } from "zustand/index"

type OnlineUsersStoreType = {
	users: number[]
	setUser: (id: number | number[]) => void
	deleteUser: (id: number) => void
}

export const useOnlineUsersStore = create<OnlineUsersStoreType>()((set) => ({
	users: [],
	setUser: (id) =>
		set((state) => {
			if (Array.isArray(id)) {
				return { users: id }
			}

			return { users: [...state.users, id] }
		}),
	deleteUser: (id) => set((state) => ({ users: state.users.filter((userId) => userId !== id) })),
}))
