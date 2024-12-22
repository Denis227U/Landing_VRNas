// Основной модуль
import gulp from 'gulp';
// Импорт путей
import { path } from './gulp/config/path.js';
// Импорт общих плагинов
import { plugins } from './gulp/config/plugins.js';

// Импорт задач
import { copy } from './gulp/tasks/copy.js';
import { reset } from './gulp/tasks/reset.js';
import { html } from './gulp/tasks/html.js';
import { server } from './gulp/tasks/server.js';
import { scss } from './gulp/tasks/scss.js';
import { js } from './gulp/tasks/js.js';
import { images } from './gulp/tasks/images.js';

// import { otfToTtf, ttfToWoff, fontsStyle } from './gulp/tasks/fonts.js';
import { font, filterFonts } from './gulp/tasks/fonts.js';

import { svgToSprite } from './gulp/tasks/svgToSprite.js';
import { zip } from './gulp/tasks/zip.js';

// Передаем значения в глобальную переменную
global.app = {
  isBuild: process.argv.includes('--build'),
  isDev: !process.argv.includes('--build'),
  path: path,
  gulp: gulp,
  plugins: plugins,
};

// Наблюдатель за изменениями в файлах
function watcher() {
  gulp.watch(path.watch.data, copy);
  gulp.watch(path.watch.html, html);
  gulp.watch(path.watch.scss, scss);
  gulp.watch(path.watch.js, js);
  gulp.watch(path.watch.images, images);
}

// Последовательная обработка шрифтов
// const fonts = gulp.series(otfToTtf, ttfToWoff, fontsStyle);
const fonts = gulp.series(font, filterFonts);

const mainTasks = gulp.series(
  fonts,
  images,
  gulp.parallel(copy, html, scss, js),
);

// Построение сценариев выполения задач
const dev = gulp.series(reset, mainTasks, gulp.parallel(watcher, server));
const build = gulp.series(reset, mainTasks);
const deployZIP = gulp.series(reset, mainTasks, zip);

export { svgToSprite };
export { dev };
export { build };
export { deployZIP };

// Выполнение сценария по умолчанию
gulp.task('default', dev);
