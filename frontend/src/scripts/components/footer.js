import {initLangDropdown} from "./lang-dropdown";

export async function initFooter() {
    const footerContainer = document.getElementById('footer');
    if (!footerContainer) return;

    try {
        const response = await fetch('/components/footer.html');
        if (!response.ok)
            throw new Error('Error loading footer:');
        footerContainer.innerHTML = await response.text();
        initLangDropdown();
    } catch (err) {
        console.error('Error loading footer:', err);
    }
}