export { Index } from "../app/providers"
export { routes } from "./lib/routes"

// Forms
export { CustomInput as Input } from "./ui/input/input"
export { Textarea } from "./ui/input/textarea"
export { FormInput } from "./ui/forms/form-input"
export { FormTextarea } from "./ui/forms/form-textarea"
export { FormFile } from "./ui/forms/form-file"
export { FormPhone } from "./ui/forms/form-phone"

// UI
export { Button } from "./ui/button"
export { MenuComponent } from "./ui/menu"
export { NavLink } from "./ui/nav-link"
export { EmptyMessage } from "./ui/empty-message"
export { UserImage } from "./ui/user-image"
export { CustomSkeleton as Skeleton } from "./ui/skeleton/ui/custom-skeleton"
export { ErrorLabel } from "./ui/error-label"

export { Block } from "./ui/block"
export { OnlineIndicator } from "./ui/online-indicator"
export { ImageSlider } from "./ui/image-slider/image-slider"
export { ViewportLimiter } from "./viewport-limiter"

// Hooks
export { useUserStore } from "@/shared/stores/use-user-state"
export { useSetFormErrors } from "./hooks/use-set-form-errors"
export { serverAxios } from "./api/server-axios"
export { useIsMyProfileLink } from "./hooks/use-is-my-profile-link"

// Types
export * from "./types/global"