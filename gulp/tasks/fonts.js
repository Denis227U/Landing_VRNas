import fonter from 'gulp-fonter';
import ttf2woff2 from 'gulp-ttf2woff2';
import del from 'del';

export const font = () => {
  return (
    app.gulp
      // .src(`${app.path.srcFolder}/fonts/*.ttf`, {})
      .src(`${app.path.srcFolder}/fonts/*.*`, {})
      .pipe(
        app.plugins.plumber(
          app.plugins.notify.onError({
            title: 'FONTS',
            message: 'Error: <%= error.message %>',
          }),
        ),
      )
      .pipe(
        fonter({
          // formats: ['ttf', 'woff', 'eot', 'svg'],
          formats: ['ttf', 'woff'],
        }),
      )
      .pipe(app.gulp.dest(`${app.path.build.fonts}`))
      .pipe(ttf2woff2())
      .pipe(app.gulp.dest(`${app.path.build.fonts}`))
  );
};

export const filterFonts = () => {
  return del([`${app.path.build.fonts}/*.ttf`]);
};
