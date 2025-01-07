import { Message } from "@/widgets/massages/api/use-get-messages-api"

export const compareMessageDate = (prev: Message | null, current: Message) => {
	// Якщо попереднього повідомлення немає, виводимо дату поточного
	if (!prev) {
		return new Date(current.created_at).toLocaleDateString()
	}

	// Форматування дати
	const datePrev = new Date(prev.created_at).toLocaleDateString()
	const dateCurrent = new Date(current.created_at).toLocaleDateString()

	// Повертаємо дату, якщо вона змінилася
	if (datePrev !== dateCurrent) {
		return dateCurrent
	}

	// Повертаємо пустий рядок, якщо дати однакові
	return ""
}
