# CodeSteps
Coding how-tos, theory and glossary. Static site for GitHub Pages.

## Publish
1. Create a repo and upload these files to the root.
2. Settings → Pages → Deploy from branch → `main` / root.
3. Your site appears at `https://USERNAME.github.io/REPO/`.

## Add content
- New how-to: copy any page in `howto/` to `howto/your-topic.html`, then link it in `howto/index.html` and `index.html`.
- New glossary term: add a `<dt>`/`<dd>` pair in `glossary.html`.

## Features
- `playground.html`: live HTML/CSS/JS editor (edit defaults in `script.js`, Reset handler).
- Tips box: put `<div id="tips"></div>` on any page; edit the `tips` list in `script.js`.
- Copy buttons are added automatically to every `<pre>` block.

## Course
`course/` holds the Web Development course (HTML, CSS, JavaScript lessons, references and cheatsheets).
- `course/index.html` is the course contents page. Add new lessons there.
- Lessons use `course/course.css` and load highlight.js from cdnjs for code colors.
