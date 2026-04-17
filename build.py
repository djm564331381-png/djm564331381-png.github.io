#!/usr/bin/env python3
"""
一键构建并部署个人网站
用法：
  python build.py          # 构建并部署
  python build.py --local  # 仅本地构建，不推送
"""

import json
import os
import sys
import subprocess
from datetime import datetime

# ---- 配置 ----
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
POSTS_FILE = os.path.join(SCRIPT_DIR, "posts.json")
MAIN_JS = os.path.join(SCRIPT_DIR, "js", "main.js")
SITE_URL = "https://djm564331381-png.github.io/"


def load_posts():
    """加载文章数据"""
    with open(POSTS_FILE, "r", encoding="utf-8") as f:
        posts = json.load(f)
    # 按日期倒序排列
    posts.sort(key=lambda p: p.get("date", ""), reverse=True)
    return posts


def generate_posts_js(posts):
    """生成 getAllPosts() 函数中的文章数组代码"""
    lines = []
    for p in posts:
        pid = p["id"]
        cat = p["category"]
        title = p["title"].replace("\\", "\\\\").replace("'", "\\'")
        date = p["date"]
        tags = json.dumps(p.get("tags", []), ensure_ascii=False)
        content = json.dumps(p.get("content", ""), ensure_ascii=False)
        lines.append(f"""    {{
      id: '{pid}',
      category: '{cat}',
      title: '{title}',
      date: '{date}',
      tags: {tags},
      content: {content}
    }}""")
    return ",\n".join(lines)


# JavaScript 代码模板（前半部分）
JS_TEMPLATE = r'''
// ---- 移动端导航切换 ----
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.classList.toggle('active');
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.classList.remove('active');
      });
    });
  }

  highlightNav();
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
    container.innerHTML = '<div class="empty-state"><div class="icon">\uD83D\uDCC4</div><p>\u672A\u627E\u5230\u6587\u7AE0</p></div>';
    return;
  }

  const posts = getAllPosts();
  const post = posts.find(p => p.id === id);

  if (!post) {
    container.innerHTML = '<div class="empty-state"><div class="icon">\uD83D\uDCC4</div><p>\u6587\u7AE0\u4E0D\u5B58\u5728</p></div>';
    return;
  }

  document.title = `${post.title} \u2014 \u6211\u7684\u7A7A\u95F4`;

  container.innerHTML = `
    <a href="${post.category === 'life' ? 'life.html' : 'research.html'}" class="back-link">\u2190 \u8FD4\u56DE\u5217\u8868</a>
    <article>
      <header class="article-header">
        <div class="article-meta">
          <span class="post-card-category ${post.category}">${post.category === 'life' ? '\u751F\u6D3B' : '\u79D1\u7814'}</span>
          <span class="post-card-date">${post.date}</span>
        </div>
        <h1 class="article-title">${post.title}</h1>
        ${post.tags && post.tags.length ? `<div class="post-card-tags">${post.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
      </header>
      <div class="article-body">${post.content}</div>
    </article>
  `;

  const idx = posts.findIndex(p => p.id === id);
  const prev = idx > 0 ? posts[idx - 1] : null;
  const next = idx < posts.length - 1 ? posts[idx + 1] : null;

  if (prev || next) {
    container.innerHTML += `
      <nav class="article-nav">
        ${prev ? `<a href="article.html?id=${prev.id}">\u2190 ${prev.title}</a>` : '<span></span>'}
        ${next ? `<a href="article.html?id=${next.id}" class="next">${next.title} \u2192</a>` : '<span></span>'}
      </nav>
    `;
  }
}

// ---- 列表页渲染 ----
function renderPostList(containerId, category) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const posts = getAllPosts()
    .filter(p => p.category === category)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  if (posts.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="icon">\uD83D\uDCDD</div><p>\u6682\u65E0\u6587\u7AE0</p></div>`;
    return;
  }

  container.innerHTML = posts.map(post => `
    <div class="post-card" onclick="location.href='article.html?id=${post.id}'">
      <div class="post-card-header">
        <span class="post-card-category ${post.category}">${category === 'life' ? '\u751F\u6D3B' : '\u79D1\u7814'}</span>
        <span class="post-card-date">${post.date}</span>
      </div>
      <div class="post-card-title">${post.title}</div>
      <div class="post-card-excerpt">${post.content.replace(/<[^>]*>/g, '').substring(0, 100)}...</div>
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
      .slice(0, 3);
    lifeContainer.innerHTML = posts.map(post => `
      <div class="post-card" onclick="location.href='article.html?id=${post.id}'">
        <div class="post-card-header">
          <span class="post-card-category life">\u751F\u6D3B</span>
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
      .slice(0, 3);
    researchContainer.innerHTML = posts.map(post => `
      <div class="post-card" onclick="location.href='article.html?id=${post.id}'">
        <div class="post-card-header">
          <span class="post-card-category research">\u79D1\u7814</span>
          <span class="post-card-date">${post.date}</span>
        </div>
        <div class="post-card-title">${post.title}</div>
        <div class="post-card-excerpt">${post.content.replace(/<[^>]*>/g, '').substring(0, 80)}...</div>
      </div>
    `).join('');
  }
}
'''

