import { FC } from "react"
import { AtSign, BriefcaseBusiness, Cake, MapPin, Phone } from "lucide-react"
import { clsx } from "clsx"

const Item = ({ iconKey, value }: Record<string, string>) => {
	const iconMap: Record<string, FC<{ className?: string }>> = {
		email: AtSign,
		phone: Phone,
		work: BriefcaseBusiness,
		birthday: Cake,
		location: MapPin
	};

	const Icon = iconMap[iconKey];

	return (
		<div className="flex items-center gap-2">
			<dt>{ Icon && <Icon className="w-[18px]" /> }</dt>
			<dd
				className={ clsx({
					"text-gray-500": !value
				}) }
			>{ value || "There is no information" }
			</dd>
		</div>
	);
};

type Props = {
	data: Record<string, string>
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