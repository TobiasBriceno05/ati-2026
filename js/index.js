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

    const gridEl = document.querySelector(".students-grid");
    if (gridEl && typeof profiles !== "undefined" && Array.isArray(profiles)) {
        profiles.forEach((student) => {
            const card = document.createElement("a");
            card.className = "student-card";
            card.href = `./profile.html?ci=${encodeURIComponent(student.ci)}`;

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
                window.location.href = `./profile.html?ci=${encodeURIComponent(student.ci)}`;
            });

            gridEl.appendChild(card);
        });
    }
});