# JavaScript 代码模板（后半部分）
JS_FOOTER = "\n"


def build():
    """构建 main.js"""
    posts = load_posts()
    posts_js = generate_posts_js(posts)
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    # 用字符串拼接注入动态数据，避免 .format() 与 JS 花括号冲突
    header = "// ============================================\n"
    header += "// 个人网站 — 全局脚本（自动生成，请勿手动修改）\n"
    header += f"// 生成时间：{now}\n"
    header += f"// 文章数量：{len(posts)} 篇\n"
    header += "// ============================================\n"

    # 使用模板字符串的替代方法：直接写 JS 代码到文件
    with open(MAIN_JS, "w", encoding="utf-8") as f:
        f.write(header)
        f.write(JS_TEMPLATE)
        f.write("\n// ---- 数据管理 ----\n")
        f.write("function getAllPosts() {\n  return [\n")
        f.write(posts_js)
        f.write("\n  ];\n}\n")
        f.write(JS_FOOTER)

    life_count = sum(1 for p in posts if p["category"] == "life")
    research_count = sum(1 for p in posts if p["category"] == "research")
    print(f"  [OK] \u5DF2\u751F\u6210 main.js ({len(posts)} \u7BC7\u6587\u7AE0: {life_count} \u751F\u6D3B + {research_count} \u79D1\u7814)")
    return True


def deploy():
    """Git commit & push"""
    os.chdir(SCRIPT_DIR)
    print("\n  [1/3] git add ...")
    subprocess.run(["git", "add", "-A"], capture_output=True)

    print("  [2/3] git commit ...")
    result = subprocess.run(
        ["git", "commit", "-m", f"update: {datetime.now().strftime('%Y-%m-%d %H:%M')}"],
        capture_output=True, text=True
    )
    if "nothing to commit" in result.stdout or "nothing to commit" in result.stderr:
        print("  [跳过] 没有需要提交的更改")
        return True

    print("  [3/3] git push ...")
    result = subprocess.run(["git", "push"], capture_output=True, text=True)
    if result.returncode != 0:
        print(f"  [错误] git push 失败: {result.stderr}")
        return False

    print("  [OK] 推送成功!")
    return True


def main():
    is_local = "--local" in sys.argv

    print()
    print("=" * 50)
    print("  我的空间 — 网站构建工具")
    print("=" * 50)

    # 检查 posts.json
    if not os.path.exists(POSTS_FILE):
        print(f"\n  [错误] 找不到 {POSTS_FILE}")
        sys.exit(1)

    # 构建
    print(f"\n  [构建] 读取 posts.json ...")
    if not build():
        print("\n  构建失败!")
        sys.exit(1)

    # 部署
    if not is_local:
        if not deploy():
            sys.exit(1)
        print(f"\n  访问网站: {SITE_URL}")
        print("  (等待 1-2 分钟 GitHub Pages 构建完成)\n")
    else:
        print(f"\n  本地预览: 在浏览器打开 index.html 即可\n")


if __name__ == "__main__":
    main()
