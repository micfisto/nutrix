import {initLangDropdown} from "./lang-dropdown";

export async function initFooter() {
    const footerContainer = document.getElementById('footer');
    if (!footerContainer) return;

    const currentPath = window.location.pathname.includes('pages');
    let filepath = currentPath ? '../components/footer.html' : './src/components/footer.html';
    try {
        const response = await fetch(filepath);
        if (!response.ok)
            throw new Error('Error loading footer:');
        footerContainer.innerHTML = await response.text();
        initLangDropdown();
    } catch (err) {
        console.error('Error loading footer:', err);
    }
}