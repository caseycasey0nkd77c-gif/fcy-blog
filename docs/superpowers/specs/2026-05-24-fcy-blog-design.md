# 费辰阳个人博客第一版设计规格

日期：2026-05-24

## 背景

费辰阳是刚进入大学的学生，当前计算机基础较弱：不会 Python，Windows 电脑上还没有可用的 Git 环境，也不熟悉 GitHub 工作流。这个项目的目标不是一次性做出复杂博客系统，而是完成第一个可运行、可提交、可公开访问的个人项目。

第一版博客定位为“个人简介 + 学习日志”的混合型，用真诚成长型语气记录从零开始学习计算机，并以四年后成为极客为长期目标。

## 当前方案的薄弱点

原始目标同时包含写博客、学 GitHub、打通 Codex 和 Git、部署到免费服务器、让别人能访问。对零基础阶段来说，最大风险不是 HTML 难，而是目标太满，容易被 Git 安装、GitHub 配置、部署设置和内容写作同时卡住，最后没有一个完整闭环。

第一版必须收缩范围：先完成“写一个静态网页 -> 本地打开 -> 推到 GitHub -> GitHub Pages 公开访问”。后续再升级博客系统、CDN 平台、域名、框架和自动化。

## 目标

1. 创建一个本地可直接打开的个人博客首页。
2. 页面公开展示费辰阳的个人简介、兴趣、第一篇学习日志和学习路线。
3. 建立公开 GitHub 仓库 `fcy-blog`。
4. 使用 GitHub Pages 部署，让别人能通过浏览器访问。
5. 让项目成为学习 HTML、CSS、Git、GitHub 和部署的起点。

## 非目标

第一版不做以下内容：

1. 评论系统、登录、数据库、后台管理。
2. React、Vite、静态站点生成器或复杂构建流程。
3. 多篇文章管理系统。
4. Cloudflare Pages、独立 CDN 配置或个人域名。
5. 公开手机号、住址、身份证明、详细学校班级、宿舍等隐私信息。

## 推荐方案

采用极简静态博客闭环：

```text
fcy-blog/
  index.html
  styles.css
  script.js
  README.md
  docs/superpowers/specs/2026-05-24-fcy-blog-design.md
```

这个方案的理由：

1. 纯 HTML/CSS/少量 JavaScript 适合零基础。
2. 本地可以直接双击 `index.html` 打开，不依赖 Node、Python、数据库或构建工具。
3. GitHub Pages 可以直接发布静态文件，减少部署路径问题。
4. 第一版能最快形成完整学习闭环。

## 页面内容

网站标题：

```text
费辰阳的个人博客
```

核心定位：

```text
一个刚进入大学、从零开始学习计算机的人，正在记录四年后成为极客的过程。
```

首页包含以下区块：

1. Hero 区：姓名、当前阶段、长期目标。
2. About 区：费辰阳，大学新生，正在学习计算机。
3. 兴趣区：游戏、AI、运动、音乐。
4. 第一篇文章区：《我的第一个博客：从 0 开始》。
5. 学习路线区：HTML/CSS -> Git/GitHub -> GitHub Pages -> Python -> 更多项目。
6. 项目状态区：本地博客、GitHub 仓库、公开访问网址。
7. 页脚：GitHub 仓库链接和更新时间。

## 第一篇文章结构

标题：

```text
我的第一个博客：从 0 开始
```

文章内容采用朴素结构：

1. 为什么开始做博客。
2. 现在还不会什么。
3. 今天完成了什么。
4. 下一步准备学习什么。

文章语气应该真实，不假装已经很专业。重点是记录起点和成长过程。

## 技术设计

### `index.html`

负责页面结构和主要内容。页面应使用语义化 HTML，例如 `header`、`main`、`section`、`article`、`footer`。

### `styles.css`

负责视觉样式和响应式布局。页面需要在桌面和手机宽度下都可阅读，文字不重叠，区块间距清楚。

### `script.js`

只做少量增强，例如更新时间、平滑滚动或简单状态展示。第一版不依赖 JavaScript 才能阅读主要内容。

### `README.md`

说明项目目的、技术栈、本地打开方式、部署地址、学习目标和下一步计划。

## GitHub 与部署设计

GitHub 用户名：

```text
CaseyCasey0nkd77c-gif
```

仓库名：

```text
fcy-blog
```

仓库可见性：

```text
公开仓库
```

预期 GitHub Pages 地址：

```text
https://CaseyCasey0nkd77c-gif.github.io/fcy-blog/
```

部署方式：

1. 安装 Git for Windows。
2. 配置 Git 用户名和邮箱。
3. 在本地初始化仓库并提交代码。
4. 在 GitHub 创建公开仓库 `fcy-blog`。
5. 将本地仓库推送到 GitHub。
6. 在 GitHub Pages 中选择从 `main` 分支的根目录发布。

GitHub 官方文档说明 Pages 可以发布仓库中的静态文件，发布源可以配置为分支和文件夹；本项目第一版把 `index.html` 放在仓库根目录，减少配置复杂度。

参考：

1. https://docs.github.com/articles/creating-project-pages-manually
2. https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 当前环境约束

当前 Windows 环境中无法运行 `git` 命令。实施阶段必须先解决 Git 安装与终端可用性，否则无法完成提交、远程仓库连接和推送。

可视化 brainstorming 临时文件保存在 `.superpowers/brainstorm/`，不应作为博客正式内容提交到远程仓库。

## 验收标准

1. 本地双击 `index.html` 可以打开完整博客。
2. 页面在桌面和手机宽度下都能正常阅读。
3. 主要内容在禁用 JavaScript 时仍然可读。
4. `git --version` 在终端中可运行。
5. 本地仓库可以完成至少一次提交。
6. GitHub 上存在公开仓库 `fcy-blog`。
7. GitHub Pages 地址可以在其他电脑浏览器打开。
8. `README.md` 写清楚项目目的、技术栈、部署地址和下一步计划。

## 后续迭代

第一版完成后，再考虑以下方向：

1. 多篇文章和文章列表。
2. 独立文章页面。
3. Cloudflare Pages 或其他 CDN 平台。
4. 个人域名。
5. React、Vite 或静态站点生成器。
6. 更系统的四年学习路线记录。
