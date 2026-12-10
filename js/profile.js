document.addEventListener("DOMContentLoaded", () => {
    const supportedLangs = ["ES", "EN", "PT"];
    const params = new URLSearchParams(window.location.search);
    const rawLang = (params.get("lang") || "ES").toUpperCase();
    const lang = supportedLangs.includes(rawLang) ? rawLang : "ES";
    const ci = params.get("ci") || "31307238";

    document.documentElement.lang = lang.toLowerCase();

    const brandEl = document.getElementById("nav-brand");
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
    const searchInputEl = document.getElementById("search-input");
    if (searchForm) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const query = searchInputEl ? searchInputEl.value.trim() : "";
            window.location.href = `./index.html?q=${encodeURIComponent(query)}&lang=${lang}`;
        });
    }

    const configScript = document.createElement("script");
    configScript.src = `./conf/config${lang}.json`;
    configScript.onload = () => {
        if (typeof config !== "undefined") {
            if (brandEl && Array.isArray(config.site)) {
                brandEl.innerHTML = `${config.site[0]}<span>${config.site[1]}</span>${config.site[2]}`;
            }

            const searchInput = document.getElementById("search-input");
            if (searchInput) {
                searchInput.placeholder = `${config.name}...`;
            }

            const searchBtn = document.getElementById("search-btn");
            if (searchBtn) {
                searchBtn.textContent = config.search;
            }

            const footerEl = document.getElementById("page-footer");
            if (footerEl) {
                footerEl.textContent = config.copyRight;
            }
        }

        const profileScript = document.createElement("script");
        profileScript.src = `./${ci}/profile.json`;
        profileScript.onload = () => {
            if (typeof profile === "undefined") return;

            document.title = profile.name;

            const sourceBig = document.getElementById("profile-source-big");
            if (sourceBig) {
                sourceBig.srcset = `./${ci}/${ci}Big${profile.image_ext}`;
            }

            const photoEl = document.getElementById("profile-photo");
            if (photoEl) {
                photoEl.src = `./${ci}/${ci}Small${profile.image_ext}`;
                photoEl.alt = profile.name;
            }

            const nameEl = document.getElementById("profile-name");
            if (nameEl) {
                nameEl.textContent = profile.name;
            }

            const bioEl = document.getElementById("profile-bio");
            if (bioEl) {
                bioEl.textContent = profile.description;
            }

            const formatField = (labelConfig, value) => {
                const isArray = Array.isArray(value);
                const count = isArray ? value.length : 1;
                const label = Array.isArray(labelConfig)
                    ? (count > 1 ? labelConfig[1] : labelConfig[0])
                    : labelConfig;
                const text = isArray ? value.join(", ") : value;
                return { label: `${label}:`, text };
            };

            const fields = [
                { labelId: "label-color", valueId: "value-color", cfg: config.color, val: profile.color },
                { labelId: "label-book", valueId: "value-book", cfg: config.book, val: profile.book },
                { labelId: "label-music", valueId: "value-music", cfg: config.music, val: profile.music },
                { labelId: "label-video-game", valueId: "value-video-game", cfg: config.video_game, val: profile.video_game },
                { labelId: "label-language", valueId: "value-language", cfg: config.language, val: profile.language, bold: true }
            ];

            fields.forEach(({ labelId, valueId, cfg, val, bold }) => {
                const { label, text } = formatField(cfg, val);
                const labelEl = document.getElementById(labelId);
                const valueEl = document.getElementById(valueId);
                if (labelEl) labelEl.textContent = label;
                if (valueEl) {
                    if (bold) {
                        const strong = document.createElement("strong");
                        strong.textContent = text;
                        valueEl.innerHTML = "";
                        valueEl.appendChild(strong);
                    } else {
                        valueEl.textContent = text;
                    }
                }
            });

            const contactEl = document.getElementById("profile-contact");
            if (contactEl && typeof config !== "undefined") {
                const parts = config.email.split("[email]");
                contactEl.innerHTML = "";
                contactEl.appendChild(document.createTextNode(parts[0] || ""));
                const mailLink = document.createElement("a");
                mailLink.href = `mailto:${profile.email}`;
                mailLink.textContent = profile.email;
                contactEl.appendChild(mailLink);
                if (parts[1]) {
                    contactEl.appendChild(document.createTextNode(parts[1]));
                }
            }
        };

        document.head.appendChild(profileScript);
    };

    document.head.appendChild(configScript);
});
