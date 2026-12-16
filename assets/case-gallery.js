const gallery = document.querySelector('#case-gallery');
const title = gallery.querySelector('#gallery-title');
const caption = gallery.querySelector('#gallery-caption');
const photo = gallery.querySelector('img');
const counter = gallery.querySelector('output');

let opener;
let slides = [];
let position = 0;

function showScreenshot() {
    const [file, captionKey] = slides[position];
    const labels = translations[document.documentElement.lang] || translations.ru;
    title.textContent = labels[opener.dataset.galleryTitle];
    caption.textContent = labels[captionKey];
    photo.src = `assets/cases/${file}.jpg`;
    counter.value = `${position + 1} / ${slides.length}`;
}

function moveScreenshot(step) {
    position = (position + step + slides.length) % slides.length;
    showScreenshot();
}

document.querySelectorAll('[data-gallery]').forEach(button => {
    button.addEventListener('click', () => {
        opener = button;
        slides = button.dataset.gallery.split(',').map(slide => slide.split(':'));
        position = 0;
        showScreenshot();
        gallery.showModal();
    });
});

gallery.addEventListener('click', event => {
    const step = event.target.closest('[data-step]');
    if (step) {
        moveScreenshot(Number(step.dataset.step));
    } else if (event.target === gallery || event.target.closest('[data-close-gallery]')) {
        gallery.close();
    }
});

gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        moveScreenshot(event.key === 'ArrowLeft' ? -1 : 1);
    }
});

gallery.addEventListener('close', () => opener.focus());
