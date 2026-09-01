import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as useNavigate, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as signIn, t as authClient } from "./client-B40BzJxt.mjs";
import { t as GROK_PROVIDERS } from "./server-BXTN2a52.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useI18n } from "./router-FoKOy1jh.mjs";
import { I as useCurrentUserState, i as Label, n as EmergencyStrip, o as SiteFooter, r as Input, s as SiteHeader, t as Button, u as claimClinician } from "./site-chrome-CNlrtazK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-BV2NlZIC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Login() {
	const { t } = useI18n();
	const { user, isPending } = useCurrentUserState();
	const navigate = useNavigate();
	const [mode, setMode] = (0, import_react.useState)("in");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [claim, setClaim] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!isPending && user) navigate({ to: "/clinic" });
	}, [
		user,
		isPending,
		navigate
	]);
	async function afterAuth() {
		if (claim) try {
			await claimClinician();
			toast.success(t("toast_claimed"));
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Could not claim practice");
		}
		await navigate({ to: "/clinic" });
	}
	async function onSubmit(e) {
		e.preventDefault();
		setError("");
		if (!email || !password || mode === "up" && !name) {
			setError(t("auth_fill"));
			return;
		}
		setBusy(true);
		try {
			if (mode === "up") {
				const { error: err } = await authClient.signUp.email({
					email,
					password,
					name
				});
				if (err) throw new Error(err.message);
				toast.success(t("toast_created"));
				const signed = await authClient.signIn.email({
					email,
					password
				});
				if (signed.error) throw new Error(signed.error.message);
				await afterAuth();
			} else {
				const signed = await authClient.signIn.email({
					email,
					password
				});
				if (signed.error) throw new Error(signed.error.message);
				toast.success(t("toast_welcome"));
				await afterAuth();
			}
		} catch (err) {
			setError(err instanceof Error ? err.message : "Sign-in failed");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-canvas",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmergencyStrip, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/consulting-room.jpg",
						alt: "",
						className: "aspect-4/5 w-full rounded-xl object-cover"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto w-full max-w-md rounded-xl border border-line bg-surface p-6 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "text-xs text-muted hover:text-ink",
							children: ["← ", t("auth_back")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 font-display text-3xl",
							children: mode === "in" ? t("auth_title_in") : t("auth_title_up")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: t("auth_sub")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "mt-6 space-y-3",
							onSubmit: (e) => void onSubmit(e),
							children: [
								mode === "up" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "name",
									children: t("auth_fullname")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "name",
									value: name,
									onChange: (e) => setName(e.target.value),
									autoComplete: "name"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "email",
									children: t("auth_email")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "email",
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									autoComplete: "email"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "password",
									children: t("auth_password")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "password",
									type: "password",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									autoComplete: mode === "up" ? "new-password" : "current-password"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-start gap-2 text-xs text-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										className: "mt-0.5",
										checked: claim,
										onChange: (e) => setClaim(e.target.checked)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-medium text-ink",
										children: t("auth_clinician")
									}), t("auth_clinician_hint")] })]
								}),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-danger",
									children: error
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "w-full",
									disabled: busy,
									children: mode === "in" ? t("auth_signin") : t("auth_signup_btn")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-center text-sm text-muted",
							children: [
								mode === "in" ? t("auth_no_account") : t("auth_have_account"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "font-medium text-primary",
									onClick: () => setMode(mode === "in" ? "up" : "in"),
									children: mode === "in" ? t("auth_signup_link") : t("auth_signin_link")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-3 text-center text-[11px] tracking-wide text-muted uppercase",
								children: t("auth_or")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: GROK_PROVIDERS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: "outline",
									className: "w-full",
									onClick: () => void signIn(p.providerId, { callbackURL: "/clinic" }),
									children: ["Continue with ", p.label]
								}, p.providerId))
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { Login as component };
