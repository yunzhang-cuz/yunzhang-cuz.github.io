/* ============================================================
 * Renderer — reads the embedded window.SITE_DATA (data/data.js)
 * and populates the template. Class names align with styles.css.
 * Works from file:// (double-click) and any static host; no
 * build step, no framework, no fetch.
 * ============================================================ */
(function () {
    "use strict";

    // ---------- helpers ----------------------------------------------------

    const slot = (name) => document.querySelector(`[data-section="${name}"]`);
    const $ = (sel, root = document) => root.querySelector(sel);

    function el(tag, attrs = {}, children = []) {
        const node = document.createElement(tag);
        for (const [k, v] of Object.entries(attrs)) {
            if (v === null || v === undefined || v === false) continue;
            if (k === "class") node.className = v;
            else if (k === "html") node.innerHTML = v;
            else if (k === "text") node.textContent = v;
            else if (k === "style") node.setAttribute("style", v);
            else if (k.startsWith("on") && typeof v === "function")
                node.addEventListener(k.slice(2).toLowerCase(), v);
            else node.setAttribute(k, v);
        }
        const kids = Array.isArray(children) ? children : [children];
        kids.forEach((c) => {
            if (c == null || c === false) return;
            node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
        });
        return node;
    }

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, (c) => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
        })[c]);
    }

    // ---------- link icons -------------------------------------------------

    const ICONS = {
        github:  `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`,
        paper:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
        bib:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 7H7a2 2 0 0 0-2 2v9a1 1 0 0 0 1.6.8L10 16l3.4 2.8A1 1 0 0 0 15 18v-9a2 2 0 0 0-2-2h-3z"/><path d="M21 7h-3a2 2 0 0 0-2 2v9a1 1 0 0 0 1.6.8L21 16"/></svg>`,
        code:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
        demo:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
        slides:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>`,
        poster:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 15l-5-5L5 21"/></svg>`,
    };

    function actionKind(label, href = "") {
        const s = (label + " " + href).toLowerCase();
        if (s.includes("bib")) return "bib";
        if (s.includes("poster")) return "poster";
        if (s.includes("slide") || s.includes("ppt")) return "slides";
        if (s.includes("demo") || s.includes("video") || /\.(mp4|avi|mov)\b/.test(s)) return "demo";
        if (s.includes("github") || s.includes("code")) return "code";
        if (s.includes("supplement")) return "paper";
        if (s.includes("paper") || s.includes("pdf")) return "paper";
        return "paper";
    }

    function normalizeLabel(label) {
        label = label.replace(/\s+/g, " ").trim().replace(/^\[/, "").replace(/\]$/, "").trim();
        return label.charAt(0).toUpperCase() + label.slice(1);
    }

    function actionLink(link) {
        const label = normalizeLabel(link.label || link.type || "Paper");
        const kind = link.type || actionKind(label, link.href);
        return el(
            "a",
            { class: `publication-action publication-action-${kind}`, href: link.href, target: "_blank", rel: "noopener noreferrer" },
            [
                el("span", { class: "publication-action-icon", html: ICONS[kind] || ICONS.paper }),
                el("span", { class: "publication-action-label", text: label }),
            ]
        );
    }

    // ---------- profile (hero) ---------------------------------------------

    function renderProfile(p) {
        const target = slot("profile");
        target.innerHTML = "";

        const copy = el("div", { class: "hero-copy" });
        copy.appendChild(
            el("h1", {}, [
                p.name + " ",
                el("span", { text: p.nameZh || "" }),
            ])
        );
        if (p.title) copy.appendChild(el("p", { class: "hero-title", text: p.title }));
        if (p.affiliation) copy.appendChild(el("p", { class: "hero-affiliation", text: p.affiliation }));
        if (p.summary) copy.appendChild(el("p", { class: "hero-summary", text: p.summary }));

        const contact = el("div", { class: "contact-list", "aria-label": "Contact information" });
        if (p.email) contact.appendChild(el("a", { href: `mailto:${p.email}`, text: p.email }));
        copy.appendChild(contact);

        if (Array.isArray(p.actions) && p.actions.length) {
            const actions = el("div", { class: "hero-actions" });
            p.actions.forEach((a) => {
                actions.appendChild(
                    el("a", {
                        class: `button${a.primary ? " primary" : ""}`,
                        href: a.href,
                        target: a.href && a.href.startsWith("#") ? null : "_blank",
                        rel: a.href && a.href.startsWith("#") ? null : "noopener noreferrer",
                        text: a.label,
                    })
                );
            });
            copy.appendChild(actions);
        }

        target.appendChild(copy);

        if (p.photo) {
            const fig = el("figure", { class: "portrait-wrap" });
            fig.appendChild(el("img", { src: p.photo, alt: p.name, width: 220, height: 260 }));
            target.appendChild(fig);
        }
    }

    // ---------- bio --------------------------------------------------------

    function renderBio(b) {
        const target = slot("bio");
        target.innerHTML = b.htmlContent || "";
    }

    // ---------- news -------------------------------------------------------

    function renderNews(items) {
        const target = slot("news");
        items.forEach((n) => {
            const li = el("li");
            const dateStr = n.date || "";
            li.appendChild(el("time", { text: dateStr, datetime: dateStr }));
            const body = el("div");
            body.innerHTML = n.summary || n.htmlContent || escapeHtml(n.text || "");
            li.appendChild(body);
            target.appendChild(li);
        });
    }

    // ---------- interests --------------------------------------------------

    function renderInterests(d) {
        const target = slot("interests");
        if (d.summary) target.appendChild(el("p", { class: "lead", text: d.summary }));
        if (Array.isArray(d.items) && d.items.length) {
            const ul = el("ul", { class: "tag-list" });
            d.items.forEach((t) => ul.appendChild(el("li", { text: t })));
            target.appendChild(ul);
        }
    }

    // ---------- publications ----------------------------------------------

    function cleanName(a) {
        const raw = a.display || a.name || "";
        return raw.replace(/[*#†]+$/, "").trim();
    }

    function authorsHtml(authors) {
        const showCorresponding = authors.some((a) => a.isMe && a.corresponding);
        return authors
            .map((a) => {
                let s = escapeHtml(cleanName(a));
                if (a.isMe) s = `<strong class="me">${s}</strong>`;
                if (showCorresponding && a.corresponding) s += "*";
                return s;
            })
            .join(", ");
    }

    function publicationCard(p) {
        const article = el("article", { class: "publication-item" });

        const imgWrap = el("div", { class: "publication-image" });
        if (p.image) {
            const img = el("img", { src: p.image, alt: "", loading: "lazy" });
            img.onerror = () => {
                const ph = el("div", { class: "ph" });
                imgWrap.replaceChild(ph, img);
            };
            imgWrap.appendChild(img);
        } else {
            imgWrap.appendChild(el("div", { class: "ph" }));
        }
        article.appendChild(imgWrap);

        const body = el("div", { class: "publication-content" });
        body.appendChild(el("div", { class: "publication-title", text: p.title }));

        const authorsDiv = el("div", { class: "publication-authors" });
        authorsDiv.innerHTML = authorsHtml(p.authors || []);
        body.appendChild(authorsDiv);

        // Venue row: full venue name (italic) + venue badge (short + year)
        const badge = p.venueShort
            ? `<span class="pub-badge venue">${escapeHtml(p.venueShort)} ${escapeHtml(String(p.year || ""))}</span>`
            : (p.year ? `<span class="pub-badge venue">${escapeHtml(String(p.year))}</span>` : "");
        const row = el("div", { class: "publication-venue-row" });
        if (p.venueFull) row.appendChild(el("span", { class: "publication-venue", text: p.venueFull }));
        if (badge) {
            const wrap = el("span");
            wrap.innerHTML = `<span class="publication-badges">${badge}</span>`;
            row.appendChild(wrap);
        }
        body.appendChild(row);

        if (Array.isArray(p.links) && p.links.length) {
            const actions = el("div", { class: "publication-actions" });
            p.links.forEach((l) => actions.appendChild(actionLink(l)));
            body.appendChild(actions);
        }

        article.appendChild(body);
        return article;
    }

    function renderPublications(pubs) {
        const target = slot("publications");
        const byYear = new Map();
        const recent = [];
        pubs.items.forEach((p) => {
            if (p.section === "recent") recent.push(p);
            else {
                const y = p.year || "Other";
                if (!byYear.has(y)) byYear.set(y, []);
                byYear.get(y).push(p);
            }
        });
        const years = [...byYear.keys()].filter((y) => typeof y === "number").sort((a, b) => b - a);
        if (byYear.has("Other")) years.push("Other");

        const yearNav = slot("yearnav");
        if (recent.length) yearNav.appendChild(el("a", { href: "#pubA", text: "Recent" }));
        years.forEach((y) => yearNav.appendChild(el("a", { href: `#pub${y}`, text: String(y) })));

        if (recent.length) {
            target.appendChild(
                el("div", { class: "publication-section" }, [
                    el("h3", { id: "pubA", text: "Recent works" }),
                    el("span", { class: "publication-count", text: `${recent.length} ${recent.length === 1 ? "paper" : "papers"}` }),
                ])
            );
            const grid = el("div", { class: "publication-list" });
            recent.forEach((p) => grid.appendChild(publicationCard(p)));
            target.appendChild(grid);
        }

        years.forEach((y) => {
            const list = byYear.get(y);
            target.appendChild(
                el("div", { class: "publication-section" }, [
                    el("h3", { id: `pub${y}`, text: String(y) }),
                    el("span", { class: "publication-count", text: `${list.length} ${list.length === 1 ? "paper" : "papers"}` }),
                ])
            );
            const grid = el("div", { class: "publication-list" });
            list.forEach((p) => grid.appendChild(publicationCard(p)));
            target.appendChild(grid);
        });

        const meta = slot("pubmeta");
        meta.innerHTML = "";
        if (pubs.summary) {
            meta.appendChild(el("p", { html: typeof pubs.summary === "string" ? pubs.summary : "" }));
        }
        meta.appendChild(el("p", { text: "* corresponding author" }));
    }

    // ---------- generic html-list ------------------------------------------

    function renderHtmlList(items, slotName) {
        const target = slot(slotName);
        items.forEach((it) => {
            const li = el("li");
            li.innerHTML = it.htmlContent || escapeHtml(it.text || "");
            target.appendChild(li);
        });
    }

    // ---------- main -------------------------------------------------------

    async function main() {
        try {
            const D = window.SITE_DATA;
            if (!D) throw new Error("window.SITE_DATA not found — is data/data.js loaded before render.js?");
            renderProfile(D.profile);
            document.title = `${D.profile.name} | Communication University of Zhejiang`;
            renderBio(D.bio);
            renderNews(D.news);
            renderInterests(D.interests);
            renderPublications(D.publications);
            renderHtmlList(D.education, "education");
            renderHtmlList(D.working, "working");
            renderHtmlList(D.visiting, "visiting");
            renderHtmlList(D.talks, "talks");
            renderHtmlList(D.activities, "activities");
            renderHtmlList(D.collaborators, "collaborators");
        } catch (e) {
            console.error(e);
            document.body.appendChild(
                el("div", {
                    style: "color:#b0443d;padding:24px;font-family:monospace;",
                    text: "Failed to render: " + (e.message || e),
                })
            );
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", main);
    } else {
        main();
    }
})();
