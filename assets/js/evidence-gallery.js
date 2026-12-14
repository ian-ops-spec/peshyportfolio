const evidenceButtons = document.querySelectorAll('.evidence-image');

if (evidenceButtons.length) {
  const lightbox = document.createElement('dialog');
  lightbox.className = 'evidence-lightbox';
  lightbox.setAttribute('aria-label', 'Evidence image viewer');

  const closeButton = document.createElement('button');
  closeButton.className = 'evidence-lightbox-close';
  closeButton.type = 'button';
  closeButton.textContent = 'Close';
  closeButton.setAttribute('aria-label', 'Close image viewer');

  const figure = document.createElement('figure');
  const image = document.createElement('img');
  const caption = document.createElement('figcaption');
  figure.append(image, caption);
  lightbox.append(closeButton, figure);
  document.body.append(lightbox);

  evidenceButtons.forEach(button => {
    button.addEventListener('click', () => {
      const thumbnail = button.querySelector('img');
      const figureCaption = button.closest('figure').querySelector('figcaption');
      image.src = thumbnail.currentSrc || thumbnail.src;
      image.alt = thumbnail.alt;
      caption.textContent = figureCaption.textContent;
      lightbox.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
}
