
// MOBILE NAVIGATION

const menuButton = document.getElementById('menuButton');
const navigation = document.getElementById('navigation');

menuButton.addEventListener('click', () => {
  navigation.classList.toggle('open');
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll('#navigation a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
  });
});

// ARTWORK LIGHTBOX

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeLightbox = document.getElementById('closeLightbox');

document.querySelectorAll('.artwork').forEach(artwork => {

  artwork.addEventListener('click', () => {

    const image = artwork.querySelector('img');

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightbox.classList.add('open');

  });

});

// CLOSE LIGHTBOX BUTTON

closeLightbox.addEventListener('click', () => {
  lightbox.classList.remove('open');
});

// CLOSE WHEN CLICKING OUTSIDE THE IMAGE

lightbox.addEventListener('click', event => {

  if (event.target === lightbox) {
    lightbox.classList.remove('open');
  }

});

// CLOSE WITH ESCAPE KEY

document.addEventListener('keydown', event => {

  if (event.key === 'Escape') {
    lightbox.classList.remove('open');
  }

});

// SCROLL REVEAL ANIMATIONS

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add('visible');

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

// APPLY ANIMATION TO ALL REVEAL ELEMENTS

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});
