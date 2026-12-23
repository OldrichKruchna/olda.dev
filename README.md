# olda.dev

Source of Olda Kruchna's personal site.

| Folder | What it is | Address |
|---|---|---|
| `home/` | The main page (Astro) | https://olda.dev (not live yet) |
| `blog/` | The blog (Astro, posts as Markdown) | https://blog.olda.dev |

The main page uses the blog's theme (`blog/src/styles/theme.css`) and lists the five latest posts from `blog/src/content/posts/`. Its text and links live in `home/src/site.ts`; a field left as `null` shows as a marked placeholder. Each folder is deployed as a separate Cloudflare Pages project from this one repository.

## Writing a post

1. Copy `blog/src/content/posts/_template.md` to a new file in the same folder, for example `patterns-over-tools.md`. The file name becomes the address: `blog.olda.dev/patterns-over-tools/`.
2. Fill in the header at the top of the file:

   ```yaml
   ---
   title: Patterns over tools
   description: One sentence for the post list and link previews. Optional.
   date: 2027-01-15
   tags: [ai, agents]      # optional
   draft: true             # remove when the post is ready
   ---
   ```

3. Write the post in Markdown below the header. Headings start at `##`. Footnotes (`[^1]`), code blocks, tables, quotes and images (`![alt](./image.png)`, file next to the post) all work. `style-guide.md` shows every element.
4. Posts with `draft: true` are visible in `npm run dev` only. They are left out of the published site, the RSS feed and the sitemap.
5. Remove the draft flag, commit and merge to `main`. The site rebuilds and publishes itself.

## Running it locally

Needs Node 22.

```sh
cd blog           # or: cd home
npm install
npm run dev       # http://localhost:4321, drafts included
npm run build     # production build into blog/dist
npm run preview   # serve the production build
npm run check     # type check
```

## Deploying (Cloudflare Pages)

One-time setup, in the Cloudflare dashboard:

1. Workers & Pages > Create > Pages > Connect to Git, pick `oldrichkruchna/olda.dev`.
2. Project name `olda-blog`, production branch `main`.
3. Build settings: framework preset **Astro**, build command `npm run build`, build output directory `dist`, root directory `blog`.
4. Save and deploy. The site is then live at `olda-blog.pages.dev`, and every pull request gets its own preview address.
5. Custom domain: in the Pages project, Custom domains > add `blog.olda.dev`. Because DNS lives at Squarespace, add one record there: `CNAME blog -> olda-blog.pages.dev`. No existing record changes; mail records stay untouched.

The main page is a second Pages project from the same repository, set up the same way with project name `olda-home` and root directory `home`. It rebuilds on every push to `main`, so a new blog post also shows up in its "Latest writing" list.

## What is in the blog

- `/` lists all posts by year. `/<post>/` is a post. `/tags/<tag>/` lists posts with a tag.
- `/rss.xml` feed, `/sitemap-index.xml`, a 404 page.
- Dark theme only, self-hosted fonts (Newsreader, JetBrains Mono), no JavaScript, no trackers, no external requests.
- Site-wide text and links live in `blog/src/site.ts`.
