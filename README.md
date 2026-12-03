# Portfolio

Static site on GitHub Pages. GitHub runs Jekyll and serves the result, so there is no build step on your side.

## Add or change a project

Edit `_data/projects.yml` and commit. That is the only file you touch.

- A `solo` project with `status: shipped` gets its own stop on the road, its own hanging sign, and (if it is the first one) the proof line in the hero. Give it `stats`, `steps` and `links`.
- A `solo` project with `status: building` shows as a card under **Building now**. Give it `when` (the dates) and a one-line `tagline`. When it ships, change the status and add its numbers.
- `kind: team` shows as one line under **Built with teams**.
- `hidden: true` keeps an entry off the site. Hidden "building" entries still count in "two more on the road".
- `order` sets position within its section.

Your name, role line, about text, skills, email, links and resume live in `_config.yml`. The resume PDF is `assets/files/Shaivi-Prasad-CV.pdf`.

## Publish

Settings, then Pages: deploy from branch `main`, folder `/ (root)`. The site updates at https://sp-dev5.github.io a minute or two after each push.

## Preview locally (optional)

```
gem install jekyll
jekyll serve
```
