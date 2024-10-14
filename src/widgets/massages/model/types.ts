export type messageDTO = {
    id: string
    name: string
    image: string
    messages: messageItemDTO[]
}

export type messageItemDTO = {
    id: string
    text: string
    isSelf: boolean
}