import { createContext, Dispatch, FC, ReactNode, SetStateAction, useContext, useEffect, useState } from "react"
import { User } from "../../../../global"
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

	useEffect(() => {
		return () => {
			setUsers([])
		}
	}, [])

	const values = {
		users,
		setUsers,
		page,
		setPage,
		searchValue,
		setSearchValue,
		onlineUsers,
	}

	return (
		<UsersBlockContext.Provider value={ values }>
			{children}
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