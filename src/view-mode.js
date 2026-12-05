export function applyViewMode() {
    const params = new URLSearchParams(window.location.search);

    if (params.get('view') !== 'overlay') {
        return;
    }

    // включается оверлей только для этого режима страницы
    document.body.classList.add('overlay-mode');
    document.title = 'Memory of The Finals';

    document.querySelector('.app-header h1').textContent = 'Текущий матч';
}