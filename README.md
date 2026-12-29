Source for my personal website and blog, built with [Jekyll](https://jekyllrb.com) and hosted on GitHub Pages.

## Run locally

1. `bundle install`
2. `bundle exec jekyll serve`
3. Open http://localhost:4000

Pages rebuild as you edit. Restart the server after changing `_config.yml`.

## Add content

- **Post:** add `_posts/YYYY-MM-DD-title.md` with `title`, `description` and `categories`. Optionally add `image` with a photo URL to use as the preview when the post is shared.
- **Project:** add an entry to `_data/projects.yml`.
- **Social link:** add an entry to `social_links` in `_config.yml`.

Colors for light and dark mode are at the top of `assets/main.css`.
