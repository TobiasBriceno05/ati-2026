document.addEventListener("DOMContentLoaded", () => {
    const supportedLangs = ["ES", "EN", "PT"];
    const params = new URLSearchParams(window.location.search);
    const rawLang = (params.get("lang") || "ES").toUpperCase();
    const lang = supportedLangs.includes(rawLang) ? rawLang : "ES";

    document.documentElement.lang = lang.toLowerCase();

    const brandEl = document.querySelector(".brand");
    if (brandEl) {
        brandEl.href = `./index.html?lang=${lang}`;
    }

    const configScript = document.createElement("script");
    configScript.src = `./conf/config${lang}.json`;
    configScript.onload = () => {
        if (typeof config === "undefined") return;

        if (brandEl && Array.isArray(config.site)) {
            brandEl.innerHTML = `${config.site[0]}<span>${config.site[1]}</span>${config.site[2]}`;
        }

        const searchInput = document.querySelector(".search-form input");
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
    };
    document.head.appendChild(configScript);

    const gridEl = document.querySelector(".students-grid");
    if (gridEl && typeof profiles !== "undefined" && Array.isArray(profiles)) {
        profiles.forEach((student) => {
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
    }
});
