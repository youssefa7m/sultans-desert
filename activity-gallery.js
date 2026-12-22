(() => {
  const gallery = document.querySelector('#gallery');
  if (!gallery) return;
  const buttons = [...gallery.querySelectorAll('[data-gallery-filter]')];
  const photos = [...gallery.querySelectorAll('[data-gallery-category]')];
  const count = gallery.querySelector('#gallery-count');
  const empty = gallery.querySelector('#gallery-empty');
  const dialog = gallery.querySelector('#activity-gallery-dialog');
  const large = gallery.querySelector('#gallery-full-image');
  const caption = gallery.querySelector('#gallery-caption');
  const next = gallery.querySelector('#gallery-next');
  const prev = gallery.querySelector('#gallery-prev');
  let shown = photos, index = 0;
  const select = (button) => {
    const key = button.dataset.galleryFilter;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    photos.forEach(p => { p.hidden = key !== 'all' && p.dataset.galleryCategory !== key; });
    shown = photos.filter(p => !p.hidden);
    count.textContent = shown.length + (shown.length === 1 ? ' photo' : ' photos');
    if (empty) empty.hidden = shown.length !== 0;
  };
  const view = (i) => {
    index = (shown.length + i) % shown.length;
    const img = shown[index].querySelector('img');
    large.src = shown[index].dataset.large || img.src;
    large.alt = img.alt;
    caption.textContent = img.alt + ' · ' + (index + 1) + '/' + shown.length;
    next.hidden = prev.hidden = shown.length < 2;
  };
  buttons.forEach(b => b.addEventListener('click', () => select(b)));
  photos.forEach(p => p.addEventListener('click', () => {
    if (!shown.includes(p)) return;
    view(shown.indexOf(p));
    dialog.showModal();
  }));
  next.addEventListener('click', () => view(index + 1));
  prev.addEventListener('click', () => view(index - 1));
  dialog.addEventListener('keydown', (event) => {
    if (!dialog.open || shown.length < 2) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      view(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  select(buttons[0]);
})();
