const langSelect = document.getElementById("langSelect");
      const statePlaceholder = document.getElementById("statePlaceholder");
      const stateLoading = document.getElementById("stateLoading");
      const stateError = document.getElementById("stateError");
      const stateResults = document.getElementById("stateResults");
      const repoList = document.getElementById("repoList");
      const btnRetry = document.getElementById("btnRetry");
      const btnRefresh = document.getElementById("btnRefresh");

      const LANG_COLORS = {
        JavaScript: "#f5c842",
        TypeScript: "#2b7489",
        Python: "#3572a5",
        Rust: "#dea584",
        Go: "#00add8",
        "C++": "#f34b7d",
        Java: "#b07219",
        Kotlin: "#a97bff",
        Swift: "#f05138",
        Ruby: "#701516",
        PHP: "#4f5d95",
      };

      function showState(name) {
        [statePlaceholder, stateLoading, stateError, stateResults].forEach(
          (s) => s.classList.remove("active"),
        );
        document.getElementById("state" + name).classList.add("active");
      }

      function fmtNum(n) {
        if (n >= 1000) return (n / 1000).toFixed(1) + "k";
        return n;
      }

      async function fetchRepos(lang) {
        const q = encodeURIComponent(`language:${lang}`);
        const sort = ["stars", "forks"][Math.floor(Math.random() * 2)];
        const page = Math.floor(Math.random() * 3) + 1;
        const url = `https://api.github.com/search/repositories?q=${q}&sort=${sort}&per_page=5&page=${page}`;
        // const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
        // Makes the HTTP request. The Accept header tells GitHub's API "respond in your official JSON format". It works without it, but it's the recommended header per GitHub's docs.
        const res = await fetch(url);
        if (!res.ok) throw new Error("GitHub API error");
        const data = await res.json();
        return data.items || [];
      }

      function renderRepos(repos) {
        repoList.innerHTML = "";
        if (!repos.length) {
          repoList.innerHTML =
            '<div style="padding:24px;text-align:center;color:#7a7a72;font-size:.9rem;font-weight:600;">No repositories found.</div>';
          return;
        }
        console.log(repos);
        repos.forEach((repo, i) => {
          const lang = repo.language || "Unknown";
          const color = LANG_COLORS[lang] || "#aaa";
          const div = document.createElement("div");
          div.className = "repo-item";
          div.style.animationDelay = `${i * 60}ms`;
          div.innerHTML = `
            <div class="repo-header">
              <span class="repo-name">${escHtml(repo.name)}</span>
              <a class="repo-link-icon" href="${repo.html_url}" target="_blank" rel="noopener">↗</a>
            </div>
            ${repo.description ? `<p class="repo-desc">${escHtml(repo.description)}</p>` : ""}
            <div class="repo-meta">
              <span class="lang-tag">
                <span class="lang-dot" style="background:${color}"></span>
                ${escHtml(lang)}
              </span>
              <span class="meta-stat">★ ${fmtNum(repo.stargazers_count)}</span>
              <span class="meta-stat">⑂ ${fmtNum(repo.forks_count)}</span>
              ${repo.open_issues_count != null ? `<span class="meta-stat">◎ ${fmtNum(repo.open_issues_count)}</span>` : ""}
            </div>`;
          repoList.appendChild(div);
        });
      }

      function escHtml(str) {
        return String(str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      let lastLang = "";

      async function load(lang) {
        if (!lang) {
          showState("Placeholder");
          return;
        }
        lastLang = lang;
        showState("Loading");
        try {
          const repos = await fetchRepos(lang);
          renderRepos(repos);
          showState("Results");
        } catch {
          showState("Error");
        }
      }

    langSelect.addEventListener("change", () => load(langSelect.value));
      btnRetry.addEventListener("click", () => load(lastLang));
      btnRefresh.addEventListener("click", () => load(lastLang));
