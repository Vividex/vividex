// Anchor links and full screenshots still work without JavaScript.
const steps = document.querySelector('.steps');
const choices = [...document.querySelectorAll('.choices a')];
const panels = choices.map(link => document.getElementById(link.getAttribute('aria-controls')));

function selectStep(active) {
  choices.forEach((link, i) => {
    panels[i].hidden = link !== active;
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function readStep() {
  const target = choices.find(link => link.hash === location.hash);
  if (target) {
    selectStep(target);
    document.querySelector('.choices').scrollIntoView({block: 'start'});
  }
}

selectStep(choices[0]);
steps.classList.add('enhanced');
readStep();
window.addEventListener('hashchange', readStep);
choices.forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectStep(link);
    history.replaceState(null, '', link.hash);
    if (link.getBoundingClientRect().top < 100) {
      document.querySelector('.choices').scrollIntoView({block: 'start'});
    }
  });
});

const viewer = document.querySelector('.zoom');
if (typeof viewer.showModal === 'function') {
  const image = new Image();
  viewer.append(image);
  document.querySelectorAll('[data-zoom]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.alt = link.querySelector('img').alt;
      image.src = link.href;
      viewer.querySelector('a').href = link.href;
      viewer.showModal();
    });
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
