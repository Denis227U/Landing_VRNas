const isDevelopment = process.env.NODE_ENV !== 'production';

module.exports = {
  plugins: [
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(
        isDevelopment ? 'development' : 'production',
      ),
    }),
  ],
};
