import { useState } from "react";
import { HeadContent, Link, Scripts, createFileRoute, createRootRoute, createRouter, lazyRouteComponent, useLocation } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/styles.css?url
var styles_default = "/assets/styles-DBtWWkLc.css";
//#endregion
//#region src/routes/__root.tsx
var Route$3 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "TanStack Start Starter" }
		],
		links: [{
			rel: "stylesheet",
			href: styles_default
		}]
	}),
	shellComponent: RootDocument
});
function RootDocument({ children }) {
	const [isOpen, setIsOpen] = useState(false);
	const location = useLocation();
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		children: [/* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }), /* @__PURE__ */ jsxs("body", { children: [
			/* @__PURE__ */ jsx("nav", {
				"aria-label": "Main navigation",
				className: "bg-gradient-to-r from-black to-red-600 text-primary-foreground pt-2.5 pb-4 px-4 rounded-3xl sticky top-0 z-20 shadow-lg mt-2.5",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-7xl mx-auto flex items-center justify-between",
					children: [
						/* @__PURE__ */ jsx(Link, {
							to: "/",
							className: "text-2xl font-bold hover:underline focus-visible:underline",
							children: "Brand"
						}),
						/* @__PURE__ */ jsx("button", {
							className: "sm:hidden flex items-center p-2 rounded hover:bg-primary/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
							"aria-label": "Toggle menu",
							"aria-expanded": isOpen,
							onClick: () => setIsOpen(!isOpen),
							children: "☰"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: `flex flex-col sm:flex-row gap-4 ${isOpen ? "block" : "hidden"} sm:flex`,
							children: [
								/* @__PURE__ */ jsx(Link, {
									to: "/",
									className: `text-lg hover:underline focus-visible:underline ${location.pathname === "/" ? "font-medium underline" : ""}`,
									children: "Home"
								}),
								/* @__PURE__ */ jsx(Link, {
									to: "/dashboard",
									className: `text-lg hover:underline focus-visible:underline ${location.pathname === "/dashboard" ? "font-medium underline" : ""}`,
									children: "Dashboard"
								}),
								/* @__PURE__ */ jsx(Link, {
									to: "/profile",
									className: `text-lg hover:underline focus-visible:underline ${location.pathname === "/profile" ? "font-medium underline" : ""}`,
									children: "Perfil"
								})
							]
						})
					]
				})
			}),
			children,
			/* @__PURE__ */ jsx(Scripts, {})
		] })]
	});
}
//#endregion
//#region src/routes/profile.tsx
var $$splitComponentImporter$2 = () => import("./profile-DF_Izs1J.js");
var Route$2 = createFileRoute("/profile")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
//#endregion
//#region src/routes/dashboard.tsx
var $$splitComponentImporter$1 = () => import("./dashboard-CL7EgGqo.js");
var Route$1 = createFileRoute("/dashboard")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
//#endregion
//#region src/routes/index.tsx
var $$splitComponentImporter = () => import("./routes-Co9Od8gn.js");
var Route = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
//#endregion
//#region src/routeTree.gen.ts
var ProfileRoute = Route$2.update({
	id: "/profile",
	path: "/profile",
	getParentRoute: () => Route$3
});
var DashboardRoute = Route$1.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => Route$3
});
var rootRouteChildren = {
	IndexRoute: Route.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$3
	}),
	DashboardRoute,
	ProfileRoute
};
var routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
//#endregion
//#region src/router.tsx
function getRouter() {
	return createRouter({
		routeTree,
		scrollRestoration: true,
		defaultPreload: "intent",
		defaultPreloadStaleTime: 0
	});
}
//#endregion
export { getRouter };
