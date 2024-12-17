import { createContext, Dispatch, FC, ReactNode, SetStateAction, useContext, useState } from "react"
import { User } from "../../../../global"
import { useSearchParams } from "next/navigation"
import { useOnlineUsersStore } from "@/shared/store/use-online-users-store"

interface userBlockContextType {
	users: User[];
	setUsers: Dispatch<SetStateAction<User[]>>;

	page: number;
	setPage: Dispatch<SetStateAction<number>>;

	searchValue: string | null;
	setSearchValue: Dispatch<SetStateAction<string | null>>;

	onlineUsers: number[];
}

const userBlockContext = createContext<userBlockContextType | null>(null);

interface userBlockContextProps {
	children: ReactNode;
}

export const UserBlockProvider: FC<userBlockContextProps> = ({ children }) => {
	const [users, setUsers] = useState<User[]>([]);

	const searchParams = useSearchParams()
	const pageParam = searchParams.get("page")
	const qParam = searchParams.get("q")

	const [page, setPage] = useState(Number(pageParam) || 1)
	const [searchValue, setSearchValue] = useState(qParam)

	const { users: onlineUsers } = useOnlineUsersStore()

	const values = {
		users,
		setUsers,
		page,
		setPage,
		searchValue,
		setSearchValue,
		onlineUsers
	}

	return (
		<userBlockContext.Provider value={values}>
			{children}
		</userBlockContext.Provider>
	);
};

export const useUserBlockContext = () => {
	const context = useContext(userBlockContext);

	if (!context) {
		throw new Error("useUser must be used within a UserBlockProvider");
	}

	return context;
};