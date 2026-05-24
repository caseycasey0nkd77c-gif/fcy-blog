# FCY Blog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and publish the first version of Fei Chenyang's personal blog as a static HTML/CSS/JavaScript site.

**Architecture:** The site is a single static page with semantic HTML, responsive CSS, and optional JavaScript enhancement. It is designed to open directly from `index.html` locally and publish from the repository root via GitHub Pages.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Git, GitHub Pages.

---

## File Structure

- Create: `C:\Users\fcy16\Documents\FCY_BLOG\.gitignore`
  - Keeps brainstorming scratch files and local OS/editor noise out of Git.
- Create: `C:\Users\fcy16\Documents\FCY_BLOG\index.html`
  - Holds the full blog content and semantic page structure.
- Create: `C:\Users\fcy16\Documents\FCY_BLOG\styles.css`
  - Holds all visual styling and responsive layout rules.
- Create: `C:\Users\fcy16\Documents\FCY_BLOG\script.js`
  - Adds optional progressive enhancement only.
- Create: `C:\Users\fcy16\Documents\FCY_BLOG\README.md`
  - Documents the project purpose, stack, local usage, deployment URL, and next steps.
- Keep: `C:\Users\fcy16\Documents\FCY_BLOG\docs\superpowers\specs\2026-05-24-fcy-blog-design.md`
  - Approved design spec.

## Task 0: Install And Configure Git

**Files:**
- No project files changed.

- [ ] **Step 1: Install Git for Windows**

Download Git for Windows from the official Git website:

```text
https://git-scm.com/download/win
```

Installer choices for a beginner:

```text
Use Git from Git Bash only or from the command line: choose the default recommended option.
Choosing the default editor: choose Visual Studio Code if installed, otherwise Vim is acceptable but less beginner-friendly.
Line endings: choose "Checkout Windows-style, commit Unix-style line endings".
Credential helper: keep Git Credential Manager enabled.
All other options: keep defaults.
```

- [ ] **Step 2: Restart the terminal**

Close PowerShell/Codex terminal windows and open a new PowerShell window so `git` is added to `PATH`.

- [ ] **Step 3: Verify Git is available**

Run:

```powershell
git --version
```

Expected:

```text
git version ...
```

- [ ] **Step 4: Configure commit identity**

Run these commands once. Use the real display name for commits. For email, use the email attached to the GitHub account, or use GitHub's private no-reply email copied from GitHub Settings -> Emails.

```powershell
git config --global user.name "费辰阳"
git config --global user.email "你的GitHub邮箱或GitHub提供的noreply邮箱"
git config --global init.defaultBranch main
git config --global core.autocrlf true
```

- [ ] **Step 5: Verify Git config**

Run:

```powershell
git config --global --list
```

Expected output includes:

```text
user.name=费辰阳
user.email=...
init.defaultbranch=main
core.autocrlf=true
```

## Task 1: Add Project Hygiene

**Files:**
- Create: `C:\Users\fcy16\Documents\FCY_BLOG\.gitignore`

- [ ] **Step 1: Run a failing check**

Run:

```powershell
if (Test-Path ".gitignore") { Write-Output "PASS" } else { Write-Error ".gitignore missing"; exit 1 }
```

Expected:

```text
.gitignore missing
```

- [ ] **Step 2: Create `.gitignore`**

Create `C:\Users\fcy16\Documents\FCY_BLOG\.gitignore` with:

```gitignore
.superpowers/
.DS_Store
Thumbs.db
desktop.ini
*.log
```

- [ ] **Step 3: Verify `.gitignore` exists**

Run:

```powershell
Get-Content ".gitignore"
```

Expected:

```text
.superpowers/
.DS_Store
Thumbs.db
desktop.ini
*.log
```

## Task 2: Build The Static Blog Page

**Files:**
- Create: `C:\Users\fcy16\Documents\FCY_BLOG\index.html`

- [ ] **Step 1: Run a failing check**

Run:

```powershell
if (Test-Path "index.html") { Select-String -Path "index.html" -Pattern "费辰阳的个人博客" -Quiet } else { Write-Error "index.html missing"; exit 1 }
```

Expected:

```text
index.html missing
```

- [ ] **Step 2: Create `index.html`**

