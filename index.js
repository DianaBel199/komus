const overlay = document.querySelector('.overlay');
const popup = document.querySelector('.popup');
const body = document.querySelector('body');

const openModal = () => {
    overlay.classList.remove('hidden');
    popup.classList.remove('hidden');
    body.classList.add('unscrollable');
}

const closeModal = () => {
    popup.classList.add('closing');
    popup.addEventListener('animationend', () => {
        popup.classList.remove('closing');
        popup.classList.add('hidden');
        overlay.classList.add('hidden');
        body.classList.remove('unscrollable');
    }, { once: true });
}

document.querySelector('#modal-button').addEventListener('click', openModal);

document.querySelector('.overlay').addEventListener('click', (evt) => {
    if (evt.target === evt.currentTarget) {
        closeModal()
    }
});

document.querySelector('#modal-close-button').addEventListener('click', closeModal);

const swipeElement = document.querySelector('.popup__header');
let touchstartY = 0;
let touchendY = 0;

swipeElement.addEventListener('touchstart', function(event) {
    touchstartY = event.changedTouches[0].screenY;
}, false);

swipeElement.addEventListener('touchend', function(event) {
    touchendY = event.changedTouches[0].screenY;
    handleSwipe();
}, false);

handleSwipe = () => {
    const swipeThreshold = 50;
    if (touchendY > touchstartY) {
        const swipeDistance = touchendY - touchstartY;

        if (swipeDistance > swipeThreshold) {
           closeModal()
        }
    }
    touchstartY = 0;
    touchendY = 0;
}