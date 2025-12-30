module.exports = {
  plugins: [
    // Use the new PostCSS plugin package required by Tailwind v4
    require('@tailwindcss/postcss')(),
    require('autoprefixer')(),
  ],
}
