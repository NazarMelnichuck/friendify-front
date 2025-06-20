import type { MetadataRoute } from "next"
import { Meta, User } from "../../global"
import { serverAxios } from "@/shared"

export const dynamic = "force-dynamic"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const baseUrl = process.env.NEXT_PUBLIC_APP_URL

	// const profiles: User[] = [];
	// let page = 1;
	// let hasNext = true;
	//
	// while (hasNext) {
	// 	const res = await serverAxios<{
	// 		data: User[];
	// 		meta: Meta
	// 	}>("users", {
	// 		page: page,
	// 	});
	//
	// 	if (res) {
	// 		profiles.push(...res.data);
	// 		hasNext = res.meta.current_page < res.meta.last_page;
	// 		page = page + 1;
	// 	}
	// }
	//
	// const usersSiteMap = profiles.map((profile) => ({
	// 	url: `${baseUrl}/users/${profile.id}`,
	// 	lastModified: new Date().toISOString(),
	// 	priority: 0.8,
	// }));

	return [
		{
			url: `${baseUrl}/posts`,
			lastModified: new Date().toISOString(),
			priority: 1
		},
		{
			url: `${baseUrl}/friends`,
			lastModified: new Date().toISOString(),
			priority: 0.5
		},
		{
			url: `${baseUrl}/friends/requests`,
			lastModified: new Date().toISOString(),
			priority: 0.5
		},
		{
			url: `${baseUrl}/friends/invites`,
			lastModified: new Date().toISOString(),
			priority: 0.5
		},
		{
			url: `${baseUrl}/messages`,
			lastModified: new Date().toISOString(),
			priority: 0.4
		},
		{
			url: `${baseUrl}/profile`,
			lastModified: new Date().toISOString(),
			priority: 0.9
		},
		{
			url: `${baseUrl}/sign-in`,
			lastModified: new Date().toISOString(),
			priority: 0.7
		},
		{
			url: `${baseUrl}/sign-up`,
			lastModified: new Date().toISOString(),
			priority: 0.7
		},
		// ...usersSiteMap,
	]
}