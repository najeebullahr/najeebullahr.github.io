/* ==========================================================================
   NAJEEB ULLAH — GITHUB STATISTICS
   Public profile data: GitHub REST API
   Full-year contribution data: grubersjoe GitHub Contributions API (third party)
   Future maintenance: keep element IDs synchronized with github.html.
   ========================================================================== */

// 01. ACCOUNT CONFIGURATION
const GITHUB_USERNAME = "najeebullahr";
const $ = (id) => document.getElementById(id);
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
const safeURL = (value) =>
  /^https:\/\/github\.com\//.test(value) ? value : "https://github.com/";


/* ==========================================================
   02. THEME INITIALIZATION

   PURPOSE:
   - Use the same theme preference as the main portfolio
   - Support light and dark modes
   - Update the theme-toggle icon
   - Improve accessibility
   - Prevent errors if the toggle button is missing
   ========================================================== */

function themeInit() {

  // 01. Read the saved theme preference
  let saved = "light";

  try {
    saved =
      localStorage.getItem("najeeb-portfolio-theme") || "light";
  } catch {
    // Use the default theme if storage is unavailable
  }

  // 02. Apply the selected theme
  document.documentElement.dataset.theme =
    saved === "dark" ? "dark" : "light";

  // 03. Find the theme-toggle button
  const button = $("theme-toggle");

  // Prevent errors if the button is missing
  if (!button) return;

  // 04. Update the icon and accessibility label
  const paint = () => {

    const dark =
      document.documentElement.dataset.theme === "dark";

    button.textContent = dark ? "☀" : "☾";

    button.setAttribute(
      "aria-label",
      dark
        ? "Switch to light theme"
        : "Switch to dark theme"
    );

  };

  // 05. Display the correct initial icon
  paint();

  // 06. Handle theme-toggle clicks
  button.addEventListener("click", () => {

    const mode =
      document.documentElement.dataset.theme === "dark"
        ? "light"
        : "dark";

    // Apply the new theme
    document.documentElement.dataset.theme = mode;

    // Save the preference
    try {
      localStorage.setItem(
        "najeeb-portfolio-theme",
        mode
      );
    } catch {
      // Theme switching still works without storage
    }

    // Update the toggle icon and label
    paint();

  });

}

// 03. FETCH HELPER — Fails visibly on rate limits or temporary outages.
async function fetchJSON(url) {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.json();
}

// 04. PROFILE / PUBLIC REPOSITORIES / RECENT PUBLIC EVENTS
async function loadGitHubProfile(username) {
  const user = encodeURIComponent(username);
  const base = `https://api.github.com/users/${user}`;
  const [profile, repos, events] = await Promise.all([
    fetchJSON(base),
    fetchJSON(`${base}/repos?per_page=100&sort=updated`),
    fetchJSON(`${base}/events/public?per_page=100`),
  ]);

  $("github-login").textContent = `@${profile.login}`;
  $("github-name").textContent = profile.name || profile.login;
  $("github-bio").textContent = profile.bio || "GitHub public profile";
  if (profile.avatar_url) {
    const photo = document.createElement("img");
    photo.src = profile.avatar_url;
    photo.alt = `${profile.login} GitHub avatar`;
    $("github-avatar").replaceChildren(photo);
  }
  $("github-repos").textContent = profile.public_repos;
  $("github-stars").textContent = repos.reduce(
    (sum, repo) => sum + (repo.stargazers_count || 0),
    0,
  );
  $("github-link").href = safeURL(profile.html_url);

  // Primary language counts describe repositories, not individual lines of code.
  const languages = {};
  repos.forEach((repo) => {
    if (repo.language)
      languages[repo.language] = (languages[repo.language] || 0) + 1;
  });
  const highest = Math.max(1, ...Object.values(languages));
  $("github-languages").innerHTML =
    Object.entries(languages)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(
        ([language, count]) =>
          `<div class="language-row"><span>${esc(language)}</span>` +
          `<div class="language-track"><i style="width:${(count / highest) * 100}%"></i></div>` +
          `<b>${count}</b></div>`,
      )
      .join("") || "<p>No repository languages available</p>";

  // Recent events are not equivalent to annual contributions.
  $("github-events").textContent = events.length;
  $("github-pushes").textContent = events.filter(
    (event) => event.type === "PushEvent",
  ).length;
  $("github-prs").textContent = events.filter(
    (event) => event.type === "PullRequestEvent",
  ).length;
  $("github-repo-list").innerHTML =
    repos
      .slice(0, 6)
      .map(
        (repo) =>
          `<a class="repo-row" href="${safeURL(repo.html_url)}" target="_blank" rel="noopener noreferrer">` +
          `<strong>${esc(repo.name)}</strong><span>★ ${repo.stargazers_count || 0} · ${esc(repo.language || "Other")}</span></a>`,
      )
      .join("") || "<p>No public repositories found.</p>";
}

