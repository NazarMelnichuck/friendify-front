import React from "react"
import { Metadata } from "next"
import { PostInner } from "./post-inner"
import { getTranslations } from "next-intl/server"

export const metadata: Metadata = {
	title: "Friendify | Posts",
}

export default async function Home() {
	const t = await getTranslations("Test");
	console.log("[Header] translated value:", t("test"));

	return (
		<div>
			<span className="ml-4">{ t("test") }</span>
			<PostInner />
		</div>
	)
}
