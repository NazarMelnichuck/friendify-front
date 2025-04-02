import { createTheme } from "@mantine/core"
import components from "@/app/providers/theme/components"

export const mantineThemeOverride = createTheme({
	cursorType: "pointer",
	components: components
});