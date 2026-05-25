# 多页面博客拆分设计

日期：2026-05-25

## 背景

当前博客把个人简介、第一篇日志、vibe coding 路线和项目进度都放在一个页面里。内容虽然不多，但读者进入首页后会同时看到太多主题，阅读路径不清楚。

## 目标

把博客从单页改为多页面结构，让每个页面只有一个主要任务：

1. `index.html`：首页，只负责介绍网站定位和提供入口。
2. `about.html`：关于我，介绍费辰阳、兴趣和学习 vibe coding 的原因。
3. `posts/first-blog.html`：第一篇日志《我的第一个博客：从 0 开始》。
4. `roadmap.html`：vibe coding 成长路线。
5. `status.html`：项目进度和 GitHub Pages 发布状态。

## 设计原则

1. 保持 Cogni 风格：浅色科技感、圆角卡片、蓝色主色、学习仪表盘感。
2. 所有页面共用 `styles.css` 和 `script.js`。
3. 顶部导航在每个页面都出现，并能回到其它页面。
4. 首页不再堆完整内容，只保留核心介绍、推荐阅读和页面入口。
5. 不引入框架、不引入构建工具，继续保持 GitHub Pages 可直接发布。

## 验收标准

1. 本地打开 `index.html` 能进入首页。
2. 首页导航能跳转到 `about.html`、`posts/first-blog.html`、`roadmap.html`、`status.html`。
3. 每个页面都有明确标题和单一主题。
4. 手机宽度下导航和文字不被裁切。
5. 推送后 GitHub Pages 公开地址能访问首页。
