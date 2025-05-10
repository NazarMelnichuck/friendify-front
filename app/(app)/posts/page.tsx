import React from "react"
import { PostsWidget } from "@/widgets/posts-widget"
import { Metadata } from "next"

export const metadata: Metadata = {
	title: "Friendify | Posts",
}

export default function Home() {
	return (
		<PostsWidget />
	)
}
