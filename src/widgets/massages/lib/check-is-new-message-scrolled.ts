export const checkIsNewMessageScrolled = (container: HTMLDivElement | null) => {
	const newMessageLabel = document.getElementById("new_message_label");

	if (!newMessageLabel || !container) return false;

	const { top: labelTop, bottom: labelBottom } = newMessageLabel.getBoundingClientRect();
	const { top: containerTop, bottom: containerBottom } = container.getBoundingClientRect();

	// Якщо newMessageLabel видно в межах контейнера або знаходиться вище контейнера, повертаємо true
	if (labelTop >= containerTop && labelBottom <= containerBottom) {
		return true;
	}

	// Якщо newMessageLabel знаходиться знизу контейнера, повертаємо false
	if (labelBottom > containerBottom) {
		return false;
	}

	// Якщо newMessageLabel знаходиться вище контейнера, повертаємо true
	if (labelTop < containerTop) {
		return true;
	}

	// За замовчуванням повертаємо false
	return false;
};