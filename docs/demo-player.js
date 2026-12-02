for (const poster of document.querySelectorAll('.project-demo[data-video-id]')) {
  const project = poster.closest('.project');
  const links = project.querySelector('.project-links');
  const demoButton = links.querySelector('.project-demo-open');

  function openPlayer(trigger) {
    const openFrame = project.querySelector('.project-image iframe');
    if (openFrame) {
      openFrame.focus();
      return;
    }

    const title = project.querySelector('h3').textContent.trim();
    const player = document.createElement('iframe');
    player.title = `${title} demo`;
    player.src = `https://www.youtube-nocookie.com/embed/${poster.dataset.videoId}?autoplay=1&playsinline=1`;
    player.allow = 'autoplay; encrypted-media; picture-in-picture';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'project-demo-close';
    close.textContent = 'Close video';
    close.addEventListener('click', () => {
      player.replaceWith(poster);
      project.classList.remove('project-playing');
      close.remove();
      trigger.focus();
    });

    project.classList.add('project-playing');
    poster.replaceWith(player);
    links.append(close);
    player.focus();
  }

  poster.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    openPlayer(poster);
  });
  demoButton.addEventListener('click', () => openPlayer(demoButton));
}