Create `C:\Users\fcy16\Documents\FCY_BLOG\index.html` with:

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>费辰阳的个人博客</title>
  <meta name="description" content="费辰阳从大学新生开始，记录从零学习计算机并四年后成为极客的过程。">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="site-header">
    <a class="brand" href="#top">费辰阳</a>
    <nav class="nav" aria-label="主导航">
      <a href="#about">关于我</a>
      <a href="#post">第一篇</a>
      <a href="#roadmap">路线</a>
      <a href="#status">进度</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero" aria-labelledby="hero-title">
      <p class="eyebrow">FCY Blog · From Zero</p>
      <h1 id="hero-title">费辰阳的个人博客</h1>
      <p class="hero-text">一个刚进入大学、从零开始学习计算机的人，正在记录四年后成为极客的过程。</p>
      <div class="hero-actions">
        <a class="button primary" href="#post">读第一篇文章</a>
        <a class="button secondary" href="https://github.com/CaseyCasey0nkd77c-gif/fcy-blog">查看 GitHub</a>
      </div>
    </section>

    <section id="about" class="section grid-two" aria-labelledby="about-title">
      <div>
        <p class="section-label">About</p>
        <h2 id="about-title">关于我</h2>
        <p>我是费辰阳，一名刚进入大学的学生。现在的我还处在计算机学习的起点，但我希望用四年时间持续学习、持续做项目，慢慢成为一个真正能解决问题的人。</p>
      </div>
      <div class="card">
        <h3>兴趣</h3>
        <ul class="tags" aria-label="兴趣列表">
          <li>游戏</li>
          <li>AI</li>
          <li>运动</li>
          <li>音乐</li>
        </ul>
      </div>
    </section>

    <section id="post" class="section" aria-labelledby="post-title">
      <p class="section-label">First Post</p>
      <article class="post-card">
        <h2 id="post-title">我的第一个博客：从 0 开始</h2>
        <p>我决定从一个博客开始学习计算机。现在的我还不会 Python，也还不熟悉 GitHub，但我想先完成一个真正能打开、能发布、能被别人访问的小项目。</p>
        <p>这个博客会记录我学习 HTML、CSS、Git、GitHub、部署和后续编程语言的过程。第一步不是做得多复杂，而是把“想法变成网页，再发布到互联网上”这条路走通。</p>
        <p>下一步，我会学习 Git 的基本命令，把代码放到 GitHub，并用 GitHub Pages 发布这个网站。</p>
      </article>
    </section>

    <section id="roadmap" class="section" aria-labelledby="roadmap-title">
      <p class="section-label">Roadmap</p>
      <h2 id="roadmap-title">学习路线</h2>
      <ol class="timeline">
        <li><strong>HTML / CSS</strong><span>写出能读、能看的网页。</span></li>
        <li><strong>Git / GitHub</strong><span>学会保存版本、提交代码、公开项目。</span></li>
        <li><strong>GitHub Pages</strong><span>把静态网站部署到公开网址。</span></li>
        <li><strong>Python</strong><span>开始学习真正的编程和自动化。</span></li>
        <li><strong>更多项目</strong><span>用项目推动学习，而不是只看教程。</span></li>
      </ol>
    </section>

    <section id="status" class="section grid-three" aria-labelledby="status-title">
      <div class="section-heading">
        <p class="section-label">Status</p>
        <h2 id="status-title">项目进度</h2>
      </div>
      <div class="status-card">
        <span>01</span>
        <h3>本地博客</h3>
        <p>目标：双击 index.html 就能打开。</p>
      </div>
      <div class="status-card">
        <span>02</span>
        <h3>GitHub 仓库</h3>
        <p>目标：公开仓库 fcy-blog 保存代码。</p>
      </div>
      <div class="status-card">
        <span>03</span>
        <h3>公开访问</h3>
        <p>目标：通过 GitHub Pages 让别人打开。</p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>© <span id="year">2026</span> 费辰阳 · Last updated <time id="last-updated" datetime="2026-05-24">2026-05-24</time></p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```

- [ ] **Step 3: Verify required content**

Run:

```powershell
Select-String -Path "index.html" -Pattern "费辰阳的个人博客","我的第一个博客：从 0 开始","CaseyCasey0nkd77c-gif/fcy-blog"
```

Expected: all three strings are found.

## Task 3: Add Responsive Styling

**Files:**
- Create: `C:\Users\fcy16\Documents\FCY_BLOG\styles.css`

- [ ] **Step 1: Run a failing check**

Run:

```powershell
if (Test-Path "styles.css") { Select-String -Path "styles.css" -Pattern "@media" -Quiet } else { Write-Error "styles.css missing"; exit 1 }
```

Expected:

```text
styles.css missing
```

- [ ] **Step 2: Create `styles.css`**

Create `C:\Users\fcy16\Documents\FCY_BLOG\styles.css` with:

```css
:root {
  color-scheme: light;
  --bg: #f7f4ee;
  --surface: #ffffff;
  --ink: #202124;
  --muted: #62666d;
  --line: #ded8cf;
  --accent: #216869;
  --accent-strong: #124c4d;
  --warm: #b75d3a;
  --shadow: 0 16px 40px rgba(32, 33, 36, 0.08);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: Arial, "Microsoft YaHei", sans-serif;
  line-height: 1.7;
}

