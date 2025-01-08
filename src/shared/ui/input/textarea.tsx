import * as React from "react"
import styles from "@/shared/styles/ui/form.module.scss"
import { cn } from "../../lib/utils"

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
	({ className, ...props }, ref) => {
		return (
			<textarea
				className={ cn(
					"flex w-full bg-transparent px-3 py-2 " +
				    "text-sm shadow-sm bg-whitew placeholder:text-gray-500 focus-visible:outline-none 1" +
				    "focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ",
					className, styles.input, styles.wrapper
				) }
				ref={ ref }
				{ ...props }
			/>
		)
	}
)
Textarea.displayName = "Textarea"

export { Textarea }
