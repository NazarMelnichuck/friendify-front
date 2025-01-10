import { createContext, Dispatch, FC, ReactNode, SetStateAction, useContext, useEffect, useState } from "react"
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

	updateUsersList: (usersData: User[], replace?: boolean) => void;
	updateUserStatus: (userId: number, newStatus: FriendStatus) => void;
	removeUserFromList: (userId: number) => void;
}

const UsersBlockContext = createContext<usersBlockContextType | null>(null);

interface usersBlockContextProps {
	children: ReactNode;
}

export const UsersBlockProvider: FC<usersBlockContextProps> = ({ children }) => {
	const [ users, setUsers ] = useState<User[]>([]);

	const searchParams = useSearchParams();
	const pageParam = searchParams.get("page");
	const qParam = searchParams.get("q");

	const [ page, setPage ] = useState(Number(pageParam) || 1);
	const [ searchValue, setSearchValue ] = useState(qParam);

	const { users: onlineUsers } = useOnlineUsersStore();

	const updateUsersList = (usersData: User[], replace = false) => {
		setUsers((prev) => {
			if (replace) return usersData;

			const usersMap = new Map(prev.map((user) => [ user.id, user ]));
			usersData.forEach((user) => usersMap.set(user.id, user));
			return Array.from(usersMap.values());
		});
	};

	const updateUserStatus = (userId: number, newStatus: FriendStatus) => {
		setUsers((prev) =>
			prev.map((user) => (user.id === userId ? { ...user, friend_status: newStatus } : user))
		);
	};

	const removeUserFromList = (userId: number) => {
		setUsers((prev) => prev.filter((user) => user.id !== userId));
	};

	const values = {
		users,
		setUsers,
		page,
		setPage,
		searchValue,
		setSearchValue,
		onlineUsers,
		updateUsersList,
		updateUserStatus,
		removeUserFromList,
	};

	return <UsersBlockContext.Provider value={ values }>{ children }</UsersBlockContext.Provider>;
};

export const useUsersBlockContext = (usersApiData?: User[] | null) => {
	const context = useContext(UsersBlockContext);
	if (!context) throw new Error("useUsersBlockContext must be used within a UsersBlockProvider");

	const { users, updateUsersList, page, searchValue } = context;

	const [ usersCache, setUsersCache ] = useState<User[]>(users);
	const [ prevPage, setPrevPage ] = useState(page);
	const [ prevSearchValue, setPrevSearchValue ] = useState(searchValue);

	useEffect(() => {
		// Ініціалізація списку при першому завантаженні
		if (usersApiData && users.length === 0) {
			updateUsersList(usersApiData, true);
		}
	}, [ usersApiData ]);

	useEffect(() => {
		if (usersApiData) {
			// Якщо змінився пошуковий запит
			if (searchValue !== prevSearchValue) {
				setPrevSearchValue(searchValue);

				if (searchValue) {
					// Якщо є результати, оновлюємо кеш
					if (usersApiData.length > 0) {
						setUsersCache(users);
					}
					updateUsersList(usersApiData, true); // Замінюємо список на результати пошуку
				} else {
					// Відновлення початкового списку з кешу
					updateUsersList(usersCache, true);
				}
			}

			// Якщо змінилась сторінка (підвантажуємо нову сторінку)
			if (page !== prevPage) {
				setPrevPage(page);
				updateUsersList(usersApiData, false); // Додаємо нові користувачі
			}
		}
	}, [ usersApiData, page, searchValue ]);

	return context;
};