type DisabledUrlsRedirect = {
	auth: string[]
	protected: string[]
}

export const disabledUrlsRedirect: DisabledUrlsRedirect = {
	auth: [ "/sign-in", "/sign-up" ],
	protected: [
		"/posts",
		"/chat",
		"/friends",
		"/users",
		"/profile"
	]
}