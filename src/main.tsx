import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { QueryProvider } from "./lib/tanstack-query";
import { router } from "./router";
import "./global.css";
import "./env.ts";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<QueryProvider>
			<RouterProvider router={router} />
		</QueryProvider>
	</StrictMode>,
);
