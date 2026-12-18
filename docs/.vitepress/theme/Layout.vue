<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useData, withBase, useRoute } from 'vitepress'
import VPNavBarSearch from 'vitepress/dist/client/theme-default/components/VPNavBarSearch.vue'
import Icon from './components/Icon.vue'
import PageComments from './components/PageComments.vue'
import UpdateNotice from './components/UpdateNotice.vue'
const { frontmatter, page, isDark } = useData()
const route = useRoute()
const menuOpen = ref(false)
const tocOpen = ref(false)
const currentAnchor = ref('')
const isHome = computed(() => frontmatter.value.layout === 'home')
const nav = [['首页', '/'], ['知识点', '/topics/'], ['课后作业', '/assignments/'], ['课堂小测', '/quizzes/'], ['期末复习', '/final-review/'], ['自动组题', '/practice/']]
const section = computed(() => nav.slice(1).find(n => route.path.includes(n[1])) || [])
const tocTitle = computed(() => ({ '/assignments/': '本次作业目录', '/quizzes/': '本次小测目录' } as Record<string, string>)[section.value[1]] || '本页目录')
const groups = computed(() => frontmatter.value.questionGroups || [])
const questionCount = computed(() => groups.value.reduce((sum: number, g: any[]) => sum + Number(g[2]), 0))
const topic = computed(() => frontmatter.value.chapter === true)
const quiz = computed(() => groups.value.length > 0)
const headings = ref<{ id: string; text: string; sub: { id: string; text: string }[] }[]>([])
const currentHeading = ref('')
const currentSection = ref('')

const updates = [
  { title: '第5章作业', description: '集合和字典，附参考答案与解析。', count: '40 题', href: '/assignments/homework-05.html', isNew: true },
  { title: '第三次上机小测', description: '集合、字典与函数，附参考答案与解析。', count: '50 题', href: '/quizzes/quiz-03.html', isNew: true },
  { title: '自动组题', description: '按章节和题型随机组卷，交卷后自动判分，编程题按样例运行判分。', count: '新功能', href: '/practice/', isNew: true },
  { title: '课程知识点', description: '第 1–8 章讲解，面向零基础重写。', count: '8 章', href: '/topics/', isNew: true },
  { title: '期末上机真题', description: '往届上机题与配套练习，附参考代码与解析。', count: '29 题', href: '/final-review/past-exams.html', isNew: true },
  { title: '第4章作业', description: '分支、循环与矩阵。', count: '48 题', href: '/assignments/homework-04.html', isNew: true },
  { title: '第二次上机小测', description: '判断、单选、填空、编程。', count: '41 题', href: '/quizzes/quiz-02.html' },
  { title: '第一次上机小测', description: '判断、单选、填空、编程。', count: '42 题', href: '/quizzes/quiz-01.html' }
]
const grading = [
  ['平时作业', 'PTA 上完成', 25],
  ['课堂表现', '点名、随堂小测', 5],
  ['上机小测', '4 次', 20],
  ['期末考试', '理论 70 分，编程 30 分', 50]
]

