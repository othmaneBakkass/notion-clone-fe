import { createBrowserRouter } from "react-router";
import { paths } from "./paths";
import { lazy } from "react";

const PageFallBack = lazy(() =>
	import("@components/layouts/base/fallback.tsx").then((m) => ({
		default: m.Fallback,
	}))
);

export const router = createBrowserRouter([
	{
		path: paths.home.path,
		id: paths.home.id,
		lazy: {
			Component: async () =>
				(await import("./components/home/page.tsx")).HomePage,
		},
		HydrateFallback: PageFallBack,
	},
	{
		path: paths.signIn.path,
		id: paths.signIn.id,
	},
	{
		path: paths.signUp.path,
		id: paths.signUp.id,
	},
	{
		path: paths.document.path,
		id: paths.document.id,
	},
]);
