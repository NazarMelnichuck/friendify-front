import { UsersList } from "@/widgets/users-list";

type Props = {};

export default function Users(props: Props) {
	return (
		<div className="bg-blue-200 p-4 h-dvh overflow-hidden">
			<UsersList />
		</div>
	);
};