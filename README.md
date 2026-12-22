# nachiketbapat.com

The site rebuilds itself about a minute after any change to this repository.

## Add an article

1. Open the folder `src/blog` on GitHub and choose **Add file**, then **Create new file**.
2. Name it with the date and a short title: `2027-01-05-my-title.md`. The page's date comes from this name.
3. Paste this at the top, then your article under it:

```
---
title: "My title"
summary: "One line shown in the list of articles."
---

The article starts here. A blank line starts a new paragraph.
```

4. Choose **Commit changes**.

## Add a lesson

Same steps in the folder `src/thinking`, with one more line under `summary`:

```
youtube: "VIDEO_CODE"
```

The code is the part after `watch?v=` in the video's address.

## Change a book's links

Edit `src/_data/books.json`. A book with an empty `links` list shows the common shop links from `src/_data/site.json`. Google Books and Pothi are listed there with an empty `url`: fill it in and the link appears on the site. To give a book its own links:

```
"links": [
  { "language": "Marathi", "format": "print", "shop": "Pothi", "url": "https://..." }
]
```
