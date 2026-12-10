document.addEventListener("DOMContentLoaded", () => {
    if (typeof config === "undefined") return;

    const brandEl = document.querySelector(".brand");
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
});
