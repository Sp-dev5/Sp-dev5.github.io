# Portfolio

Static site on GitHub Pages. No build step on your side: GitHub runs Jekyll and serves the result.

## Add or change a project

Edit `_data/projects.yml` and commit. That is the only file you touch.

- `kind: solo` shows as a full card under **My projects**. `kind: team` shows as one line in the **Also built with teams** sidenote.
- `status: building` gives a smaller "Building now" card. Change it to `shipped` when it is done, and add `summary`, `highlights`, `image` and `links`.
- `order` sets position within its section. `hidden: true` keeps an entry off the site.
- Screenshots go in `assets/img/`. Use `.webp` under ~150 KB so the page stays fast.

Your name, headline, email and links live in `_config.yml`.

## Publish

1. The repository must be public and named `Sp-dev5.github.io`.
2. Settings → Pages → Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site is live at https://sp-dev5.github.io within a minute or two of each push.

## Preview locally (optional)

```
gem install jekyll
jekyll serve
```
