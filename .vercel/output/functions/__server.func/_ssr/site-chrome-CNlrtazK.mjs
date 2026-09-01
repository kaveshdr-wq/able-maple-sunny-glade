import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, v as Link, y as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { i as signOut, t as authClient } from "./client-B40BzJxt.mjs";
import { a as authMiddleware, n as DOCTOR } from "./clinic-WDVtwV7J.mjs";
import { n as useI18n } from "./router-FoKOy1jh.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-chrome-CNlrtazK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	const { data, isPending } = authClient.useSession();
	const user = data?.user;
	return {
		user: user ? {
			id: user.id,
			displayName: user.name ?? null,
			primaryEmail: user.email ?? null,
			profileImageUrl: user.image ?? null,
			isDevFallback: false
		} : null,
		isPending
	};
}
/**
* Convenience view of `useCurrentUserState().user` for display (e.g.
* `user?.displayName ?? "Guest"`). NOTE: `null` means *loading OR signed out* —
* for redirects/guards use `useCurrentUserState()` and check `isPending`.
*/
function useCurrentUser() {
	return useCurrentUserState().user;
}
/**
* Auth state components — plain wrappers around `useCurrentUserState()`.
*
* With auth on, visitors are signed out until they authenticate — in the sandbox
* live preview too, which does real sign-in. The shared dev user appears only
* when auth is disabled (`VITE_AUTH_ENABLED=false`, the shipped default).
* While the session is still resolving, gates that care about signed-out state
* render nothing so there's no signed-out flash on hard reload.
*/
/** Where `RedirectToSignIn` sends signed-out visitors. Create this route. */
var SIGN_IN_PATH = "/login";
/** Render children only when a user is present (real session, or the disabled-auth dev user). */
function SignedIn({ children }) {
	const { user } = useCurrentUserState();
	return user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children }) : null;
}
/**
* Render children only once we KNOW the visitor is signed out (`isPending` has
* cleared and there is no user). Hidden while the session is still loading.
*/
function SignedOut({ children }) {
	const { user, isPending } = useCurrentUserState();
	if (isPending || user) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
/**
* Client-side redirect to the sign-in route (TanStack `<Navigate>` — NOT a full
* `window.location` reload). A hard navigation re-bootstraps the SPA and re-runs
* session loading, which feels like a second "Loading…" on /login.
*
* Guard routes by waiting out `isPending` first (see `use-current-user`), then
* render this.
*/
function RedirectToSignIn({ to = SIGN_IN_PATH }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to });
}
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of).
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-white/20",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var KL_TZ = "Asia/Kuala_Lumpur";
function formatKlDateTime(iso, lang = "en") {
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return "—";
	return new Intl.DateTimeFormat(lang === "ms" ? "ms-MY" : "en-GB", {
		timeZone: KL_TZ,
		weekday: "short",
		day: "2-digit",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		hour12: false
	}).format(d);
}
function initials(name) {
	return (name || "K").trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("") || "K";
}
function formatBytes(bytes) {
	if (!bytes) return "0 B";
	const k = 1024;
	const sizes = [
		"B",
		"KB",
		"MB"
	];
	const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1);
	return `${(bytes / k ** i).toFixed(1)} ${sizes[i]}`;
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors duration-150 transition-transform disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40", {
	variants: {
		variant: {
			primary: "bg-primary text-primary-fg hover:bg-primary/90",
			outline: "border border-line bg-surface text-ink hover:bg-soft",
			ghost: "text-muted hover:text-ink hover:bg-soft",
			danger: "bg-danger text-primary-fg hover:bg-danger/90",
			soft: "bg-soft text-ink hover:bg-line/60"
		},
		size: {
			sm: "h-9 px-3.5 text-xs rounded-full",
			md: "h-11 px-5 text-sm rounded-full",
			lg: "h-12 px-6 text-sm rounded-full",
			icon: "size-10 rounded-full"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, asChild, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
function Input({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		className: cn("h-11 w-full rounded-md border border-line bg-surface px-3.5 text-sm text-ink placeholder:text-muted/80", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35", className),
		...props
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: cn("mb-1.5 block text-xs font-medium tracking-wide text-muted", className),
		...props
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getClinicHours = createServerFn({ method: "GET" }).handler(createSsrRpc("6b29faee22cb99840b37b7b0e6d5a753881100a673c85f89e380dfe7ba075b9f"));
var searchPubmed = createServerFn({ method: "POST" }).validator((query) => query.trim()).handler(createSsrRpc("4f4ecdaf421a1728d16ac25ba1737b8f3077a482549208c3a18ec4631a57e5ef"));
var getMe = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("838372842553dd9836b99bbae7abd53096d5a2d7e3c4b583b484eebd3f5587fe"));
var claimClinician = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("da843bc079a40b0cf9b6f60d5aed527b3d9050a727ce86c76bcf1a1ca559f1ff"));
var updateProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("fa5bd18249aca311fb2172aea086d71a0d81cd5af6ea3e635a935cba6dceeadc"));
var getStats = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("dce42ec8fe8f27d79ebacf73a8abce6648c9c6000e6abb07c23b90ed4d49d8a3"));
var listAppointments = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("9caaf5ad69636df33eae902219685e0464c379554e27c440db716a1adc6670df"));
var listOpenSlots = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("cf2726ffdd80ec98f63b7c721bd64d5e8fe2700860652fe0f2d71b9c212e9021"));
var bookAppointment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("3a17c74c340418d75886313cabd377b9a00655be024875fc82222279493716f9"));
var setAppointmentStatus = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("d5cbf03ba77f41890330ea46793ed6a49cb3457f18adf69ee8bab7a3f4f94ea5"));
var deleteAppointment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => id).handler(createSsrRpc("4017b8cd2ed7eb109700277166ec57572b51416ff73b59656f46de17aff73db6"));
var saveNotes = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("8b8c01f9034320d0c3443b6e92169d564f4c1327d8e940a3a5b050fd16cb0cad"));
var listPatients = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("36a2caf1d9529a7b760cf6667f118fb7167df72b92edef6db1b1d5828abc9f0d"));
var listAvailability = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("f79349997d5993f142603d65d244c2bc28fd6131b415c8a81d5a65cd9b996ce5"));
var addAvailability = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("e29dc6377ba55436151bc572057cf45d7bb79ae71367eaabf0811e07112eff13"));
var removeAvailability = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((slotId) => slotId).handler(createSsrRpc("cab8ae913673fe68442b72576795463816fe63e2b5915b017b00c45855319204"));
var uploadFile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("2d500c1f164784c75b01927c266caef123b232f89d36406f791d1e11318cfbf7"));
var getFile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((fileId) => fileId).handler(createSsrRpc("845e27f7fea2a3459016b5b1177acf5bec7e80aa9b6f2a5f196eae785ac9eb2d"));
var deleteFile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((fileId) => fileId).handler(createSsrRpc("b83a3d1f4a1506c920677aaf90c60d54954eba846c060ca8dc3c3299c02c2718"));
var listLibrary = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("7ef0489fdcbb55dc3bcd1f7e6467745609576f84cc27caa3edb4dbb1a89a0563"));
var saveArticle = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("3afd05dc91b0f9d32b6ce04e3ac07eabe9f746a69c1e9a736eda3180ee4034c1"));
var updateArticleNote = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("b3864ad6a259d902113ec83babbdd1ff340478a64df3fa05a2baf8bceab9dea4"));
var deleteArticle = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((articleId) => articleId).handler(createSsrRpc("7482e4bf6417048f355881981f3e059c7bacf7a9eb4bd325f731da6d41efc82d"));
var recordDocument = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("c92b87e551ff18558feab24996f2eaa87265403e201147026bea95de12bc78b9"));
function Mark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 36 36",
		className: cn("size-9", className),
		"aria-hidden": true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			width: "36",
			height: "36",
			rx: "10",
			className: "fill-primary"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M11 25.5V10.5h3.2l5.1 8.6 1.7-2.7V10.5H24v15h-3.2l-5.2-8.8-1.6 2.6v6.2H11z",
			className: "fill-primary-fg"
		})]
	});
}
function LangToggle() {
	const { lang, setLang } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "inline-flex overflow-hidden rounded-full border border-line text-[11px] font-semibold",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: cn("px-2.5 py-1.5 transition-colors", lang === "en" ? "bg-primary text-primary-fg" : "text-muted hover:text-ink"),
			onClick: () => setLang("en"),
			children: "EN"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: cn("px-2.5 py-1.5 transition-colors", lang === "ms" ? "bg-primary text-primary-fg" : "text-muted hover:text-ink"),
			onClick: () => setLang("ms"),
			children: "BM"
		})]
	});
}
function EmergencyStrip() {
	const { t } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-ink text-primary-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-[11px] tracking-wide sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-primary-fg/80",
				children: DOCTOR.place
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "tel:999",
				className: "font-medium hover:text-surface",
				children: t("emergency")
			})]
		})
	});
}
function SiteHeader({ solid = false }) {
	const { t } = useI18n();
	const { user, isPending } = useCurrentUserState();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: solid ? "sticky top-0 z-40 border-b border-line bg-surface" : "sticky top-0 z-40 border-b border-line/70 bg-surface/80 backdrop-blur-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "flex min-w-0 items-center gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-8 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display block text-[17px] leading-none font-semibold tracking-tight",
						children: "KaveshMed"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 block truncate text-[11px] text-muted",
						children: t("brand_sub")
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex items-center gap-1 sm:gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/#tools",
						className: "hidden text-sm text-muted hover:text-ink sm:inline",
						children: t("nav_hub")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangToggle, {}),
					isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-20 animate-pulse rounded-full bg-soft" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SignedOut, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						className: "hidden sm:inline-flex",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							children: t("btn_signin")
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							children: t("hero_cta")
						})
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SignedIn, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/clinic",
							children: t("btn_clinic")
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})] })] }),
					user ? null : null
				]
			})]
		})
	});
}
function SiteFooter() {
	const { t } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-line bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-7" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg font-semibold",
						children: "KaveshMed"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						DOCTOR.fullName,
						" · MMC ",
						DOCTOR.mmcNo
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: t("footer_addr")
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sm:text-right",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-[0.18em] text-primary uppercase",
					children: t("practice_note")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "tel:999",
					className: "mt-2 inline-block text-sm font-medium text-ink underline-offset-4 hover:underline",
					children: t("emergency")
				})]
			})]
		})
	});
}
//#endregion
export { saveNotes as A, listAvailability as C, recordDocument as D, listPatients as E, uploadFile as F, useCurrentUserState as I, setAppointmentStatus as M, updateArticleNote as N, removeAvailability as O, updateProfile as P, listAppointments as S, listOpenSlots as T, getClinicHours as _, RedirectToSignIn as a, getStats as b, addAvailability as c, cn as d, deleteAppointment as f, formatKlDateTime as g, formatBytes as h, Label as i, searchPubmed as j, saveArticle as k, bookAppointment as l, deleteFile as m, EmergencyStrip as n, SiteFooter as o, deleteArticle as p, Input as r, SiteHeader as s, Button as t, claimClinician as u, getFile as v, listLibrary as w, initials as x, getMe as y };
