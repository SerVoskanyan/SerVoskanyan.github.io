const gallery = document.querySelector('#case-gallery');
const caseImages = new URL('cases/', document.currentScript.src);
const title = gallery.querySelector('#gallery-title');
const caption = gallery.querySelector('#gallery-caption');
const photo = gallery.querySelector('img');
const counter = gallery.querySelector('output');
const thumbnails = gallery.querySelector('.gallery-thumbs');
const swipeArea = gallery.querySelector('.gallery-photo');

let opener;
let slides = [];
let position = 0;
let touchStart = null;
let swiped = false;

function setZoom(zoomed, event) {
    const labels = translations[document.documentElement.lang] || translations.ru;
    const rect = swipeArea.getBoundingClientRect();
    const x = event && event.detail ? (event.clientX - rect.left) / rect.width : 0.5;
    const y = event && event.detail ? (event.clientY - rect.top) / rect.height : 0.5;
    gallery.classList.toggle('is-zooming', zoomed);
    swipeArea.classList.toggle('is-zoomed', zoomed);
    swipeArea.setAttribute('aria-pressed', String(zoomed));
    swipeArea.setAttribute('aria-label', labels[zoomed ? 'gallery.zoom_out' : 'gallery.zoom_in']);
    swipeArea.scrollLeft = zoomed ? x * swipeArea.scrollWidth - rect.width / 2 : 0;
    swipeArea.scrollTop = zoomed ? y * swipeArea.scrollHeight - swipeArea.clientHeight / 2 : 0;
}

function showScreenshot() {
    const [file, captionKey] = slides[position];
    const labels = translations[document.documentElement.lang] || translations.ru;
    title.textContent = labels[opener.dataset.galleryTitle];
    caption.textContent = labels[captionKey];
    photo.alt = labels[captionKey];
    photo.src = new URL(file, caseImages).href;
    setZoom(false);
    counter.value = `${position + 1} / ${slides.length}`;
    thumbnails.querySelectorAll('button').forEach((button, index) => {
        button.setAttribute('aria-current', String(index === position));
    });
    const activeThumbnail = thumbnails.children[position];
    if (activeThumbnail) activeThumbnail.scrollIntoView({block: 'nearest', inline: 'nearest'});

}

function moveScreenshot(step) {
    if (slides.length < 2) return;
    position = (position + step + slides.length) % slides.length;
    showScreenshot();
}

document.querySelectorAll('[data-gallery]').forEach(button => {
    button.addEventListener('click', () => {
        opener = button;
        swiped = false;
        slides = button.dataset.gallery.split(',').map(slide => slide.split(':'));
        position = 0;
        gallery.querySelectorAll('[data-step]').forEach(button => {
            button.hidden = slides.length < 2;
            button.disabled = slides.length < 2;
        });
        const labels = translations[document.documentElement.lang] || translations.ru;
        gallery.querySelector('[data-close-gallery]').setAttribute('aria-label', labels['gallery.close']);
        gallery.querySelector('[data-step="-1"]').setAttribute('aria-label', labels['gallery.previous']);
        gallery.querySelector('[data-step="1"]').setAttribute('aria-label', labels['gallery.next']);
        thumbnails.setAttribute('aria-label', labels['gallery.open']);
        thumbnails.replaceChildren();
        thumbnails.hidden = slides.length < 2;
        slides.forEach(([file, captionKey], index) => {
            const thumbnail = document.createElement('button');
            thumbnail.type = 'button';
            thumbnail.className = 'gallery-thumb';
            thumbnail.dataset.slide = index;
            thumbnail.setAttribute('aria-label', labels[captionKey]);
            thumbnail.title = labels[captionKey];
            const image = document.createElement('img');
            image.src = new URL(file, caseImages).href;
            image.alt = '';
            thumbnail.append(image);
            thumbnails.append(thumbnail);
        });
        gallery.showModal();
        showScreenshot();
    });
});

gallery.addEventListener('click', event => {
    const step = event.target.closest('[data-step]');
    const thumbnail = event.target.closest('[data-slide]');
    if (thumbnail) {
        position = Number(thumbnail.dataset.slide);
        showScreenshot();
    } else if (step) {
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

swipeArea.addEventListener('touchstart', event => {
    swiped = false;
    touchStart = !swipeArea.classList.contains('is-zoomed') && event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });

swipeArea.addEventListener('touchend', event => {
    if (!touchStart) return;
    const touchEnd = event.changedTouches[0];
    const horizontal = touchEnd.clientX - touchStart.clientX;
    const vertical = touchEnd.clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(horizontal) >= 45 && Math.abs(horizontal) > Math.abs(vertical)) {
        swiped = true;
        moveScreenshot(horizontal < 0 ? 1 : -1);
    }
}, { passive: true });

swipeArea.addEventListener('click', event => {
    if (!swiped) setZoom(!swipeArea.classList.contains('is-zoomed'), event);
    event.preventDefault();
    swiped = false;
});

swipeArea.addEventListener('touchcancel', () => { touchStart = null; });

gallery.addEventListener('close', () => {
    if (gallery.open) return;
    touchStart = null;
    swiped = false;
    setZoom(false);
    opener?.focus();
});
