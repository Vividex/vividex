// Without JavaScript each example is a normal section and the links are anchors.
const links = Array.from(document.querySelectorAll('[data-option]'));
const panels = links.map(link => document.getElementById(link.getAttribute('aria-controls')));

function showExample(selected) {
  links.forEach((link, index) => {
    panels[index].hidden = link !== selected;
    if (link === selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

const selectedByHash = () => links.find(link => link.hash === location.hash);
showExample(selectedByHash() || links[0]);
links.forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showExample(link);
    history.replaceState(null, '', link.hash);
    if (link.getBoundingClientRect().top < 104) {
      document.querySelector('.choices').scrollIntoView({block: 'start'});
    }
  });
});
window.addEventListener('hashchange', () => {
  const selected = selectedByHash();
  if (selected) showExample(selected);
});

// The same link opens the original image in browsers without dialog support.
const shot = document.querySelector('.shot');
const zoom = document.querySelector('.zoom');
if (typeof zoom.showModal === 'function') {
  const preview = shot.querySelector('img').cloneNode();
  zoom.append(preview);
  shot.setAttribute('aria-haspopup', 'dialog');
  shot.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    zoom.showModal();
  });
  zoom.addEventListener('click', event => {
    if (event.target === zoom) zoom.close();
  });
}
