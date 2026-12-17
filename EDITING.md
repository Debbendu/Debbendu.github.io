# How to update your website yourself

You only need the GitHub website. No coding tools, nothing to install.

Your site: <https://debbendu.github.io>
Your files: <https://github.com/Debbendu/Debbendu.github.io>

## The two basic moves

**To change a file:** open it on GitHub, click the pencil icon (top right of the file), make your change, then click the green **Commit changes** button twice.

**To add a new file:** open the folder, click **Add file**, then:

- **Create new file** for text (a new presentation, a new paper), or
- **Upload files** for pictures.

Then click **Commit changes**.

After every commit, the site updates by itself in about 2 to 3 minutes. To watch it, open the **Actions** tab. A green tick means it worked. A red X means something in your edit is wrong, and the live site stays as it was until you fix it (see "If something goes wrong" at the end).

## 1. Change your bio (home page)

File: `src/content/pages/about.md`

Edit the text with the pencil icon. Some formatting you can use:

- `**bold text**` gives **bold text**
- `*italic text*` gives _italic text_
- A line starting with `-` becomes a bullet point
- A line starting with `##` becomes a heading

The short line under your name in the left sidebar is in `src/data/siteConfig.ts`, on the line that starts with `bio:`.

## 2. Change your profile photo

Folder: `public/images/`

1. Name your photo exactly `profile.jpg`.
2. Open the `public/images` folder, click **Add file**, then **Upload files**, and drop the photo in.
3. Commit. It replaces the old one.

A square photo looks best, because it shows in a circle.

## 3. Add a new presentation

Folder: `src/content/talks/`

1. Open the folder, click **Add file**, then **Create new file**.
2. Name it something short with dashes and `.md` at the end, for example `agu-2027-green-infrastructure.md`.
3. Paste this in and change the words:

```markdown
---
title: 'Title of Your Presentation'
date: 2027-12-15
role: collaborative
type: 'Oral presentation'
venue: 'AGU Annual Meeting 2027, San Francisco, CA'
image: /images/talks/agu-2027-poster.jpg
links:
  - label: Abstract
    url: https://example.com/your-abstract-link
---

Authors: **Saha, D.**, Coauthor, A., & Coauthor, B.

One or two sentences about what you presented.
```

- `role: collaborative` puts it under "Collaborative presentations" (you are a coauthor). Leave the `role` line out for your own presentations.
- `type` can be `'Oral presentation'`, `'Poster'`, `'Online poster'`, or anything you like.
- Don't have a picture yet? Delete the `image:` line.
- Don't have a link? Delete the `links:` line and the two lines under it.
- To add a picture, upload it into `public/images/talks/` first. Then use the same file name in the `image:` line.

## 4. Add a publication (with DOI)

Folder: `src/content/publications/`

Create a new file such as `sherpur-flood-susceptibility-2027.md` and paste:

```markdown
---
title: 'Title of the Paper'
date: 2027-03-01
category: journals
venue: 'Journal of Hydrology'
citation: 'Saha, D., Coauthor, A., & Coauthor, B. (2027). Title of the Paper. *Journal of Hydrology*, 600, 123456.'
doi: 10.1016/j.jhydrol.2027.123456
---

A short summary of the paper in plain words.
```

- `category` is `journals` for a journal article and `conferences` for a proceedings paper.
- Write only the DOI itself after `doi:` (the part that starts with `10.`). The site makes the DOI button for you.

**Updating the Sherpur paper when it is published:** open `src/content/publications/flood-susceptibility-sherpur.md`. Find the line `# doi: 10.xxxx/xxxxx`, delete the `#` at the start, and put in the real DOI. Also change "Under review (minor revision)" in the `citation:` line to the volume and page details.

## 5. Add photos to the Gallery

Folder: `public/images/gallery/`

**Quick way:** upload the photo into that folder. It appears on the Gallery page right away, and the file name becomes the caption. So name it well, for example `Cranford-site-visit-with-township-staff.jpg`.

**Nicer way (your own caption and section):** after uploading, open `src/data/gallery.ts`. Inside the list at the bottom (between `[` and `]`), add:

```ts
  {
    file: 'Cranford-site-visit-with-township-staff.jpg',
    caption: 'Site visit with Cranford Township staff, fall 2026',
    section: 'community',
  },
```

The sections are:

- `conferences`: conferences and presentations
- `community`: working with communities and agencies (township, NJOEM)
- `field`: field work and site visits
- `research`: research figures and model screenshots

## 6. Add a picture to a research project

Folder: `src/content/portfolio/`

1. Upload the picture into `public/images/projects/`.
2. Open the project file, for example `cranford-flood-model.md`.
3. Find the line `# image: /images/projects/your-picture.jpg`. Delete the `#` at the start and put in your file name.

## 7. Add a conference, certificate, or community activity

These all live in the same folder: `src/content/portfolio/`. The `kind:` line decides which page they show on:

- `kind: conference` shows on **Conferences**
- `kind: certification` shows on **Certifications**
- `kind: community` shows on **Community Work**
- `kind: research` shows on **Research**

Example (a new certificate). Create `src/content/portfolio/cert-fe-exam.md` and paste:

```markdown
---
title: 'Name of the Certificate or Course'
date: 2027-01-20
kind: certification
timeline: 'January 2027'
venue: 'Organization that gave it'
description: 'One line about it.'
image: /images/certificates/my-certificate.jpg
---

- Any details, like hours or credits.
```

Pictures for these go in `public/images/certificates/`, `public/images/conferences/` or `public/images/community/`. Every existing entry already has a line `# image: ...`. Delete the `# ` and put in your file name.

## About photos from your iPhone

- Big photos still work, but they make the site slow. Try to keep each one under about 1 MB.
- Easy fix: open <https://squoosh.app> in your browser, drop the photo in, set the format to **MozJPEG**, and download the smaller copy.
- iPhone HEIC photos may not show in some browsers. Upload JPG, or change your iPhone to save JPG: **Settings > Camera > Formats > Most Compatible**.
- Or just send the photos to Claude, which will resize and add them for you.
- Before you post photos of meetings, check that the people in them are okay with being on a public website.

## Rules that prevent most mistakes

1. Keep the `---` lines at the top and bottom of the header block in each file.
2. Put titles inside single quotes: `title: 'My Title'`.
3. If a title has an apostrophe, write it twice: `'Governor''s Water Conference'`.
4. Write dates as year-month-day: `2027-12-15`.
5. Use spaces, not tabs, at the start of lines. Keep the same indentation as the examples.
6. File names: no spaces, use dashes. Picture names are case sensitive, so `Photo.JPG` and `photo.jpg` are different files.

## If something goes wrong

Open the **Actions** tab, click the run with the red X, and look for the line that names a file. That file usually has a missing quote, a missing `---`, or a date in the wrong format. Fix it with the pencil icon and commit again.

You can also undo a change. Open the file, click **History**, find the last good version, and copy its text back.
