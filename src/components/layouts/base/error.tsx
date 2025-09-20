import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@ui/card";
import { isRouteErrorResponse, useRouteError } from "react-router";

export function ErrorBoundary() {
	const error = useRouteError();
	let msg: string = "Unknown Error Has Occurred. please try again later.";
	let title: string = "Unexpected Error:";

	if (error instanceof Error) {
		msg = error.message;
	} else if (isRouteErrorResponse(error)) {
		title = error.statusText;
		if (typeof error.data === "string") msg = error.data;
	} else {
		console.error(error);
	}

	return (
		<main className="min-h-dvh h-full w-full grid grid-cols-1 grid-rows-1 justify-items-center justify-center items-center">
			<Card className="min-w-56 max-w-[min(calc(100%-48px),512px)] ">
				<CardHeader className="justify-start">
					<CardTitle className="capitalize mx-auto font-body">
						{title}
					</CardTitle>
				</CardHeader>
				<CardContent>
					<CardDescription>{msg}</CardDescription>
				</CardContent>
			</Card>
		</main>
	);
}
