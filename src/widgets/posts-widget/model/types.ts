import { Meta, User } from "../../../../global"

export type Post = {
	id: number,
	user: User
	images: string[]
	content: string
	likes: number
	liked: boolean
	created_at: string
}

export type GetPostsResponse = {
	data: Post[]
	meta: Meta
}