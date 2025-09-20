import { paths } from "@/paths";
import { Navigate } from "react-router";

export function CatchAll() {
	return (
		<>
			<Navigate to={paths.home.path} replace />
		</>
	);
}
