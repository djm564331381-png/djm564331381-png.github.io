// ============================================
// 个人网站 — 全局脚本
// ============================================

// ---- 移动端导航切换 ----
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      // hamburger animation
      toggle.classList.toggle('active');
    });

    // 点击链接后自动收起菜单
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.classList.remove('active');
      });
    });
  }

  // ---- 高亮当前页面导航 ----
  highlightNav();

  // ---- 文章页渲染 ----
  renderArticle();
});

function highlightNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ---- 文章渲染引擎 ----
function renderArticle() {
  const container = document.getElementById('article-content');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) {
    container.innerHTML = '<div class="empty-state"><div class="icon">📄</div><p>未找到文章</p></div>';
    return;
  }

  const posts = getAllPosts();
  const post = posts.find(p => p.id === id);

  if (!post) {
    container.innerHTML = '<div class="empty-state"><div class="icon">📄</div><p>文章不存在</p></div>';
    return;
  }

  // 更新页面标题
  document.title = `${post.title} — 我的空间`;

  // 渲染文章
  container.innerHTML = `
    <a href="${post.category === 'life' ? 'life.html' : 'research.html'}" class="back-link">← 返回列表</a>
    <article>
      <header class="article-header">
        <div class="article-meta">
          <span class="post-card-category ${post.category}">${post.category === 'life' ? '生活' : '科研'}</span>
          <span class="post-card-date">${post.date}</span>
        </div>
        <h1 class="article-title">${post.title}</h1>
        ${post.tags && post.tags.length ? `<div class="post-card-tags">${post.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
      </header>
      <div class="article-body">${post.content}</div>
    </article>
  `;

  // 文章导航
  const idx = posts.findIndex(p => p.id === id);
  const prev = idx > 0 ? posts[idx - 1] : null;
  const next = idx < posts.length - 1 ? posts[idx + 1] : null;

  if (prev || next) {
    container.innerHTML += `
      <nav class="article-nav">
        ${prev ? `<a href="article.html?id=${prev.id}">← ${prev.title}</a>` : '<span></span>'}
        ${next ? `<a href="article.html?id=${next.id}" class="next">${next.title} →</a>` : '<span></span>'}
      </nav>
    `;
  }
}

// ---- 数据管理 ----
function getAllPosts() {
  return [
    // ===== 生活记录 =====
    {
      id: 'life-2026-04-17-spring',
      category: 'life',
      title: '春天的校园散步',
      date: '2026-04-17',
      tags: ['日常', '散步'],
      content: `
        <p>今天傍晚趁着天还没黑，绕着校园走了一大圈。</p>
        <p>四月的校园生机盎然，梧桐树抽出了新叶，阳光透过枝丫洒下斑驳的光影。操场上有人在跑步，篮球场传来拍球的声音。这种平淡而充实的日常，值得记录。</p>
        <blockquote>生活中不是缺少美，而是缺少发现美的眼睛。</blockquote>
        <p>路过图书馆门口的时候，看到一只橘猫懒洋洋地趴在台阶上晒太阳。忍不住驻足看了一会儿，它抬头瞥了我一眼，又继续它的美梦。</p>
        <p>晚上回到宿舍，泡了杯茶，翻了翻最近在读的《百年孤独》。马尔克斯的魔幻现实主义总能让人沉浸其中，忘记时间的流逝。</p>
        <p>平淡的一天，却让人觉得满足。</p>
      `
    },
    {
      id: 'life-2026-04-12-cooking',
      category: 'life',
      title: '周末在家学做番茄意面',
      date: '2026-04-12',
      tags: ['美食', '生活'],
      content: `
        <p>周末终于有时间尝试做番茄意面了！之前看了很多教程，今天鼓起勇气亲自上手。</p>
        <h2>食材准备</h2>
        <ul>
          <li>意面 200g</li>
          <li>番茄 3 个（大个的）</li>
          <li>洋葱 半个</li>
          <li>大蒜 3 瓣</li>
          <li>橄榄油、盐、黑胡椒、罗勒叶</li>
        </ul>
        <h2>制作过程</h2>
        <p>先把番茄去皮切丁，洋葱和大蒜切碎。锅中倒入橄榄油，小火炒香洋葱和大蒜，加入番茄丁翻炒至软烂，加盐和黑胡椒调味。</p>
        <p>另起锅煮面，按照包装上的时间少煮1分钟，捞出后拌入番茄酱汁中，撒上罗勒叶即可。</p>
        <p>第一次做虽然卖相一般，但味道意外地不错！下次试试加入培根和蘑菇，应该会更丰富。</p>
      `
    },
    {
      id: 'life-2026-04-05-reading',
      category: 'life',
      title: '《人类简史》读后感',
      date: '2026-04-05',
      tags: ['读书', '思考'],
      content: `
        <p>花了两周时间读完了尤瓦尔·赫拉利的《人类简史》，这本书给了我很多新的视角。</p>
        <p>书中最让我印象深刻的观点是"认知革命"——智人之所以能统治地球，关键在于我们能够创造并相信"虚构的故事"。国家、法律、宗教、金钱，这些都是存在于人类集体想象中的概念。</p>
        <p>作为生物信息学方向的研究生，我对书中关于科学与帝国交织的部分特别有感触。科学的发展从来不是孤立的，它始终与政治、经济力量相互影响。</p>
        <blockquote>历史不是单一的方向，而是无数岔路的集合。</blockquote>
        <p>推荐给对人类文明演化感兴趣的朋友。</p>
      `
    },

    // ===== 科研工作 =====
    {
      id: 'research-2026-04-17-mr-pipeline',
      category: 'research',
      title: 'MR Pipeline 进度更新：铁死亡基因集与 eQTL 数据准备完成',
      date: '2026-04-17',
      tags: ['孟德尔随机化', '铁死亡', 'DKD'],
      content: `
        <p>今天 MR pipeline 取得了一些进展，整理一下当前状态：</p>
        <h2>已完成</h2>
        <ul>
          <li>铁死亡相关基因集构建完毕（来自 FerrDB 数据库）</li>
          <li>GTEx eQTL 数据下载完成（v8 release）</li>
          <li>确认 DKD GWAS 数据源：ebi-a-GCST90018832（欧洲人群，n=452,280）</li>
        </ul>
        <h2>下一步计划</h2>
        <ol>
          <li>对铁死亡基因进行 eQTL 映射（使用 GTEx kidney cortex 数据）</li>
          <li>进行 LD clumping（使用 1000 Genomes EUR 作为参考面板）</li>
          <li>运行 TwoSampleMR 包进行因果推断</li>
          <li>敏感性分析：MR-Egger、WM、MR-PRESSO</li>
        </ol>
        <h2>遇到的问题</h2>
        <p>GTEx 数据量比较大，解压后占用了不少空间。需要考虑是否只保留 kidney 相关的组织数据，以节省磁盘空间（C 盘已经很紧张了）。</p>
        <p>另外 TwoSampleMR 包的一些函数在新版本中有变化，需要更新代码。</p>
      `
    },
    {
      id: 'research-2026-04-10-scrna-reproduce',
      category: 'research',
      title: '复现乳腺癌 scRNA-seq 论文：GPR183 筛选流程',
      date: '2026-04-10',
      tags: ['scRNA-seq', '乳腺癌', 'GPR183'],
      content: `
        <p>开始复现一篇关于乳腺癌 scRNA-seq 的论文中 GPR183 的筛选流程。</p>
        <h2>数据获取</h2>
        <p>使用 SRA Toolkit + Aspera Connect 下载原始数据。SRA 数据集编号从论文的补充材料中获取。</p>
        <pre><code># 下载示例命令
prefetch SRRXXXXXX
ascp -QT -l 300m -P33001 \
  -i $ASPERA_PATH/etc/asperaweb_id_dsa.openssh \
  anonftp@ftp.ncbi.nlm.nih.gov:/sra/sra-instant/reads/ByRun/sra/SRR/SRRxxx/SRRXXXXXX/SRRXXXXXX.sra \
  ./</code></pre>
        <h2>分析流程概览</h2>
        <ol>
          <li>FastQC 质控</li>
          <li>CellRanger 或 STARsolo 比对</li>
          <li>Seurat 标准流程：过滤 → 归一化 → 降维 → 聚类</li>
          <li>差异表达分析 → GPR183 表达量验证</li>
        </ol>
        <h2>当前进展</h2>
        <p>数据下载中，预计明天可以开始质控步骤。存储空间需要提前规划好。</p>
      `
    },
    {
      id: 'research-2026-04-03-github-pages',
      category: 'research',
      title: '搭建个人博客与科研记录站',
      date: '2026-04-03',
      tags: ['网站', '个人博客'],
      content: `
        <p>决定搭建一个个人网站，用于记录日常和科研工作。</p>
        <h2>需求分析</h2>
        <ul>
          <li><strong>生活板块</strong>：随笔、照片、感悟</li>
          <li><strong>科研板块</strong>：项目进度、实验日志、文献笔记</li>
          <li><strong>技术要求</strong>：极简风格、响应式、易维护</li>
        </ul>
        <h2>技术选型</h2>
        <p>选择纯静态 HTML/CSS/JS 方案，部署到 GitHub Pages。理由：</p>
        <ol>
          <li>免费、稳定、全球 CDN</li>
          <li>无需后端，维护简单</li>
          <li>支持自定义域名（可选）</li>
          <li>版本控制方便（Git）</li>
        </ol>
        <p>后续考虑是否迁移到 Jekyll 或 Hugo，但现阶段手写静态页面最灵活。</p>
      `
    }
  ];
}

// ---- 列表页渲染 ----
function renderPostList(containerId, category) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const posts = getAllPosts()
    .filter(p => p.category === category)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  if (posts.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="icon">📝</div><p>暂无文章</p></div>`;
    return;
  }

  container.innerHTML = posts.map(post => `
    <div class="post-card" onclick="location.href='article.html?id=${post.id}'">
      <div class="post-card-header">
        <span class="post-card-category ${post.category}">${category === 'life' ? '生活' : '科研'}</span>
        <span class="post-card-date">${post.date}</span>
      </div>
      <div class="post-card-title">${post.title}</div>
      <div class="post-card-excerpt">${post.excerpt || post.content.replace(/<[^>]*>/g, '').substring(0, 100) + '...'}</div>
      ${post.tags && post.tags.length ? `<div class="post-card-tags">${post.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
    </div>
  `).join('');
}

// ---- 首页渲染 ----
function renderHome() {
  const lifeContainer = document.getElementById('life-posts');
  const researchContainer = document.getElementById('research-posts');

  if (lifeContainer) {
    const posts = getAllPosts()
      .filter(p => p.category === 'life')
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 3);

    lifeContainer.innerHTML = posts.map(post => `
      <div class="post-card" onclick="location.href='article.html?id=${post.id}'">
        <div class="post-card-header">
          <span class="post-card-category life">生活</span>
          <span class="post-card-date">${post.date}</span>
        </div>
        <div class="post-card-title">${post.title}</div>
        <div class="post-card-excerpt">${post.content.replace(/<[^>]*>/g, '').substring(0, 80)}...</div>
      </div>
    `).join('');
  }

  if (researchContainer) {
    const posts = getAllPosts()
      .filter(p => p.category === 'research')
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 3);

    researchContainer.innerHTML = posts.map(post => `
      <div class="post-card" onclick="location.href='article.html?id=${post.id}'">
        <div class="post-card-header">
          <span class="post-card-category research">科研</span>
          <span class="post-card-date">${post.date}</span>
        </div>
        <div class="post-card-title">${post.title}</div>
        <div class="post-card-excerpt">${post.content.replace(/<[^>]*>/g, '').substring(0, 80)}...</div>
      </div>
    `).join('');
  }
}
