export const copy = () => {
  return app.gulp
    .src(app.path.src.data)
    .pipe(app.gulp.dest(app.path.build.data))

    .pipe(app.gulp.src(app.path.src.favicon))
    .pipe(app.gulp.dest(app.path.build.favicon))

    .pipe(app.gulp.src(app.path.src.video))
    .pipe(app.gulp.dest(app.path.build.video));
};
