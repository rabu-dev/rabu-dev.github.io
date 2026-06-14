import { a as CardTitle, i as CardHeader, n as Card, o as cn, r as CardContent, t as Button } from "./button-D88-qYZz.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/index.tsx?tsr-split=component
function Home() {
	return /* @__PURE__ */ jsxs("section", {
		role: "main",
		className: "flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-primary/5 to-background px-4 py-12",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "text-center max-w-3xl mb-12 space-y-6",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: cn("text-4xl font-bold tracking-tight sm:text-5xl"),
					children: "Bienvenido a la Demo Premium"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-lg text-muted-foreground",
					children: "Explora una interfaz limpia, moderna y altamente accesible."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col sm:flex-row justify-center gap-4",
					children: [/* @__PURE__ */ jsx(Button, {
						asChild: true,
						children: /* @__PURE__ */ jsx(Link, {
							to: "/dashboard",
							className: "px-6 py-3",
							children: "Ir al Dashboard"
						})
					}), /* @__PURE__ */ jsx(Button, {
						variant: "secondary",
						asChild: true,
						children: /* @__PURE__ */ jsx(Link, {
							to: "/profile",
							className: "px-6 py-3",
							children: "Ver Perfil"
						})
					})]
				})
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "grid w-full max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3",
			children: [
				1,
				2,
				3
			].map((i) => /* @__PURE__ */ jsxs(Card, {
				className: "shadow-sm hover:shadow-md transition-shadow",
				children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, { children: ["Característica ", i] }) }), /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Descripción breve de la característica número ",
						i,
						" que destaca su valor."
					]
				}) })]
			}, i))
		})]
	});
}
//#endregion
export { Home as component };
