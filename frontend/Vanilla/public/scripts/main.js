export function initAccordion (){
    const cards = document.querySelectorAll('.accordion-card');
    const container = document.querySelector('.container-accordion-grid');

    if (!cards.length || !container) return;

    let currentIndex = 0;
    let intervalTime = 5000;
    let timer = null;

    function setActiveCard(index) {
        cards.forEach((card, i) => {
            if (i === index)
                card.classList.add('active');
            else
                card.classList.remove('active');
        });
        currentIndex = index;
    }

    function startInterval() {
        stopInterval();
        timer = setInterval(() => {
            currentIndex = (currentIndex + 1) % cards.length;
            setActiveCard(currentIndex);
        }, intervalTime);
    }

    function stopInterval() {
        clearInterval(timer);
    }

    cards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            stopInterval();
            setActiveCard(index);
        });
    });

    container.addEventListener('mouseleave', () => {
        startInterval();
    });

    startInterval();
}