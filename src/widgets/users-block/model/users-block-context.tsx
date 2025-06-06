import { createContext, Dispatch, FC, ReactNode, SetStateAction, useContext, useEffect, useMemo, useState } from "react"
import { FriendStatus, User } from "../../../../global"
import { useSearchParams } from "next/navigation"
import { useOnlineUsersStore } from "@/shared/stores/use-online-users-store"
import { useNotificationsStore } from "@/shared/stores"
import { FriendStatusValue } from "@/feature/friendship-button/model/type"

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

	const { users: onlineUsers } = useOnlineUsersStore()
	const { friends } = useNotificationsStore()

	useEffect(() => {
		setUsers((prev) => {
			return prev.map((user) => {
				const relation = friends.friendRelationsData.find(r => r.user_id === user.id);
				return relation ? { ...user, friend_status: relation } : user;
			});
		});
	}, [ friends.friendRelationsData ])

	const updateUsersList = (usersData: User[], replace = false) => {
		setUsers((prev) => {
			if (replace) return usersData;

			const usersMap = new Map(prev.map((user) => [ user.id, user ]));
			usersData.forEach((user) => usersMap.set(user.id, user));
			return Array.from(usersMap.values());
		});
	};

	const updateUserStatus = (userId: number, newStatus: FriendStatus) => {
		const user = users.find((user) => user.id === userId);

		if (
			user?.friend_status.status !== FriendStatusValue.FRIEND &&
			(newStatus.status === FriendStatusValue.FRIEND || newStatus.status === FriendStatusValue.NOT_FRIEND)) {
			if (user?.friend_status) {
				friends.setFriendRequestRelation({
					...newStatus,
					user_id: userId,
				})
			}
		}

		setUsers((prev) =>
			prev.map((user) => (user.id === userId ? { ...user, friend_status: newStatus } : user))
		);
	};

	const removeUserFromList = (userId: number) => {
		setUsers((prev) => prev.filter((user) => user.id !== userId));
	};

	const values = useMemo(() => ({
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
	}), [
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
	])

	return <UsersBlockContext.Provider value={ values }>{ children }</UsersBlockContext.Provider>;
};

export const useUsersBlockContext = (usersApiData?: User[] | null) => {
	const context = useContext(UsersBlockContext);

	if (!context) {
		throw new Error("useUsersBlockContext must be used within a UsersBlockProvider");
	}

	const { users, setUsers, updateUsersList, page, searchValue } = context;

	const [ usersCache, setUsersCache ] = useState<User[]>(users);
	const [ prevPage, setPrevPage ] = useState(page);
	const [ prevSearchValue, setPrevSearchValue ] = useState(searchValue);

	useEffect(() => {
		if (!users.length && usersApiData) {
			updateUsersList(usersApiData, true);
		}
	}, [ usersApiData ])

	useEffect(() => {
		// If search value changed, we save cache data and clear users list for non-rendering old data
		if (!usersCache.length) setUsersCache(users);
		setUsers([])
	}, [ searchValue ])

	useEffect(() => {
		if (usersApiData) {
			// If search value changed
			if (searchValue !== prevSearchValue) {
				setPrevSearchValue(searchValue);

				if (searchValue) {
					updateUsersList(usersApiData, true); // Change data to new search value
				} else {
					if (usersCache.length) {
						// If we have cache data, we use it
						updateUsersList(usersCache, true);
					} else {
						// If we don't have cache data, we use new data
						updateUsersList(usersApiData, true);
					}
				}
			}

			// If page changed
			if (page !== prevPage) {
				setPrevPage(page);
				updateUsersList(usersApiData, false); // Додаємо нові користувачі
			}
		}
	}, [ usersApiData, page, searchValue ]);

	return context;
};