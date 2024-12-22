import svgSprite from 'gulp-svg-sprite';

export const svgToSprite = () => {
  return app.gulp
    .src(`${app.path.src.svgIconsSrc}`, {})
    .pipe(
      app.plugins.plumber(
        app.plugins.notify.onError({
          title: 'SVG',
          message: 'Error: <%= error.message %>',
        }),
      ),
    )
    .pipe(
      svgSprite({
        shape: {
          id: {
            generator: 'icon-%s',
          },
        },
        mode: {
          symbol: {
            sprite: '../sprite.svg', //sprite file name
          },
          // stack: {
          //   sprite: '../sprite.svg', //sprite file name
          // },
        },
      }),
    )
    .pipe(app.gulp.dest(`${app.path.src.svgIconsDest}`));
};
