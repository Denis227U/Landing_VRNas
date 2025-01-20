export function createVideoControls(
  playerClass,
  viewerClass,
  progressClass,
  progressBarClass,
  togglePlayBtnClass,
  playBtnStartClass = '',
  descriptionClass = '',
) {
  const player = document.querySelector(`.${playerClass}`);
  const video = player.querySelector(`.${viewerClass}`);
  const progress = player.querySelector(`.${progressClass}`);
  const progressBar = player.querySelector(`.${progressBarClass}`);
  const toggle = player.querySelector(`.${togglePlayBtnClass}`);
  const startBtn = playBtnStartClass
    ? player.querySelector(`.${playBtnStartClass}`)
    : undefined;
  const descr = descriptionClass
    ? player.querySelector(`.${descriptionClass}`)
    : undefined;

  function togglePlay() {
    const method = video.paused ? 'play' : 'pause';
    video[method]();
    if (startBtn) {
      startBtn.style.display = 'none';
    }
    if (descr) {
      descr.style.display = 'none';
    }
  }

  function updateButton() {
    const icon = this.paused ? '►' : '❚ ❚';
    toggle.textContent = icon;
  }

  function handleProgress() {
    const percent = (video.currentTime / video.duration) * 100;
    progressBar.style.flexBasis = `${percent}%`;
  }

  function scrub(e) {
    const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
    video.currentTime = scrubTime;
  }

  if (startBtn) {
    startBtn.addEventListener('click', function (e) {
      video.play();
      startBtn.style.display = 'none';
      if (descr) {
        descr.style.display = 'none';
      }
    });
  }

  video.addEventListener('click', togglePlay);
  video.addEventListener('play', updateButton);
  video.addEventListener('pause', updateButton);
  video.addEventListener('timeupdate', handleProgress);

  toggle.addEventListener('click', togglePlay);

  let mousedown = false;
  progress.addEventListener('click', scrub);
  progress.addEventListener('mousemove', (e) => mousedown && scrub(e));
  progress.addEventListener('mousedown', () => (mousedown = true));
  progress.addEventListener('mouseup', () => (mousedown = false));
}
