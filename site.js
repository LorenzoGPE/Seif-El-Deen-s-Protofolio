/* Seif El-Deen Portfolio — small motion + theme layer (no dependencies). */
(function () {
    "use strict";

    var root = document.documentElement;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.__motionReady = true;

    /* ---------- theme ---------- */
    var THEME_KEY = "sed-theme";
    var LEGACY_THEME_KEY = "gpe-theme";

    /* one-time migration from the old storage key */
    try {
        var legacy = localStorage.getItem(LEGACY_THEME_KEY);
        if (legacy !== null) {
            if (!localStorage.getItem(THEME_KEY) && (legacy === "dark" || legacy === "light")) {
                localStorage.setItem(THEME_KEY, legacy);
            }
            localStorage.removeItem(LEGACY_THEME_KEY);
        }
    } catch (error) {}

    var toggle = document.querySelector(".ThemeToggle");
    var themeTimer = null;

    function syncThemeUI(theme) {
        var dark = theme === "dark";

        if (toggle) {
            toggle.setAttribute("aria-pressed", String(dark));
            toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
            toggle.setAttribute("title", dark ? "Switch to light mode" : "Switch to dark mode");
        }

        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.setAttribute("content", dark ? "#14120e" : "#f3eee3");
        }
    }

    function setTheme(theme, persist) {
        theme = theme === "dark" ? "dark" : "light";

        if (!reduced) {
            root.classList.add("theme-transition");
            void root.offsetWidth;
            window.clearTimeout(themeTimer);
            themeTimer = window.setTimeout(function () {
                root.classList.remove("theme-transition");
            }, 400);
        }

        root.setAttribute("data-theme", theme);
        syncThemeUI(theme);

        if (persist) {
            try {
                localStorage.setItem(THEME_KEY, theme);
            } catch (error) {}
        }
    }

    syncThemeUI(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
    root.classList.add("theme-ready");

    if (toggle) {
        toggle.addEventListener("click", function () {
            setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
        });
    }

    window.addEventListener("storage", function (event) {
        if (event.key === THEME_KEY && (event.newValue === "dark" || event.newValue === "light")) {
            setTheme(event.newValue, false);
        }
    });

    /* ---------- scroll reveal ---------- */
    var REVEAL = [
        ".hero-text > *",
        ".hero-img",
        "main > .hi",
        "main > h3",
        "main > p",
        "main > ul",
        "main > .Card_fe",
        "main > section > .Card",
        ".masonry > .like_card",
        ".ContactUs_D",
        ".email"
    ].join(",");

    try {
        var nodes = Array.prototype.slice.call(document.querySelectorAll(REVEAL));

        if (!reduced && "IntersectionObserver" in window) {
            var counters = new WeakMap();

            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-in");
                    observer.unobserve(entry.target);
                });
            }, {
                threshold: 0.08,
                rootMargin: "0px 0px -6% 0px"
            });

            nodes.forEach(function (node) {
                var parent = node.parentElement;
                var index = parent ? (counters.get(parent) || 0) : 0;
                node.style.setProperty("--rv-delay", Math.min(index, 5) * 70 + "ms");
                if (parent) counters.set(parent, index + 1);
                observer.observe(node);
            });
        } else {
            nodes.forEach(function (node) {
                node.classList.add("is-in");
            });
        }

        /* ---------- header + progress bar ---------- */
        var header = document.querySelector(".SiteHeader");
        var bar = document.createElement("div");
        bar.className = "ScrollProgress";
        bar.setAttribute("aria-hidden", "true");
        document.body.appendChild(bar);

        var doc = document.documentElement;
        var max = 1;
        var queued = false;

        function measure() {
            max = Math.max(1, doc.scrollHeight - doc.clientHeight);
        }

        function update() {
            var progress = Math.min(1, Math.max(0, doc.scrollTop / max));

            bar.style.transform = "scaleX(" + progress + ")";

            if (header) {
                header.classList.toggle("is-scrolled", doc.scrollTop > 16);
            }

            queued = false;
        }

        function onScroll() {
            if (queued) return;
            queued = true;
            window.requestAnimationFrame(update);
        }

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", function () {
            measure();
            onScroll();
        });
        window.addEventListener("load", function () {
            measure();
            onScroll();
        });

        measure();
        update();
    } catch (error) {
        root.classList.remove("js");
    }
})();
