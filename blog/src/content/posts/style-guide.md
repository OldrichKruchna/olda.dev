---
title: 'Placeholder: what a post looks like here'
description: A sample post that shows every piece of formatting the blog supports. Delete it before launch.
date: 2026-12-21
tags: [meta]
---

This is a placeholder so the design can be reviewed with real text in it. It is not an article, and it should be deleted once the first real post exists. Everything below is plain Markdown.

## Paragraphs and emphasis

Body text is set in a serif face at a comfortable measure, because long essays are meant to be read rather than scanned. You can use *italics* for emphasis, **bold** for the few things that must not be missed, and [links](https://olda.dev) that stay quiet until you hover over them.

A claim that needs a source or an aside gets a footnote.[^1] Footnotes are collected at the end of the post and link back to where they came from.

## Lists

Unordered lists work for things without a sequence:

- Tools change every few months.
- Patterns stay useful for years.
- Good notes outlive both.

Numbered lists work for steps:

1. Write the draft with `draft: true` in the header.
2. Read it once more the next morning.
3. Remove the draft flag and merge.

## Quotes

> The purpose of writing is to find out what you think. If the sentence will not come out straight, the thought is not finished yet.

## Code

Inline code looks like `npm run dev`. Longer snippets get syntax highlighting:

```ts
type Post = {
  title: string;
  date: Date;
  tags: string[];
};

export function latest(posts: Post[], count = 5): Post[] {
  return [...posts].sort((a, b) => b.date.valueOf() - a.date.valueOf()).slice(0, count);
}
```

### Smaller headings

Third-level headings split a long section without shouting.

## Tables

| Element | Markdown | Use it for |
|---|---|---|
| Heading | `## Title` | Sections of a post |
| Footnote | `[^1]` | Sources and asides |
| Rule | `---` | A change of subject |

---

That is everything. Images work too: put the file next to the post and reference it with `![description](./image.png)`.

[^1]: This is a footnote. It can hold a sentence or two, a link, or a reference.
