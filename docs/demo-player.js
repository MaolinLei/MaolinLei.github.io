for (const poster of document.querySelectorAll('.project-demo[data-video-id]')) {
  poster.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();

    const project = poster.closest('.project');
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
      poster.focus();
    });

    project.classList.add('project-playing');
    poster.replaceWith(player);
    project.querySelector('.project-links').append(close);
    player.focus();
  });
}
