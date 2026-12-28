# Split the Bills

The code behind [splitthebills.org](https://splitthebills.org), a site for single women paying every bill on one income. It has a dating swipe quiz, a singles tax calculator, a map of single women by state, and researched articles, with jokes.

It's plain HTML, CSS and JavaScript with no framework and no packages to install. A small Cloudflare Worker saves quiz totals, article reactions and the two forms.

## Build it

You need Node 18 or newer.

```
node site/build.mjs
```

That makes two folders, which aren't kept in this repo:

- `site/preview/` is a copy to try. Open `index.html` in a browser. It saves nothing, and its quiz can show made-up example numbers, labeled as such.
- `site/live/` is what runs on the website: the pages in `public/`, plus the Worker code.

The build stops with an error if a piece has changed in a way it doesn't expect. To also stop it when certain private words turn up in the finished site, set `PRIVATE_WORDS`, for example `PRIVATE_WORDS='first word|second word' node site/build.mjs`.

## What's where

| Folder | What it holds |
| --- | --- |
| `site/` | The build script, the homepage, forms, privacy page, sounds and Worker code |
| `quiz/` | The swipe quiz, and the Worker that counts answers |
| `calculator/` | The singles tax calculator, and median pay by ZIP code |
| `singles-map/` | The map, its state shapes and its numbers |
| `articles/` | The articles and their drawings |
| `design-system/` | Shared colors, buttons, wallpaper, drawings and fonts |
| `logo/` | The logo and icons |

Edit the pieces in these folders, never the built files. After adding an article or changing its title or drawing, run `node site/share-pictures.mjs` before building. It makes the picture people see when they share the article, and it needs Playwright and Chrome.

## Run your own copy

1. Create a Cloudflare D1 database and put its id in `quiz/counter/wrangler.jsonc`, in place of `YOUR-D1-DATABASE-ID`. Change the web address there and in `site/build.mjs` too.
2. Create the tables from `quiz/counter/schema.sql`, `site/src/answers/schema.sql` and `site/src/reactions/schema.sql`.
3. Run the build, then deploy from `site/live/` with Wrangler.

## Where the numbers come from

Pay by ZIP code and the counts of single women come from the US Census Bureau's American Community Survey. The calculator and each article list their own sources on the page.

The fonts, Spicy Rice and Sniglet, are used under the SIL Open Font License. Their licenses are beside the font files.
