import { FC } from "react"
import { AtSign, BriefcaseBusiness, Cake, MapPin, Phone } from "lucide-react"
import { clsx } from "clsx"
import { useTranslations } from "next-intl"

const Item = ({ iconKey, value }: { iconKey: string, value: string | null }) => {
	const t = useTranslations("Profile")

	const iconMap: Record<string, FC<{ className?: string }>> = {
		email: AtSign,
		phone: Phone,
		work: BriefcaseBusiness,
		birthday: Cake,
		location: MapPin
	};

	const Icon = iconMap[iconKey];

	if (iconKey === "birthday") {
		value = new Date(value!).toLocaleDateString("uk-UA");
	}

	return (
		<div className="flex items-center gap-2">
			<dt>{ Icon && <Icon className="w-[18px]" /> }</dt>
			<dd
				className={ clsx({
					"text-gray-500": !value
				}) }
			>
				{ value || t("noInfo") }
			</dd>
		</div>
	);
};

type Props = {
	data: Record<string, string | null>
	className?: string
};

export const Info: FC<Props> = ({ data, className }) => {
	return (
		<dl className={ className }>
			{ Object.entries(data).map(([ key, value ]) => (
				<Item
					iconKey={ key }
					value={ value }
					key={ key }
				/>
			)) }
		</dl>
	);
};