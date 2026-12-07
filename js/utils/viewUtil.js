export const renderPage = (targetPage, currentPage) => {
    if (currentPage) {
        currentPage.unload();
    }
    targetPage.render("main-container");
};
