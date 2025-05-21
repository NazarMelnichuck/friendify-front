export async function getMessages(locale: string) {
	return (await import(`./${locale}.json`)).default;
}