for (const poster of document.querySelectorAll('.project-demo[data-video-id]')) {
  const media = poster.parentElement;
  const project = poster.closest('.project');
  const demoButton = project.querySelector('.project-demo-open');
  const playLabel = demoButton.getAttribute('aria-label');

  function openPlayer() {
    const title = project.querySelector('h3').textContent.trim();
    const player = document.createElement('iframe');
    player.title = `${title} demo`;
    player.src = `https://www.youtube-nocookie.com/embed/${poster.dataset.videoId}?autoplay=1&playsinline=1`;
    player.allow = 'autoplay; encrypted-media; picture-in-picture';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';

    poster.replaceWith(player);
    demoButton.setAttribute('aria-expanded', 'true');
    demoButton.setAttribute('aria-label', `Close ${title} demo`);
    player.focus();
  }

  poster.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    openPlayer();
  });
  demoButton.addEventListener('click', () => {
    const player = media.querySelector('iframe');
    if (player) {
      player.replaceWith(poster);
      demoButton.setAttribute('aria-expanded', 'false');
      demoButton.setAttribute('aria-label', playLabel);
      demoButton.focus();
      return;
    }
    openPlayer();
  });
}
