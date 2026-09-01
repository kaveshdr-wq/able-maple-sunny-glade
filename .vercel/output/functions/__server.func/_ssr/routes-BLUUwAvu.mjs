import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as RED_FLAGS, n as DOCTOR, r as HUB_TOPICS, t as DAYS } from "./clinic-WDVtwV7J.mjs";
import { D as ArrowRight, E as BookOpen, O as Apple, S as Clock3, T as Bug, _ as Leaf, a as TriangleAlert, b as Droplets, c as ShieldCheck, d as RotateCcw, h as MoonStar, l as Search, p as Phone, s as Stethoscope, u as Scale, v as Languages } from "../_libs/lucide-react.mjs";
import { n as useI18n } from "./router-FoKOy1jh.mjs";
import { _ as getClinicHours, d as cn, i as Label, j as searchPubmed, n as EmergencyStrip, o as SiteFooter, r as Input, s as SiteHeader, t as Button } from "./site-chrome-CNlrtazK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BLUUwAvu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CareNavigator() {
	const { t, lang } = useI18n();
	const [step, setStep] = (0, import_react.useState)(1);
	const [result, setResult] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "care",
		className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] font-semibold tracking-[0.2em] text-primary uppercase",
				children: t("care_kicker")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 max-w-xl text-3xl font-medium sm:text-4xl",
				children: t("care_title")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-xl text-muted",
				children: t("care_sub")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 rounded-xl border border-line bg-surface p-5 shadow-card sm:p-8",
				children: [
					step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xl",
							children: t("care_q1")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 grid gap-2 sm:grid-cols-2",
							children: RED_FLAGS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setResult("emergency");
									setStep(3);
								},
								className: "rounded-lg border border-line bg-canvas px-4 py-3.5 text-left text-sm transition-colors hover:border-danger/40 hover:bg-danger/5",
								children: lang === "ms" ? f.ms : f.en
							}, f.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => setStep(2),
								children: t("care_none")
							})
						})
					] }),
					step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-xl",
							children: t("care_q2")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: t("care_q2_hint")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-col gap-3 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => {
									setResult("person");
									setStep(3);
								},
								children: t("care_inperson")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => {
									setResult("ok");
									setStep(3);
								},
								children: t("care_virtual")
							})]
						})
					] }),
					step === 3 && result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: result === "emergency" ? "rounded-lg border border-danger/30 bg-danger/5 p-5" : result === "person" ? "rounded-lg border border-warn/30 bg-warn/5 p-5" : "rounded-lg border border-ok/30 bg-ok/5 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [result === "emergency" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-5 text-danger" }) : result === "person" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { className: "mt-0.5 size-5 text-warn" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stethoscope, { className: "mt-0.5 size-5 text-ok" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm leading-relaxed",
								children: result === "emergency" ? t("care_emergency") : result === "person" ? t("care_inperson_msg") : t("care_ok")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-wrap gap-2",
							children: [
								result === "emergency" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "danger",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "tel:999",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" }), t("care_call")]
									})
								}),
								result === "ok" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/login",
										children: t("care_book")
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									onClick: () => {
										setStep(1);
										setResult(null);
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" }), t("care_back")]
								})
							]
						})]
					})
				]
			})
		]
	});
}
var ICONS = {
	water: Droplets,
	bmi: Scale,
	dengue: Bug,
	fasting: MoonStar,
	microbiome: Leaf,
	nutrition: Apple,
	guidelines: BookOpen,
	research: Search
};
function HealthHub() {
	const { t } = useI18n();
	const [topic, setTopic] = (0, import_react.useState)("bmi");
	const topics = (0, import_react.useMemo)(() => HUB_TOPICS.map((h) => ({
		...h,
		title: t(h.id === "water" ? "hub_water" : h.id === "bmi" ? "hub_bmi" : h.id === "dengue" ? "hub_dengue" : h.id === "fasting" ? "hub_fasting" : h.id === "microbiome" ? "hub_micro" : h.id === "nutrition" ? "hub_nutrition" : h.id === "guidelines" ? "hub_guide" : "hub_research"),
		desc: t(h.id === "water" ? "hub_water_desc" : h.id === "bmi" ? "hub_bmi_desc" : h.id === "dengue" ? "hub_dengue_desc" : h.id === "fasting" ? "hub_fasting_desc" : h.id === "microbiome" ? "hub_micro_desc" : h.id === "nutrition" ? "hub_nutrition_desc" : h.id === "guidelines" ? "hub_guide_desc" : "hub_research_desc")
	})), [t]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "tools",
		className: "border-t border-line bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-semibold tracking-[0.2em] text-primary uppercase",
					children: t("hub_kicker")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 max-w-2xl text-3xl font-medium sm:text-4xl",
					children: t("hub_title")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-muted",
					children: t("hub_sub")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4",
					children: topics.map((h) => {
						const Icon = ICONS[h.id];
						const active = topic === h.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onMouseEnter: () => setTopic(h.id),
							onFocus: () => setTopic(h.id),
							onClick: () => setTopic(h.id),
							className: cn("rounded-lg border px-3 py-3 text-left transition-colors", active ? "border-primary bg-primary text-primary-fg" : "border-line bg-canvas hover:bg-soft"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm font-medium",
									children: h.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: cn("text-[11px]", active ? "text-primary-fg/75" : "text-muted"),
									children: h.desc
								})
							]
						}, h.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 rounded-xl border border-line bg-canvas p-5 sm:p-7",
					children: [
						topic === "water" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaterPanel, {}),
						topic === "bmi" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BmiPanel, {}),
						topic === "dengue" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DenguePanel, {}),
						topic === "fasting" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FastingPanel, {}),
						topic === "microbiome" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoPanel, { yt: "dA_LdHNcXYI" }),
						topic === "nutrition" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NutritionPanel, {}),
						topic === "guidelines" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GuidelinesPanel, {}),
						topic === "research" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PubmedPanel, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-xs text-muted",
							children: t("hub_edu")
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-primary px-6 py-6 text-primary-fg sm:flex-row sm:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl",
						children: t("hub_cta")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "bg-surface text-ink hover:bg-canvas",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							children: t("hub_cta_btn")
						})
					})]
				})
			]
		})
	});
}
function VideoPanel({ yt }) {
	const [play, setPlay] = (0, import_react.useState)(false);
	if (!play) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => setPlay(true),
		className: "relative block aspect-video w-full overflow-hidden rounded-lg bg-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`,
			alt: "",
			className: "h-full w-full object-cover opacity-80"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute inset-0 grid place-items-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded-full bg-surface px-4 py-2 text-sm font-medium text-ink",
				children: "Play"
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "aspect-video overflow-hidden rounded-lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
			title: "Health education",
			src: `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`,
			allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
			allowFullScreen: true,
			className: "h-full w-full border-0"
		})
	});
}
function BmiPanel() {
	const { t } = useI18n();
	const [h, setH] = (0, import_react.useState)("");
	const [w, setW] = (0, import_react.useState)("");
	const [out, setOut] = (0, import_react.useState)(null);
	const [tone, setTone] = (0, import_react.useState)("ok");
	function calc() {
		const height = parseFloat(h);
		const weight = parseFloat(w);
		if (!height || !weight || height < 80 || weight < 20) {
			setOut("—");
			return;
		}
		const bmi = weight / (height / 100) ** 2;
		const r = Math.round(bmi * 10) / 10;
		let cat = "Obese II";
		let c = "danger";
		if (bmi < 18.5) {
			cat = "Underweight";
			c = "warn";
		} else if (bmi < 23) {
			cat = "Normal (Asian)";
			c = "ok";
		} else if (bmi < 25) {
			cat = "Overweight (Asian cut-off 23)";
			c = "warn";
		} else if (bmi < 30) {
			cat = "Obese I";
			c = "danger";
		}
		setTone(c);
		setOut(`${r} · ${cat}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display text-2xl",
			children: t("bmi_title")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: t("bmi_sub")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5 grid gap-3 sm:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "bh",
				children: t("bmi_h")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "bh",
				type: "number",
				value: h,
				onChange: (e) => setH(e.target.value),
				placeholder: "170"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "bw",
				children: t("bmi_w")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "bw",
				type: "number",
				value: w,
				onChange: (e) => setW(e.target.value),
				placeholder: "68"
			})] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-4",
			size: "sm",
			onClick: calc,
			children: t("bmi_calc")
		}),
		out && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: cn("mt-4 font-display text-2xl", tone === "ok" ? "text-ok" : tone === "warn" ? "text-warn" : "text-danger"),
			children: out
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-xs text-muted",
			children: t("bmi_note")
		})
	] });
}
function WaterPanel() {
	const { t } = useI18n();
	const [w, setW] = (0, import_react.useState)("68");
	const [act, setAct] = (0, import_react.useState)("mix");
	const [litres, setLitres] = (0, import_react.useState)(null);
	function calc() {
		const weight = parseFloat(w);
		if (!weight) return;
		const ml = weight * (act === "desk" ? 32 : act === "mix" ? 38 : 45);
		setLitres(Math.round(ml / 1e3 * 10) / 10);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-2xl",
				children: t("hydra_title")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: t("hydra_sub")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("hydra_w") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					type: "number",
					value: w,
					onChange: (e) => setW(e.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-xs font-medium text-muted",
				children: t("hydra_act")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: [
					["desk", t("hydra_desk")],
					["mix", t("hydra_mix")],
					["out", t("hydra_out")]
				].map(([k, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setAct(k),
					className: cn("rounded-full border px-3 py-1.5 text-xs", act === k ? "border-primary bg-primary text-primary-fg" : "border-line"),
					children: label
				}, k))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-4",
				size: "sm",
				onClick: calc,
				children: t("hydra_calc")
			}),
			litres != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 font-display text-3xl text-primary",
				children: [litres, " L"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-muted",
				children: t("hydra_note")
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoPanel, { yt: "fSRxZXbQVxA" })]
	});
}
function DenguePanel() {
	const { t } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display text-2xl",
			children: t("dengue_title")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: t("dengue_p")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5 rounded-lg border border-danger/25 bg-danger/5 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-danger",
					children: t("dengue_warn")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 space-y-1.5 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("dengue_1") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("dengue_2") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("dengue_3") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("dengue_4") })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "danger",
					className: "mt-4",
					size: "sm",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "tel:999",
						children: t("care_call")
					})
				})
			]
		})
	] });
}
function FastingPanel() {
	const { t } = useI18n();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display text-2xl",
			children: t("fast_title")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: t("fast_p")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
			className: "mt-5 space-y-2 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-md bg-surface px-4 py-3",
					children: t("fast_1")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-md bg-surface px-4 py-3",
					children: t("fast_2")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-md bg-surface px-4 py-3",
					children: t("fast_3")
				})
			]
		})
	] });
}
function NutritionPanel() {
	const { t } = useI18n();
	const rows = [
		t("nutri_1"),
		t("nutri_2"),
		t("nutri_3"),
		t("nutri_4")
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display text-2xl",
			children: t("hub_nutrition")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 space-y-2",
			children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-md px-4 py-3 text-sm",
				style: { background: i === 0 ? "color-mix(in oklab, var(--color-ok) 14%, transparent)" : i === 3 ? "color-mix(in oklab, var(--color-danger) 10%, transparent)" : "color-mix(in oklab, var(--color-primary) 10%, transparent)" },
				children: r
			}, r))
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoPanel, { yt: "l20tVzngVos" })]
	});
}
function GuidelinesPanel() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: "font-display text-2xl",
		children: "Trusted clinical sources"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-4 grid gap-2 sm:grid-cols-2",
		children: [
			["WHO Fact Sheets", "https://www.who.int/news-room/fact-sheets"],
			["PubMed", "https://pubmed.ncbi.nlm.nih.gov/"],
			["Ministry of Health Malaysia", "https://www.moh.gov.my/"],
			["Malaysian Medical Council", "https://mmc.gov.my/"],
			["CPG Malaysia", "https://www.moh.gov.my/index.php/pages/view/133"]
		].map(([label, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href,
			target: "_blank",
			rel: "noopener noreferrer",
			className: "rounded-md border border-line bg-surface px-4 py-3 text-sm hover:border-primary/40",
			children: label
		}, href))
	})] });
}
function PubmedPanel() {
	const { t } = useI18n();
	const [q, setQ] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [expanded, setExpanded] = (0, import_react.useState)(null);
	const [results, setResults] = (0, import_react.useState)([]);
	const [err, setErr] = (0, import_react.useState)(null);
	async function run() {
		if (!q.trim()) return;
		setLoading(true);
		setErr(null);
		try {
			const res = await searchPubmed({ data: q });
			setExpanded(res.expanded !== q.trim() ? res.expanded : null);
			setResults(res.results);
		} catch (e) {
			setErr(e instanceof Error ? e.message : "Search failed");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display text-2xl",
			children: t("lib_title")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: t("lib_help")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-2 sm:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: q,
				onChange: (e) => setQ(e.target.value),
				placeholder: t("lib_ph"),
				onKeyDown: (e) => e.key === "Enter" && void run()
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => void run(),
				children: t("lib_search")
			})]
		}),
		expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 text-xs text-muted",
			children: [
				t("search_expanded"),
				": ",
				expanded
			]
		}),
		loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-muted",
			children: t("searching")
		}),
		err && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-danger",
			children: err
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 space-y-2",
			children: results.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: `https://pubmed.ncbi.nlm.nih.gov/${r.id}/`,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "block rounded-md border border-line bg-surface px-4 py-3 hover:border-primary/40",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-primary",
					children: r.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-muted",
					children: [
						r.authors,
						" · ",
						r.source,
						" · ",
						r.pubdate
					]
				})]
			}, r.id))
		})
	] });
}
function Home() {
	const { t, lang } = useI18n();
	const [hours, setHours] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		getClinicHours().then(setHours).catch(() => void 0);
	}, []);
	const services = [
		[
			"01",
			t("service_video"),
			t("service_video_desc")
		],
		[
			"02",
			t("service_rx"),
			t("service_rx_desc")
		],
		[
			"03",
			t("service_labs"),
			t("service_labs_desc")
		],
		[
			"04",
			t("service_referral"),
			t("service_referral_desc")
		]
	];
	const why = [
		[t("why_1_t"), t("why_1_d")],
		[t("why_2_t"), t("why_2_d")],
		[t("why_3_t"), t("why_3_d")]
	];
	const how = [
		[
			"01",
			t("how_1_t"),
			t("how_1_d")
		],
		[
			"02",
			t("how_2_t"),
			t("how_2_d")
		],
		[
			"03",
			t("how_3_t"),
			t("how_3_d")
		]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-canvas",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmergencyStrip, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold tracking-[0.22em] text-primary uppercase",
							children: t("hero_kicker")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-4 font-display text-[2.4rem] leading-[1.05] font-medium sm:text-6xl",
							children: DOCTOR.fullName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-sm text-muted",
							children: [
								DOCTOR.qualification,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								DOCTOR.specialty,
								" · ",
								DOCTOR.place
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink/80",
							children: t("hero_lead")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "lg",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/login",
									children: [t("hero_cta"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "lg",
								variant: "outline",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#care",
									children: t("hero_secondary")
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-soft px-3 py-1 text-xs text-muted",
									children: t("hero_registered")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-soft px-3 py-1 text-xs text-muted",
									children: t("hero_mmc")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-soft px-3 py-1 text-xs text-muted",
									children: t("hero_place")
								})
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-hidden rounded-xl border border-line shadow-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/consulting-room.jpg",
								alt: "Private consulting room, Taman Yarl",
								width: 900,
								height: 1200,
								className: "aspect-4/5 w-full object-cover"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
							className: "absolute right-4 bottom-4 left-4 rounded-lg bg-surface/90 px-4 py-3 text-sm backdrop-blur-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: t("hero_named")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: DOCTOR.address
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "border-y border-line bg-surface",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-4 sm:px-6",
						children: [
							[t("trust_mmc"), ShieldCheck],
							[t("trust_reg"), ShieldCheck],
							[t("trust_visit"), Clock3],
							[t("trust_lang"), Languages]
						].map(([label, Icon]) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
							}, String(label));
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold tracking-[0.2em] text-primary uppercase",
							children: t("service_kicker")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 max-w-xl text-3xl font-medium sm:text-4xl",
							children: t("service_title")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 divide-y divide-line border-y border-line",
							children: services.map(([n, title, desc]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "grid gap-2 py-6 sm:grid-cols-[4rem_1fr_1.4fr] sm:items-baseline",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-xs text-muted",
										children: n
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-2xl font-medium",
										children: title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: desc
									})
								]
							}, n))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "bg-primary text-primary-fg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-semibold tracking-[0.2em] uppercase opacity-80",
								children: t("why_kicker")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 max-w-xl text-3xl font-medium sm:text-4xl",
								children: t("why_title")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-10 grid gap-8 sm:grid-cols-3",
								children: why.map(([title, desc]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-xl",
									children: title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-primary-fg/80",
									children: desc
								})] }, title))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CareNavigator, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "how",
					className: "border-t border-line bg-surface",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-semibold tracking-[0.2em] text-primary uppercase",
								children: t("how_kicker")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 text-3xl font-medium sm:text-4xl",
								children: t("how_title")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-10 grid gap-6 sm:grid-cols-3",
								children: how.map(([n, title, desc]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-xl border border-line bg-canvas p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-xs text-muted",
											children: n
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-3 font-display text-2xl",
											children: title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm text-muted",
											children: desc
										})
									]
								}, n))
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HealthHub, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl",
							children: t("hours_title")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted",
							children: t("hours_tz")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 divide-y divide-line rounded-xl border border-line bg-surface",
							children: hours.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "p-5 text-sm text-muted",
								children: t("hours_empty")
							}) : hours.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between px-5 py-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang === "ms" ? DAYS[Number(h.day_of_week)].ms : DAYS[Number(h.day_of_week)].en }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tabular-nums text-muted",
									children: [
										h.start_time,
										" – ",
										h.end_time
									]
								})]
							}, `${h.day_of_week}-${i}`))
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl",
							children: t("practice_title")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-muted",
							children: t("practice_text")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm font-medium",
							children: t("practice_note")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/letterhead-desk.jpg",
							alt: "",
							className: "mt-6 aspect-16/9 w-full rounded-xl object-cover"
						})
					] })]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { Home as component };
