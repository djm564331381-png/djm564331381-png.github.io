# 我的空间 — 个人博客与科研记录

一个极简风格的个人网站，用于记录日常随笔和科研工作。纯静态 HTML/CSS/JS，部署在 GitHub Pages。

## 🌐 在线访问

部署成功后，网站地址为：`https://djm564331381-png.github.io/`

## 📁 网站结构

```
my-website/
├── index.html        # 首页
├── life.html         # 生活记录
├── research.html     # 科研工作
├── article.html      # 文章详情（动态渲染）
├── about.html        # 关于我
├── css/
│   └── style.css     # 全局样式
├── js/
│   └── main.js       # 核心脚本（导航、文章渲染、数据管理）
└── README.md         # 说明文件
```

## ✏️ 如何添加新文章

在 `js/main.js` 文件中找到 `getAllPosts()` 函数，在数组中添加新的文章对象即可：

```javascript
{
  id: 'life-2026-04-20-newpost',
  category: 'life',          // 'life' 或 'research'
  title: '文章标题',
  date: '2026-04-20',        // 日期格式 YYYY-MM-DD
  tags: ['标签1', '标签2'],
  content: '<p>文章内容，支持 HTML 格式。</p>'
}
```

**注意事项：**
- `id` 必须唯一，建议格式：`分类-日期-简述`
- `category` 只有两个值：`life`（生活）或 `research`（科研）
- `date` 决定文章排序顺序（最新的在前）
- `content` 中可以使用完整的 HTML 标签（h2, h3, ul, ol, blockquote, pre/code, img 等）
- 添加新标签后，需要在对应的列表页（life.html / research.html）的 `category-filter` 区域添加过滤按钮

## 🚀 部署到 GitHub Pages

### 方法一：使用仓库部署（推荐）

1. 在 GitHub 上创建新仓库，名称建议为 `djm564331381-png.github.io`
2. 将此文件夹内容推送到仓库 main 分支
3. 进入仓库 Settings → Pages → Source 选择 main 分支
4. 等待部署完成，访问 `https://djm564331381-png.github.io/`

### 方法二：通过 gh-pages 分支部署

```bash
cd my-website
git init
git checkout -b gh-pages
git add .
git commit -m "Initial website"
git remote add origin https://github.com/djm564331381-png/djm564331381-png.github.io.git
git push -u origin gh-pages
```

然后在 Settings → Pages → Source 选择 `gh-pages` 分支。

## 🎨 自定义

- **配色**：修改 `css/style.css` 中的 `:root` CSS 变量
- **头像**：在首页和关于页的 `.hero-avatar` 中替换
- **个人信息**：修改 `about.html` 中的联系方式
- **照片墙**：在首页 `.photo-grid` 中替换占位图

## 📱 响应式

网站已做响应式适配：
- 桌面端（>768px）：多列布局
- 平板端（≤768px）：移动端导航、单列布局
- 手机端（≤480px）：进一步优化间距和字号

## 📄 License

MIT
