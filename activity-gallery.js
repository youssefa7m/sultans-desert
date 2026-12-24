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
  const more = gallery.querySelector('#gallery-more');
  let shown = photos, index = 0, expanded = false, selected = buttons[0];
  const select = (button) => {
    selected = button;
    const key = button.dataset.galleryFilter;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    shown = photos.filter(p => key === 'all' || p.dataset.galleryCategory === key);
    const visible = key === 'all' && !expanded ? shown.slice(0,8) : shown;
    photos.forEach(p => { p.hidden = !visible.includes(p); });
    count.textContent = visible.length === shown.length ? shown.length + (shown.length === 1 ? ' photo' : ' photos') : 'Showing '+visible.length+' of '+shown.length+' photos';
    if (more) {
      more.hidden = key !== 'all' || shown.length <= 8;
      more.textContent = expanded ? 'Show fewer photos' : 'Show all '+shown.length+' photos';
      more.setAttribute('aria-expanded', String(expanded));
    }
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
  buttons.forEach(b => b.addEventListener('click', () => { expanded=false; select(b); }));
  more?.addEventListener('click', () => { expanded=!expanded; select(selected); });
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
