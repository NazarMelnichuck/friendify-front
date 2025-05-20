import React from "react"
import { Metadata } from "next"
import { PostInner } from "./post-inner"

export const metadata: Metadata = {
	title: "Friendify | Posts",
}

export default function Home() {
	return (
		<PostInner />
	)
}