// 05. FULL-YEAR CONTRIBUTION HISTORY AND STREAKS
function formatDateUTC(date) {
  return date.toISOString().slice(0, 10);
}

function calculateStreaks(days) {
  let longest = 0;
  let running = 0;
  for (const day of days) {
    running = day.count > 0 ? running + 1 : 0;
    longest = Math.max(longest, running);
  }
  // Github's current streak may continue from yesterday if today is inactive.
  const today = new Date();
  const todayUTC = new Date(
    Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()),
  );
  const todayKey = formatDateUTC(todayUTC);
  const yesterdayKey = formatDateUTC(new Date(todayUTC.getTime() - 86400000));
  const byDate = new Map(days.map((day) => [day.date, day.count]));
  let cursor = byDate.get(todayKey) > 0 ? todayKey : yesterdayKey;
  let current = 0;
  while ((byDate.get(cursor) || 0) > 0) {
    current++;
    const date = new Date(`${cursor}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() - 1);
    cursor = formatDateUTC(date);
  }
  return { current, longest };
}

async function loadAnnualContributions(username) {
  const user = encodeURIComponent(username);
  const endpoint = `https://github-contributions-api.jogruber.de/v4/${user}?y=last`;
  const payload = await fetchJSON(endpoint);
  if (!Array.isArray(payload.contributions))
    throw new Error("Contribution data has an unexpected format");

  const now = new Date();
  const end = new Date(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()),
  );
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 364);
  const values = new Map(
    payload.contributions.map((entry) => [
      entry.date,
      {
        count: Number(entry.count) || 0,
        level: Math.max(0, Math.min(4, Number(entry.level) || 0)),
      },
    ]),
  );
  const days = [];
  for (
    let cursor = new Date(start);
    cursor <= end;
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  ) {
    const date = formatDateUTC(cursor);
    days.push({ date, ...(values.get(date) || { count: 0, level: 0 }) });
  }

  // Fill the week-aligned calendar with blank cells before the first day.
  const leading = start.getUTCDay();
  const cells = Array.from(
    { length: leading },
    () => '<span class="heat heat-empty" aria-hidden="true"></span>',
  );
  for (const day of days) {
    cells.push(
      `<span class="heat level-${day.level}" title="${day.date}: ${day.count} contributions" ` +
        `aria-label="${day.date}: ${day.count} contributions"></span>`,
    );
  }
  $("github-heatmap").innerHTML = cells.join("");
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const streaks = calculateStreaks(days);
  $("github-year-total").textContent = total.toLocaleString();
  $("github-current-streak").textContent = streaks.current;
  $("github-longest-streak").textContent = streaks.longest;
  $("github-contribution-note").textContent =
  `Last 365 days · ${formatDateUTC(start)} to ${formatDateUTC(end)} · Source: GitHub contribution data via a third-party API`;
}

// 06. STARTUP — Independent requests prevent the third-party calendar from
// disabling the otherwise-working GitHub REST profile and repository section.
themeInit();
const username = GITHUB_USERNAME.trim();
if (username && username !== "YOUR_GITHUB_USERNAME") {
  loadGitHubProfile(username).catch((error) => {
    $("github-bio").textContent =
      `GitHub profile data unavailable: ${error.message}`;
  });
  loadAnnualContributions(username).catch((error) => {
    $("github-heatmap").textContent =
      "Annual contributions are temporarily unavailable.";
    $("github-contribution-note").textContent =
      `Calendar unavailable: ${error.message}`;
  });
}
