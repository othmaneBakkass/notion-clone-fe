import { ErrorBoundary } from "@components/layouts/base/error.tsx";
import { lazy } from "react";
import { createBrowserRouter } from "react-router";
import { paths } from "./paths";

const PageFallBack = lazy(() =>
	import("@components/layouts/base/fallback.tsx").then((m) => ({
		default: m.Fallback,
	})),
);

export const router = createBrowserRouter([
	{
		path: paths.base.path,
		ErrorBoundary: ErrorBoundary,
		id: paths.base.id,
		lazy: {
			ErrorBoundary: async () =>
				(await import("@components/layouts/base/error.tsx")).ErrorBoundary,
		},
		HydrateFallback: PageFallBack,
		children: [
			{
				path: paths.home.path,
				id: paths.home.id,
				lazy: {
					Component: async () =>
						(await import("./components/home/page.tsx")).HomePage,
				},
			},
			{
				path: paths.document.path,
				id: paths.document.id,
				lazy: {
					Component: async () =>
						(await import("./components/document/page.tsx")).DocumentPage,
				},
			},
		],
	},
	{
		path: paths.signIn.path,
		id: paths.signIn.id,
		HydrateFallback: PageFallBack,
		ErrorBoundary: ErrorBoundary,
		lazy: {
			Component: async () =>
				(await import("./components/sign-in/page.tsx")).SignInPage,
		},
	},
	{
		path: paths.signUp.path,
		id: paths.signUp.id,
		HydrateFallback: PageFallBack,
		ErrorBoundary: ErrorBoundary,
		lazy: {
			Component: async () =>
				(await import("./components/sign-up/page.tsx")).SignUpPage,
		},
	},
	{
		path: paths.catchAll.path,
		id: paths.catchAll.id,
		lazy: {
			Component: async () =>
				(await import("@components/layouts/base/catch-all.tsx")).CatchAll,
		},
	},
]);
