# 冷原子与量子计算知识库

[在线阅读](https://zyy0106.github.io/neutral-atom-kb/)

- `content/`：按条目维护的中文正文，公式用 `$…$` 和独立的 `$$…$$` LaTeX 定界符。
- `catalog.json`：板块、链接标题和跨页导航；添加条目时同时更新此表。
- `assets/figures/`：带说明的 PNG 原理图与路线图。`tools/draw.py` 为绘图源（NumPy、Matplotlib 和中文字体）。

## 本地预览与检查

```sh
npm ci
npm run build
npm run preview
```

构建期用 KaTeX 把 LaTeX 变成 HTML/MathML，页面从本站加载样式与数学字体。测试：`npx playwright install chromium`，再运行 `npm test`。测试检查手机和桌面视宽、导航、图片、字体与公式。`main` 更新后由 GitHub Actions 检查并发布 `dist/`。

## 内容维护

新技术条目以短论证主线开场，紧接整体物理图与技术路线图；正文沿因果顺序定义量、推导、解释观测。每个解释段以一句自然的过渡领起，点明承接的物理量、比较对象或实验动机；审稿时顺读段首，检查它们是否串成同一条线。参考文献注明方法关系，区分实验、模型和示意。

来源材料先在本地归档、按主题筛选和去重，再把核对过的知识条目写入 `content/`。公开仓库及站点只收录整理后的知识与自制示意图；对话导出、实验原图、私人标识与未公开的实验数据留在本地，不加入 Git。
