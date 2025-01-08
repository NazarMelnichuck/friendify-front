import { createContext, Dispatch, FC, ReactNode, SetStateAction, useContext, useState } from "react"
import { FriendStatus, User } from "../../../../global"
import { useSearchParams } from "next/navigation"
import { useOnlineUsersStore } from "@/shared/store/use-online-users-store"

interface usersBlockContextType {
	users: User[];
	setUsers: Dispatch<SetStateAction<User[]>>;

	page: number;
	setPage: Dispatch<SetStateAction<number>>;

	searchValue: string | null;
	setSearchValue: Dispatch<SetStateAction<string | null>>;

	onlineUsers: number[];

	updateUserStatus: (userId: number, newStatus: FriendStatus) => void;
	removeUserFromList: (userId: number) => void;
}

const UsersBlockContext = createContext<usersBlockContextType | null>(null);

interface usersBlockContextProps {
	children: ReactNode;
}

export const UsersBlockProvider: FC<usersBlockContextProps> = ({ children }) => {
	const [ users, setUsers ] = useState<User[]>([]);

	const searchParams = useSearchParams()
	const pageParam = searchParams.get("page")
	const qParam = searchParams.get("q")

	const [ page, setPage ] = useState(Number(pageParam) || 1)
	const [ searchValue, setSearchValue ] = useState(qParam)

	const { users: onlineUsers } = useOnlineUsersStore()

	console.log(onlineUsers)

	const updateUserStatus = (userId: number, newStatus: FriendStatus) => {
		setUsers((prev) =>
			prev.map((user) =>
				user.id === userId ? { ...user, friend_status: newStatus } : user
			)
		);
	};

	const removeUserFromList = (userId: number) => {
		setUsers((prev) => prev.filter((user) => user.id !== userId))
	}

	const values = {
		users,
		setUsers,
		page,
		setPage,
		searchValue,
		setSearchValue,
		onlineUsers,
		updateUserStatus,
		removeUserFromList,
	}

	return (
		<UsersBlockContext.Provider value={ values }>
			{ children }
		</UsersBlockContext.Provider>
	);
};

export const useUsersBlockContext = () => {
	const context = useContext(UsersBlockContext);

	if (!context) {
		throw new Error("useUser must be used within a UsersBlockProvider");
	}

	return context;
};