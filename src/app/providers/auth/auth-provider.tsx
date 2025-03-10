"use client"

import { createContext, FC, ReactNode, useContext, useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useUserStore } from "@/shared"
import { useGetMeApi } from "@/app/providers/auth/api/use-get-me-api"
import { useGetOnlineUsersWs } from "@/app/providers/auth/api/use-get-online-users-ws"
import { disabledUrlsRedirect } from "@/app/providers/auth/config/disabled-urls-redirect"
import { UserState } from "@/shared/stores/use-user-state"
import { useQueryClient } from "react-query"
import { ErrorResponse } from "@/shared/api/types"
import { userSession } from "@/app/providers/auth/model/user-session"

type Props = {
	children: ReactNode
};

type AuthContextType = {
	isAuth: boolean;
	login: (token: string, user: Partial<UserState>) => void;
	logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: FC<Props> = ({ children }) => {
	const [ initialized, setInitialized ] = useState(false);
	const [ isAuth, setIsAuth ] = useState(false);

	const { setUser, setToken, clearUser } = useUserStore();
	const { data: me, isLoading, isSuccess } = useGetMeApi();

	const pathname = usePathname()
	const { replace } = useRouter();

	const queryClient = useQueryClient();

	useGetOnlineUsersWs({ isAuth });

	// Відновлення стану авторизації при завантаженні
	useEffect(() => {
		const token = userSession.get();
		if (token) {
			setToken(token);
			setIsAuth(true);
		} else {
			setIsAuth(false);
		}
		setInitialized(true);
	}, []);

	// Обробка помилок API
	useEffect(() => {
		queryClient.getQueryCache().subscribe((event) => {
			if (event?.query.state.status === "error") {
				const error = event.query.state.error as ErrorResponse;

				if (error.status === 401) {
					logout();
				}
			}
		});
	}, [ queryClient ]);

	// Якщо користувач авторизований, редирект на головну зі сторінок авторизації
	useEffect(() => {
		if (initialized && isAuth && disabledUrlsRedirect.auth.some(route => pathname.includes(route))) {
			replace("/posts");
		}
	}, [ initialized, isAuth, pathname ]);

	// Якщо API повертає успішну авторизацію, логін користувача
	useEffect(() => {
		if (isSuccess && me) {
			login(me.token, me.data);


		} else if (!isLoading && !isAuth) {
			logout();
		}
	}, [ isSuccess, me, isLoading ]);

	const login = (token: string, user: Partial<UserState>) => {
		userSession.set(token);
		setToken(token);
		setUser(user);
		setIsAuth(true);
	};

	const logout = () => {
		userSession.remove()
		clearUser();
		setIsAuth(false);
		replace("/sign-in");
	};

	// const renderChildren = () => {
	// 	// Перевірка, чи сторінка є закритою
	// 	const isRestrictedPage = disabledUrlsRedirect.protected.some((url) =>
	// 		pathname.startsWith(url)
	// 	);
	//
	// 	// Якщо не ініціалізовано, завантажується, або на закритій сторінці без авторизації
	// 	if (!initialized || isLoading || (isRestrictedPage && !isAuth)) {
	// 		return <div className="loading-placeholder">test</div>; // Можна замінити на Spinner або індикатор завантаження
	// 	}
	//
	// 	return <>{ children }</>;
	// };

	return (
		<AuthContext.Provider value={{ isAuth, login, logout }}>
			{ children }
		</AuthContext.Provider>
	);
}

export const useAuth = () => {
	const context = useContext(AuthContext)

	if (!context) {
		throw new Error("useAuth must be used within a AuthContextProvider");
	}

	return context;
}