a {
  color: inherit;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 18px clamp(20px, 5vw, 72px);
  background: rgba(247, 244, 238, 0.92);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(12px);
}

.brand {
  font-weight: 800;
  text-decoration: none;
}

.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  color: var(--muted);
  font-size: 0.95rem;
}

.nav a {
  text-decoration: none;
}

.nav a:hover {
  color: var(--accent-strong);
}

main {
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
}

.hero {
  min-height: 72vh;
  display: grid;
  align-content: center;
  padding: 76px 0 48px;
}

.eyebrow,
.section-label {
  margin: 0 0 10px;
  color: var(--warm);
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

h1,
h2,
h3,
p {
  overflow-wrap: anywhere;
}

h1 {
  max-width: 820px;
  margin: 0;
  font-size: clamp(2.6rem, 8vw, 5.8rem);
  line-height: 1.05;
}

h2 {
  margin: 0 0 18px;
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  line-height: 1.2;
}

h3 {
  margin: 0 0 10px;
  font-size: 1.08rem;
}

.hero-text {
  max-width: 680px;
  margin: 24px 0 0;
  color: var(--muted);
  font-size: 1.18rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.button {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  border: 1px solid var(--accent);
  border-radius: 6px;
  font-weight: 700;
  text-decoration: none;
}

.button.primary {
  background: var(--accent);
  color: #ffffff;
}

.button.secondary {
  color: var(--accent-strong);
}

.section {
  padding: 56px 0;
  border-top: 1px solid var(--line);
}

.grid-two {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(260px, 0.8fr);
  gap: 32px;
  align-items: start;
}

.grid-three {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.section-heading {
  grid-column: span 1;
}

.card,
.post-card,
.status-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: var(--shadow);
}

.card,
.status-card {
  padding: 22px;
}

.post-card {
  padding: clamp(24px, 5vw, 44px);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.tags li {
  padding: 6px 10px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #f3faf8;
  color: var(--accent-strong);
  font-weight: 700;
}

.timeline {
  display: grid;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline li {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 16px;
  padding: 18px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
}

.timeline span,
.status-card p,
.section p,
.post-card p {
  color: var(--muted);
}

.status-card span {
  display: block;
  margin-bottom: 18px;
  color: var(--warm);
  font-weight: 800;
}

.site-footer {
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
  padding: 32px 0 44px;
  color: var(--muted);
  border-top: 1px solid var(--line);
}

@media (max-width: 780px) {
  .site-header {
    position: static;
    align-items: flex-start;
    flex-direction: column;
  }

  .hero {
    min-height: auto;
    padding-top: 48px;
  }

  .grid-two,
  .grid-three,
  .timeline li {
    grid-template-columns: 1fr;
  }

  .section-heading {
    grid-column: auto;
  }

  .button {
    width: 100%;
  }
}
```

- [ ] **Step 3: Verify responsive CSS exists**

Run:

```powershell
Select-String -Path "styles.css" -Pattern "@media","grid-template-columns","overflow-wrap"
```

Expected: all three strings are found.

## Task 4: Add Progressive JavaScript

**Files:**
- Create: `C:\Users\fcy16\Documents\FCY_BLOG\script.js`

- [ ] **Step 1: Run a failing check**

Run:

```powershell
if (Test-Path "script.js") { Select-String -Path "script.js" -Pattern "last-updated" -Quiet } else { Write-Error "script.js missing"; exit 1 }
```

Expected:

```text
script.js missing
```

- [ ] **Step 2: Create `script.js`**

Create `C:\Users\fcy16\Documents\FCY_BLOG\script.js` with:

```javascript
const yearElement = document.querySelector("#year");
const updatedElement = document.querySelector("#last-updated");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

if (updatedElement) {
  const formatter = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
  updatedElement.textContent = formatter.format(new Date());
}
```

- [ ] **Step 3: Verify JavaScript is optional**

Run:

```powershell
Select-String -Path "index.html" -Pattern "费辰阳","我的第一个博客","学习路线"
```

Expected: all main content is present in HTML, not generated only by JavaScript.

## Task 5: Add README

**Files:**
- Create: `C:\Users\fcy16\Documents\FCY_BLOG\README.md`

- [ ] **Step 1: Run a failing check**

Run:

```powershell
if (Test-Path "README.md") { Select-String -Path "README.md" -Pattern "GitHub Pages" -Quiet } else { Write-Error "README.md missing"; exit 1 }
```

Expected:

```text
README.md missing
```

- [ ] **Step 2: Create `README.md`**

Create `C:\Users\fcy16\Documents\FCY_BLOG\README.md` with:

```markdown
# 费辰阳的个人博客

这是我的第一个个人博客项目。它记录我从大学新生开始，从零学习计算机，并希望四年后成为极客的过程。

## 技术栈

- HTML
- CSS
- 少量 JavaScript
- GitHub Pages

## 本地打开

双击 `index.html`，或在浏览器中打开这个文件。

## 部署地址

计划部署到：

```text
https://CaseyCasey0nkd77c-gif.github.io/fcy-blog/
```

## 当前目标

1. 写出第一个本地可打开的静态博客。
2. 学会 Git 的基本提交流程。
3. 把代码推送到 GitHub 仓库。
4. 使用 GitHub Pages 公开发布。

## 下一步

- 增加更多学习日志
- 学习 Python
- 学习如何维护长期项目
```

- [ ] **Step 3: Verify README content**

Run:

```powershell
Select-String -Path "README.md" -Pattern "费辰阳的个人博客","GitHub Pages","CaseyCasey0nkd77c-gif.github.io/fcy-blog"
```

Expected: all three strings are found.

## Task 6: Local Verification

**Files:**
- Verify: `C:\Users\fcy16\Documents\FCY_BLOG\index.html`
- Verify: `C:\Users\fcy16\Documents\FCY_BLOG\styles.css`
- Verify: `C:\Users\fcy16\Documents\FCY_BLOG\script.js`
- Verify: `C:\Users\fcy16\Documents\FCY_BLOG\README.md`

- [ ] **Step 1: Verify all files exist**

Run:

```powershell
$required = @("index.html", "styles.css", "script.js", "README.md", ".gitignore")
$missing = $required | Where-Object { -not (Test-Path $_) }
if ($missing.Count -gt 0) { Write-Error "Missing files: $($missing -join ', ')"; exit 1 }
Write-Output "PASS"
```

Expected:

```text
PASS
```

- [ ] **Step 2: Open locally**

Run:

```powershell
Start-Process ".\index.html"
```

Expected: the blog opens in the default browser and is readable.

- [ ] **Step 3: Check Git status**

Run:

```powershell
git status --short
```

Expected: created files are listed as untracked or modified.

## Task 7: Commit And Publish

**Files:**
- Commit all project files except `.superpowers/`.

- [ ] **Step 1: Initialize Git repository**

Run:

```powershell
git init
git status --short
```

Expected: Git repository is initialized and project files appear.

- [ ] **Step 2: Commit the first version**

Run:

```powershell
git add .gitignore README.md index.html styles.css script.js docs/superpowers/specs/2026-05-24-fcy-blog-design.md docs/superpowers/plans/2026-05-24-fcy-blog-implementation.md
git commit -m "feat: add first static blog"
```

Expected:

```text
[main ...] feat: add first static blog
```

- [ ] **Step 3: Create GitHub repository**

In GitHub, create a public repository:

```text
Repository name: fcy-blog
Visibility: Public
Do not initialize with README, .gitignore, or license.
```

- [ ] **Step 4: Connect remote and push**

Run:

```powershell
git remote add origin https://github.com/CaseyCasey0nkd77c-gif/fcy-blog.git
git push -u origin main
```

Expected: Git prompts for GitHub authentication through Git Credential Manager, then uploads the `main` branch.

- [ ] **Step 5: Enable GitHub Pages**

In GitHub repository settings:

```text
Settings -> Pages -> Build and deployment
Source: Deploy from a branch
Branch: main
Folder: / (root)
Save
```

- [ ] **Step 6: Verify public URL**

Open:

```text
https://CaseyCasey0nkd77c-gif.github.io/fcy-blog/
```

Expected: the blog loads from GitHub Pages.

## Self-Review

Spec coverage:

- Local static blog is covered by Tasks 2, 3, 4, and 6.
- Git installation and configuration are covered by Task 0.
- GitHub public repository and push are covered by Task 7.
- GitHub Pages deployment is covered by Task 7.
- README and documentation are covered by Task 5.
- Privacy constraints are implemented by keeping school details, phone, address, dorm, and identity documents out of `index.html`.

Placeholder scan:

- The plan contains one intentional user-specific value: `你的GitHub邮箱或GitHub提供的noreply邮箱`. This cannot be resolved without the user's private email and is explicitly a local configuration value, not a project implementation placeholder.

Type consistency:

- File names are consistent across tasks: `index.html`, `styles.css`, `script.js`, `README.md`, `.gitignore`.
