const pagePath = window.location.pathname;
const pagesIndex = pagePath.indexOf("/pages/");
const siteRoot = pagesIndex !== -1
    ? pagePath.substring(0, pagesIndex)
    : pagePath.substring(0, pagePath.lastIndexOf("/"));
const pageLabel = pagesIndex !== -1
    ? pagePath.substring(pagesIndex)
    : "/";

fetch(`${siteRoot}/header.html`)
    .then(response => {
        if (!response.ok) throw new Error("Could not load site header");
        return response.text();
    })
    .then(header => {
        const container = document.getElementById("site-header");
        if (!container) return;
        container.innerHTML = header;
        container.querySelectorAll("[data-site-path]").forEach(link => {
            link.href = `${siteRoot}${link.dataset.sitePath}`;
        });
        const page = document.getElementById("page");
        if (page) page.textContent = pageLabel;
        document.title = `${pageLabel} — Volkrig OS`;
    })
    .catch(error => console.error(error));
