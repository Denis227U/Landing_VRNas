import { createVideoControls } from './video-controls.js';

export function getStarted() {
  createVideoControls(
    'get-started__video',
    'get-started__video-viewer',
    'video-controls__progress',
    'video-controls__progress-bar',
    'video-controls__play-btn--toggle',
    'get-started__video-play-icon',
    'get-started__video-desc',
  );
}