const LABEL_RE = /^(输出|输入|示例输入|运行过程|运行结果|逐行解释|逐步解释|报错的最后一行是|运行时报错，最后一行是|等价于|写法|格式|作业题|课件的例子|要点|几个要点|其他要点|方法|常见错误|易错点)[^：:]{0,12}[：:]$/
function headingText(h: Element) { return h.textContent?.replace(/[\u200b#]/g, '').trim() || '' }
async function refreshHeadings() {
  await nextTick()
  const doc = document.querySelector('.vp-doc')
  if (!doc) return
  const list: { id: string; text: string; sub: { id: string; text: string }[] }[] = []
  for (const h of doc.querySelectorAll('h2[id], h3[id]')) {
    if (h.closest('.question-card')) continue
    if (h.tagName === 'H2') list.push({ id: h.id, text: headingText(h), sub: [] })
    else if (list.length) list[list.length - 1].sub.push({ id: h.id, text: headingText(h) })
  }
  headings.value = list
  if (!topic.value) return
  // 把“输出：”“运行过程：”这类短标签段落标记出来，样式上贴住下面的代码块或列表。
  for (const el of doc.querySelectorAll('p')) {
    const t = el.textContent?.trim() || ''
    if (t.length > 20 || !LABEL_RE.test(t)) continue
    el.classList.add('block-label')
    if (/^(常见错误|易错点)/.test(t)) {
      el.classList.add('pitfall-label')
      el.nextElementSibling?.classList.add('pitfall-body')
    }
  }
  for (const li of doc.querySelectorAll('li')) {
    const first = li.firstElementChild
    if (first?.tagName === 'STRONG' && first.textContent?.startsWith('易错')) li.classList.add('pitfall-item')
  }
  trackHeading()
}
function trackHeading() {
  if (!topic.value) return
  let h2 = '', h3 = ''
  for (const h of document.querySelectorAll('.vp-doc h2[id], .vp-doc h3[id]')) {
    if (h.getBoundingClientRect().top > 120) break
    if (h.tagName === 'H2') { h2 = h.id; h3 = '' } else h3 = h.id
  }
  currentSection.value = h2
  currentHeading.value = h3 || h2
}
function active(href: string) { return href === '/' ? isHome.value : route.path.includes(href) }
function trackAnchor() {
  trackHeading()
  let id = ''
  for (const h of document.querySelectorAll('.question-card h3, .quiz-group')) { if (h.getBoundingClientRect().top < 160) id = h.id }
  currentAnchor.value = id
}
function openNotice() { window.dispatchEvent(new Event('open-update-notice')) }
watch(() => route.path, () => { menuOpen.value = false; tocOpen.value = false; refreshHeadings() })
watch(menuOpen, value => { if (typeof document !== 'undefined') document.body.style.overflow = value ? 'hidden' : '' })
onMounted(() => { window.addEventListener('scroll', trackAnchor, { passive: true }); refreshHeadings() })
onUnmounted(() => { window.removeEventListener('scroll', trackAnchor); document.body.style.overflow = '' })
</script>

<template>
  <a class="skip-link" href="#main-content">跳转到正文</a>
  <UpdateNotice />

  <header class="site-header">
    <div class="header-inner">
      <a :href="withBase('/')" class="brand">
        <strong>Python 程序设计</strong>
        <span class="brand-detail">浙江大学 · 2026 秋冬</span>
      </a>
      <nav class="desktop-nav" aria-label="主导航">
        <a v-for="[label, href] in nav" :key="href" :href="withBase(href)" :class="{ active: active(href) }" :aria-current="active(href) ? 'page' : undefined">{{ label }}</a>
      </nav>
      <div class="header-tools">
        <VPNavBarSearch />
        <button class="icon-button" aria-label="查看更新通知" title="更新通知" @click="openNotice"><Icon name="bell" /></button>
        <button class="icon-button" :aria-label="isDark ? '切换浅色模式' : '切换深色模式'" :title="isDark ? '浅色模式' : '深色模式'" @click="isDark = !isDark"><Icon :name="isDark ? 'sun' : 'moon'" /></button>
        <button class="icon-button mobile-menu-button" :aria-expanded="menuOpen" aria-controls="mobile-nav" aria-label="切换导航菜单" @click="menuOpen = !menuOpen"><Icon :name="menuOpen ? 'close' : 'menu'" /></button>
      </div>
    </div>
  </header>
  <nav v-if="menuOpen" id="mobile-nav" class="mobile-nav" aria-label="移动导航">
    <a v-for="[label, href] in nav" :key="href" :href="withBase(href)" :class="{ active: active(href) }">{{ label }}<Icon name="chevron" :size="16" /></a>
  </nav>

  <main v-if="page.isNotFound" id="main-content" class="not-found page-width">
    <div class="error-number">404</div>
    <h1>页面不存在</h1>
    <p>请检查链接是否正确，或返回首页。</p>
    <a class="button-primary" :href="withBase('/')">返回首页</a>
  </main>

  <main v-else-if="isHome" id="main-content" class="home-main page-width">
    <section class="home-intro">
      <p class="home-school">浙江大学 · 2026 秋冬学期</p>
      <h1>Python 程序设计</h1>
      <p class="home-people">教师 孟炳泉 · 助教 苏易文</p>
      <p class="home-lead">课后作业、上机小测和往届期末真题的参考答案与解析。答案默认收起，建议先自己做一遍再看。</p>
      <div class="home-actions">
        <a class="button-primary" :href="withBase('/quizzes/')">上机小测答案</a>
        <a class="button-secondary" :href="withBase('/assignments/')">课后作业</a>
      </div>
    </section>

    <section class="home-section" aria-labelledby="updates-title">
      <h2 id="updates-title">最近更新</h2>
      <div class="update-list">
        <a v-for="item in updates" :key="item.href" class="update-row" :href="withBase(item.href)">
          <span class="update-title"><strong>{{ item.title }}</strong><span v-if="item.isNew" class="new-pill">新</span></span>
          <span class="update-desc">{{ item.description }}</span>
          <span class="update-meta">{{ item.count }}</span>
          <Icon name="chevron" :size="16" />
        </a>
      </div>
    </section>

    <section class="home-section" aria-labelledby="course-title">
      <h2 id="course-title">课程安排</h2>
      <div class="course-grid">
        <div>
          <h3>成绩构成</h3>
          <dl class="grading-list">
            <div v-for="[name, note, value] in grading" :key="name"><dt>{{ name }}<span>{{ note }}</span></dt><dd>{{ value }}%</dd></div>
          </dl>
        </div>
        <div>
          <h3>考试范围</h3>
          <dl class="scope-list">
            <div><dt>实验编程题</dt><dd>第 1–6 章，不含 2.7 节</dd></div>
            <div><dt>理论题<span>选择、填空、判断</span></dt><dd>第 1–8 章，不含 2.7、7.3、7.4、8.3、8.4、8.5 节</dd></div>
          </dl>
        </div>
      </div>
    </section>
  </main>

  <main v-else id="main-content" class="document-main page-width" :class="{ 'quiz-layout': quiz || topic, 'topic-page': topic }">
    <div class="document-column">
      <nav class="breadcrumbs" aria-label="面包屑">
        <a :href="withBase('/')">首页</a>
        <template v-if="(quiz || topic) && section[1]">
          <Icon name="chevron" :size="12" /><a :href="withBase(section[1])">{{ section[0] }}</a>
          <Icon name="chevron" :size="12" /><span>{{ frontmatter.title }}</span>
        </template>
        <template v-else><Icon name="chevron" :size="12" /><span>{{ section[0] || frontmatter.title || page.title }}</span></template>
      </nav>
      <header class="page-heading">
        <h1>{{ frontmatter.title }}</h1>
        <p v-if="frontmatter.description">{{ frontmatter.description }}</p>
        <p v-if="quiz" class="quiz-meta">共 {{ questionCount }} 题 · 答案默认收起，点击展开</p>
      </header>
      <button v-if="quiz" class="toc-mobile-toggle" :aria-expanded="tocOpen" @click="tocOpen = !tocOpen">{{ tocTitle }}<Icon :name="tocOpen ? 'close' : 'menu'" :size="17" /></button>
      <nav v-if="quiz && tocOpen" class="mobile-toc" :aria-label="tocTitle">
        <a v-for="[name, id, count] in groups" :key="id" :href="`#${id}`" @click="tocOpen = false">{{ name }}<span>{{ count }} 题</span></a>
      </nav>
      <details v-if="topic" class="topic-mobile-nav"><summary>{{ frontmatter.tocTitle || '本章目录' }}</summary><template v-for="h in headings" :key="h.id"><a class="topic-anchor" :href="`#${h.id}`">{{ h.text }}</a><a v-for="s in h.sub" :key="s.id" class="topic-anchor topic-sub" :href="`#${s.id}`">{{ s.text }}</a></template></details>
      <div class="vp-doc"><Content /></div>
      <PageComments v-if="quiz || page.relativePath === 'final-review/index.md'" :key="page.relativePath" :thread="page.relativePath" />
    </div>

    <aside v-if="quiz" class="quiz-sidebar">
      <div class="sidebar-inner">
        <a class="sidebar-back" :href="withBase(section[1] || '/')">← 返回{{ section[0] || '首页' }}</a>
        <div class="sidebar-title">{{ tocTitle }}<span>共 {{ questionCount }} 题</span></div>
        <div v-for="[name, id, count] in groups" :key="id" class="sidebar-group">
          <a class="sidebar-group-title" :href="`#${id}`">{{ name }}<span>{{ count }}</span></a>
          <div class="question-nav-grid">
            <a v-for="n in Number(count)" :key="n" :href="`#${id}-${n}`" :class="{ current: currentAnchor === `${id}-${n}` }" :aria-label="`${name}第 ${n} 题`">{{ n }}</a>
          </div>
        </div>
      </div>
    </aside>
    <aside v-if="topic" class="quiz-sidebar topic-sidebar">
      <div class="sidebar-inner">
        <a class="sidebar-back" :href="withBase('/topics/')">← 全部章节</a>
        <div class="sidebar-title">{{ frontmatter.tocTitle || '本章目录' }}</div>
        <nav class="topic-toc" :aria-label="frontmatter.tocTitle || '本章目录'">
          <div v-for="h in headings" :key="h.id" class="toc-group" :class="{ open: currentSection === h.id }">
            <a class="topic-anchor" :class="{ current: currentHeading === h.id }" :href="`#${h.id}`">{{ h.text }}</a>
            <div v-if="h.sub.length && currentSection === h.id" class="toc-sub">
              <a v-for="s in h.sub" :key="s.id" class="topic-anchor topic-sub" :class="{ current: currentHeading === s.id }" :href="`#${s.id}`">{{ s.text }}</a>
            </div>
          </div>
        </nav>
      </div>
    </aside>
  </main>

  <footer class="site-footer page-width">
    <span>浙江大学 · Python 程序设计 · 2026 秋冬学期 · 孟炳泉老师班</span>
    <span>课程助教 苏易文</span>
  </footer>
</template>
