# Najeeb Ullah — GitHub Pages Portfolio Starter

This is an independent, responsive HTML/CSS/JavaScript portfolio starter based on the layout discussed with ChatGPT. No framework, database, or installation required.

## Version 2 updates

- Navbar: **Home** instead of NU; Contact replaced by **GitHub**.
- Separate `github.html` with profile, public repositories, languages, recent public activity, and repository links.
- **Important:** Open `assets/js/github.js` and replace `YOUR_GITHUB_USERNAME` with your exact GitHub username. GitHub public API data is live, and its unauthenticated rate limits may apply. The recent-activity chart is a 91-day view of returned public events, not an all-time or complete annual contribution history.
- Project, publication, conference, certificate, and award totals are calculated from the entries in `assets/js/main.js`, not hardcoded.
- Semester tabs: Master's 1st Fall, 1st Spring, 2nd Fall, 2nd Spring.
- Light/dark theme button; preference is remembered in the browser.
- Compact footer inspired by the supplied screenshot.

## Version 3 updates

- Desktop navigation links are centered between **Home** on the left and the theme button on the right.
- Pagination appears automatically when there are more entries than fit on one page. It uses left/right arrows, clickable dots, and a page number.
- Default page sizes: Education 4, Research Projects 3, Publications 5, Conferences 3, Certifications & Awards 3, and Master's Courses 3.
- If a section has only one page of content, the pagination is hidden. Add additional entries to the arrays in `assets/js/main.js` and the controls will appear automatically.

## Install in your existing Windows project

1. Extract the ZIP.
2. Open the extracted `portfolio-starter` folder.
3. Copy its **contents** into `F:\najeebullah.github.io`. Do not nest the folder itself.
4. Your existing empty `index.html`, `assets/css/style.css`, and `assets/js/main.js` should be replaced with the provided starter files. Back up any files you have already edited before copying.
5. Open `index.html` in a browser, or use VS Code Live Server.

## Add your real profile and banner images

Place:
- `assets/images/profile/profile.jpg`
- `assets/images/background/banner.jpg`

Append this to `assets/css/style.css`:

```css
.portrait { background: url('../images/profile/profile.jpg') center/cover no-repeat; }
.portrait span { display: none; }
.banner-placeholder { background: linear-gradient(#ffffffaa,#ffffffdd), url('../images/background/banner.jpg') center/cover no-repeat; }
.banner-placeholder small { display: none; }
```

## Add PDF and PPTX presentations

For example, save:

- `assets/docs/courses/semester-3/healthcare-informatics/presentation.pdf`
- `assets/docs/courses/semester-3/healthcare-informatics/presentation.pptx`

Then edit the matching course object in `assets/js/main.js`:

```js
{semester:"3",title:"Healthcare Informatics (M5168)",
 description:"Course presentation",
 pdf:"assets/docs/courses/semester-3/healthcare-informatics/presentation.pdf",
 pptx:"assets/docs/courses/semester-3/healthcare-informatics/presentation.pptx"}
```

Use PDFs for easy browser viewing, and PPTX files for optional downloads.

## Before publication

- Review dates, exact degree name, and descriptions.
- Replace example email, GitHub, and LinkedIn links.
- Add only verified publication statuses and publicly shareable files.
- Obtain permission before uploading restricted coursework, patient data, or unpublished research.
- The existing empty `data/` and `projects/` files in your Windows folder may remain. This starter does not use them yet.
