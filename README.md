# 🐙 GitHub Repository Finder

A clean, minimal web app to discover top GitHub repositories by programming language — built with pure HTML, CSS, and JavaScript. No frameworks, no dependencies.

---

## 📸 Preview

| Placeholder | Loading | Error | Results |
|---|---|---|---|
| Select a language to begin | Animated dots while fetching | Red error card with retry | Repo cards with stats |

---

## ✨ Features

- 🔍 Search repositories by programming language
- ⭐ Sorted by stars by default
- 📄 Shows repo name, description, language, stars, forks, and open issues
- 🔁 Refresh button to load a new set of results
- ⚠️ Error state with retry button
- 🎨 Language color dots (matching GitHub's official colors)
- 🔗 Direct link to each repository on GitHub

---
## 📸 Screenshots

### 🟢 Starting Page
![Starting Page](starting-page.png)

### ⏳ Loading Page
![Loading Page](loading-page.png)

### ✅ Result Page
![Result Page](result-page.png)
## 🗂️ Project Structure

```
github-repo-finder/
├── index.html       # Markup and structure
├── style.css        # All styling
├── script.js        # Logic and GitHub API calls
└── README.md
```

---

## 🚀 Getting Started

No installation needed. Just open the file in your browser:

```bash




## 🌐 API Used

This project uses the public **GitHub REST API** — no API key required.

```
GET https://api.github.com/search/repositories?q=language:{lang}&sort=stars&order=desc&per_page=5
```

> **Note:** The GitHub API has a rate limit of **60 requests/hour** for unauthenticated requests. If you hit the limit, you'll see the error state. Wait a minute and retry.

---

## 🛠️ Built With

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- [GitHub REST API](https://docs.github.com/en/rest)
- [Font Awesome](https://fontawesome.com/) (icons)
- [Google Fonts](https://fonts.google.com/) — Syne + DM Mono

---

## 📖 How It Works

1. User selects a language from the dropdown
2. JS calls the GitHub Search API with that language as a filter
3. Response is parsed and repo cards are rendered into the DOM
4. Refresh fetches a new batch of results
5. Any API failure triggers the error state with a retry button

---

## 🙌 Acknowledgements

- [GitHub REST API Docs](https://docs.github.com/en/rest/search/search#search-repositories)

---

## 📄 License

MIT — free to use, modify, and distribute.