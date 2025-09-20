export const paths = {
	base: {
		path: "/",
		id: "base",
	},
	home: {
		path: "/",
		id: "home",
	},
	signIn: {
		path: "/sign-in",
		id: "sign-in",
	},
	signUp: {
		path: "/sign-up",
		id: "sign-up",
	},
	document: {
		path: "/doc/:name",
		id: "document.name",
	},
	catchAll: {
		path: "*",
		id: "catchAll",
	},
} as const;
