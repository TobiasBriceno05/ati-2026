document.addEventListener("DOMContentLoaded", () => {
    const supportedLangs = ["ES", "EN", "PT"];
    const params = new URLSearchParams(window.location.search);
    const rawLang = (params.get("lang") || "ES").toUpperCase();
    const lang = supportedLangs.includes(rawLang) ? rawLang : "ES";
    const initialQuery = params.get("q") || "";

    document.documentElement.lang = lang.toLowerCase();

    const brandEl = document.querySelector(".brand");
    if (brandEl) {
        brandEl.href = `./index.html?lang=${lang}`;
    }

    const navEl = document.querySelector("header nav");
    const menuIcon = document.querySelector(".menu-icon");
    if (menuIcon && navEl) {
        menuIcon.addEventListener("click", () => {
            navEl.classList.toggle("menu-open");
        });
    }

    const userLink = document.querySelector(".user-link");
    if (userLink) {
        userLink.href = `./profile.html?ci=31307238&lang=${lang}`;
    }

    const searchForm = document.querySelector(".search-form");
    const searchInput = document.querySelector(".search-form input");
    const gridEl = document.querySelector(".students-grid");

    if (searchInput && initialQuery) {
        searchInput.value = initialQuery;
    }

    const normalizeText = (str) =>
        str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

    const renderProfiles = (query = "") => {
        if (!gridEl || typeof profiles === "undefined" || !Array.isArray(profiles)) return;

        gridEl.innerHTML = "";
        const normalizedQuery = normalizeText(query.trim());
        const filtered = profiles.filter((student) =>
            normalizeText(student.name).includes(normalizedQuery)
        );

        if (filtered.length === 0) {
            const msgEl = document.createElement("p");
            msgEl.className = "no-results";
            const prefix = (typeof config !== "undefined" && config.no_results)
                ? config.no_results
                : "No hay perfiles que tengan en su nombre: ";
            msgEl.textContent = `${prefix}${query}`;
            gridEl.appendChild(msgEl);
            return;
        }

        filtered.forEach((student) => {
            const targetUrl = `./profile.html?ci=${encodeURIComponent(student.ci)}&lang=${lang}`;
            const card = document.createElement("a");
            card.className = "student-card";
            card.href = targetUrl;

            const picture = document.createElement("picture");
            const source = document.createElement("source");
            source.media = "(min-width: 769px)";
            source.srcset = `./${student.ci}/${student.ci}Big${student.image_ext}`;

            const img = document.createElement("img");
            img.src = `./${student.ci}/${student.ci}Small${student.image_ext}`;
            img.alt = student.name;

            picture.appendChild(source);
            picture.appendChild(img);

            const nameEl = document.createElement("h2");
            nameEl.textContent = student.name;

            card.appendChild(picture);
            card.appendChild(nameEl);

            card.addEventListener("click", (e) => {
                e.preventDefault();
                window.location.href = targetUrl;
            });

            gridEl.appendChild(card);
        });
    };

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            renderProfiles(searchInput.value);
        });
    }

    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            renderProfiles(searchInput ? searchInput.value : "");
        });
    }

    const configScript = document.createElement("script");
    configScript.src = `./conf/config${lang}.json`;
    configScript.onload = () => {
        if (typeof config !== "undefined") {
            if (brandEl && Array.isArray(config.site)) {
                brandEl.innerHTML = `${config.site[0]}<span>${config.site[1]}</span>${config.site[2]}`;
            }

            if (searchInput) {
                searchInput.placeholder = `${config.name}...`;
            }

            const searchBtn = document.querySelector(".search-form button");
            if (searchBtn) {
                searchBtn.textContent = config.search;
            }

            const sectionTitle = document.querySelector(".listing-section h1");
            if (sectionTitle) {
                sectionTitle.textContent = config.semester;
            }

            const footerEl = document.querySelector("footer");
            if (footerEl) {
                footerEl.textContent = config.copyRight;
            }
        }

        renderProfiles(initialQuery);
    };
    document.head.appendChild(configScript);
});
