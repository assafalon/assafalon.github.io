# Assaf's Recipes

The site is built by GitHub Pages (Jekyll) every time you push to `main`, so there's nothing to build or install.

## Add a recipe

**From the website, on your phone or laptop:** click **"+ Add a recipe"** in the footer of any page (you need to be logged in to GitHub).
GitHub opens a new file in `_recipes/` with a template already filled in. Change the filename (e.g. `shakshuka.md`), fill in the recipe, and click **Commit changes**. It goes live about a minute later.

**On your computer:** copy `_templates/recipe.md` into `_recipes/`, rename it, edit, then commit and push.

A recipe file looks like this:

```markdown
---
title: Shakshuka
category: everyday        # everyday, baking, casserole, soups or cocktails
title_he: שקשוקה           # optional
yield: Serves 4           # optional
image: /pictures/shakshuka.jpg   # optional
---

## Ingredients

- 2 tbsp olive oil
- 6 eggs

## Instructions

1. First step.
2. Second step.

<!-- hebrew -->

## רכיבים
...
```

- `- ` lines become tick-off ingredients and `1. ` lines become numbered steps.
- `### Heading` makes a small sub-heading, e.g. "Dry ingredients".
- Anything after `<!-- hebrew -->` becomes a separate עברית tab. If you're not writing a Hebrew version, leave the marker out.
- If the whole recipe is in Hebrew, add `lang: he`.
- A recipe can be in several categories: `category: [everyday, soups]`. The first one listed is its main category, which sets its tile color and the "More …" suggestions.
- The filename sets the address: `_recipes/shakshuka.md` is published at `/shakshuka.html`.

## Photos

Put photos in `pictures/` (on GitHub: **Add file → Upload files**), then point to them with `image: /pictures/your-photo.jpg`.
Use `gallery:` for extra photos (see `pumpkin_bread.md`). If a photo isn't yours, add an `image_credit:` (see `whiskey_sour.md`).
Recipes without a photo get a colored tile with their first letter.

## Categories

Categories are listed in `_data/categories.yml`. To add one, add an entry there. That's enough for it to show up on the home page and in the menu.
To also give it its own page, copy `soups.html` to `<new-id>.html` and change `category:` (and `title:`) to match. Until that page exists, its links go to its section on the home page.

## Videos as steps

See `_recipes/sourdough.md`. Each `steps:` entry can have a title, text, a video and a thumbnail.

## Preview locally (optional)

`bundle exec jekyll serve` if you have Jekyll installed. Otherwise just push and check the live site.
