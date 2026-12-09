(() => {
    const link = document.getElementById("emailme");
    if (!link) return;

    const { user, domain } = link.dataset;
    if (user && domain) {
        link.href = `mailto:${user}@${domain}`;
    }
})();