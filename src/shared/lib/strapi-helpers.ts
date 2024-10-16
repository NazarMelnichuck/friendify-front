export const getStrapiMediaURL = (path = "") => {
	return `${ process.env.NEXT_PUBLIC_STATIC_URL || "http://localhost:1337" }${ path }`;
}

export const getStrapiMedia = (url: string | null) => {
	if (url == null) {
		return null;
	}

	if (url.startsWith("http") || url.startsWith("//")) {
		return url;
	}

	return `${ getStrapiMediaURL() }${ url }`;
}
