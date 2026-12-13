<script setup lang="ts">
import { computed, onUnmounted, reactive, ref, nextTick } from 'vue'
import { withBase } from 'vitepress'
import { data } from '../../../practice/questions.data'
import type { Kind, PracticeQuestion } from '../../../practice/questions.data'

const KINDS: { kind: Kind; name: string; score: number }[] = [
  { kind: 'judgment', name: '判断题', score: 2 },
  { kind: 'choice', name: '单选题', score: 2 },
  { kind: 'blank', name: '填空题', score: 3 },
  { kind: 'programming', name: '编程题', score: 10 }
]
const CHAPTERS = [1, 2, 3, 4, 5, 6]
const PRESET = { judgment: 10, choice: 10, blank: 5, programming: 2 } as Record<Kind, number>

const all = data.questions
const chapters = ref<number[]>([...CHAPTERS])
const counts = reactive<Record<Kind, number>>({ ...PRESET })
const stage = ref<'setup' | 'paper' | 'result'>('setup')
const paper = ref<PracticeQuestion[]>([])
const answers = reactive<Record<string, string[]>>({})
const results = reactive<Record<string, { score: number; full: number; detail?: string; cases?: { ok: boolean; input: string; expected: string; actual: string; error: string }[] }>>({})
const grading = ref(false)
const gradingNote = ref('')
const scoreOf = (k: Kind) => KINDS.find(x => x.kind === k)!.score

function chapterLabel(n: number) {
  return n === 6 ? '第 6 章及期末真题' : `第 ${n} 章`
}
const available = computed(() => {
  const r = {} as Record<Kind, number>
  for (const { kind } of KINDS) r[kind] = all.filter(q => q.kind === kind && chapters.value.includes(q.chapter)).length
  return r
})
const totalChosen = computed(() => KINDS.reduce((s, k) => s + Math.min(counts[k.kind], available.value[k.kind]), 0))

function toggleChapter(n: number) {
  const i = chapters.value.indexOf(n)
  if (i >= 0) chapters.value.splice(i, 1); else chapters.value.push(n)
}
function shuffle<T>(arr: T[]) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
async function start(preset = false) {
  if (preset) { chapters.value = [...CHAPTERS]; Object.assign(counts, PRESET) }
  const picked: PracticeQuestion[] = []
  for (const { kind } of KINDS) {
    const pool = all.filter(q => q.kind === kind && chapters.value.includes(q.chapter))
    picked.push(...shuffle(pool).slice(0, Math.max(0, counts[kind])))
  }
  if (!picked.length) return
  paper.value = picked
  for (const k of Object.keys(answers)) delete answers[k]
  for (const k of Object.keys(results)) delete results[k]
  for (const q of picked) answers[q.id] = q.kind === 'blank' ? Array(q.blanks).fill('') : q.kind === 'programming' ? [''] : ['']
  stage.value = 'paper'
  if (picked.some(q => q.kind === 'programming')) warmup()
  await nextTick(); window.scrollTo({ top: 0 })
}
const sections = computed(() => KINDS.map(k => ({ ...k, items: paper.value.filter(q => q.kind === k.kind) })).filter(s => s.items.length))
const fullScore = computed(() => paper.value.reduce((s, q) => s + scoreOf(q.kind), 0))
const gotScore = computed(() => Object.values(results).reduce((s, r) => s + r.score, 0))
const unanswered = computed(() => paper.value.filter(q => answers[q.id]?.every(a => !a.trim())).length)

// ---------- 判分 ----------
function normBlank(s: string) {
  return s.trim().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/^['"](.*)['"]$/, '$1').replace(/\s+/g, ' ')
}
function sameBlank(user: string, expected: string) {
  const u = normBlank(user), e = normBlank(expected)
  if (u === e) return true
  if (u.replace(/\s/g, '') === e.replace(/\s/g, '') && !/\s/.test(expected.trim())) return true
  const nu = Number(u), ne = Number(e)
  return u !== '' && !isNaN(nu) && !isNaN(ne) && nu === ne && /^-?\d+$/.test(e) === /^-?\d+$/.test(u)
}
function normOutput(s: string) {
  return s.replace(/\r\n/g, '\n').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '')
}

let worker: Worker | null = null
let seq = 0
const pending = new Map<number, (v: any) => void>()
const pyStatus = ref<'idle' | 'loading' | 'ready' | 'failed'>('idle')
function newWorker() {
  worker?.terminate()
  worker = new Worker(withBase('/pyodide-worker.js'), { type: 'module' })
  worker.onmessage = e => { const r = pending.get(e.data.id); if (r) { pending.delete(e.data.id); r(e.data) } }
}
function call(msg: any, timeout: number): Promise<any> {
  if (!worker) newWorker()
  const id = ++seq
  return new Promise(resolve => {
    const timer = setTimeout(() => {
      pending.delete(id)
      newWorker()
      pyStatus.value = 'loading'
      resolve({ ok: false, timeout: true })
    }, timeout)
    pending.set(id, v => { clearTimeout(timer); resolve(v) })
    worker!.postMessage({ id, ...msg })
  })
}
async function warmup() {
  if (pyStatus.value === 'ready' || pyStatus.value === 'loading') return
  pyStatus.value = 'loading'
  const r = await call({ type: 'warmup' }, 120000)
  pyStatus.value = r.ok ? 'ready' : 'failed'
}
onUnmounted(() => worker?.terminate())

async function runCases(q: PracticeQuestion, code: string) {
  if (pyStatus.value !== 'ready') {
    const r = await call({ type: 'warmup' }, 120000)
    pyStatus.value = r.ok ? 'ready' : 'failed'
    if (!r.ok) return null
  }
  const cases = []
  // 函数题：把学生写的函数放进裁判测试程序里一起运行。
  const program = q.judgeProgram ? q.judgeProgram.replace('/* 请在这里填写答案 */', code) : code
  for (const s of q.samples) {
    const r = await call({ type: 'run', code: program, stdin: s.input }, 5000)
    if (r.timeout) { pyStatus.value = 'loading'; warmup() }
    const actual = r.ok ? r.output : ''
    const error = r.timeout ? '运行超过 5 秒，可能是死循环，或者在等待更多输入。' : (r.ok ? r.error : r.error || '运行失败')
    cases.push({ ok: !error && normOutput(actual) === normOutput(s.output), input: s.input, expected: s.output, actual, error })
  }
  return cases
}

async function submit() {
  grading.value = true
  for (const q of paper.value) {
    const full = scoreOf(q.kind)
    const a = answers[q.id]
    if (q.kind === 'judgment' || q.kind === 'choice') {
      results[q.id] = { score: a[0] === q.answer[0] ? full : 0, full }
    } else if (q.kind === 'blank') {
      const right = q.answer.filter((e, i) => sameBlank(a[i] || '', e)).length
      results[q.id] = { score: Math.round(full * right / q.answer.length * 10) / 10, full }
    }
  }
  const progs = paper.value.filter(q => q.kind === 'programming')
  for (const [i, q] of progs.entries()) {
    const full = scoreOf(q.kind)
    const code = answers[q.id][0]
    if (!code.trim()) { results[q.id] = { score: 0, full, detail: '没有作答。' }; continue }
    gradingNote.value = `正在运行编程题 ${i + 1}/${progs.length}…`
    const cases = await runCases(q, code)
    if (!cases) { results[q.id] = { score: 0, full, detail: 'Python 运行环境加载失败，这道题没有判分。请检查网络后重新交卷。' }; continue }
    const passed = cases.filter(c => c.ok).length
    results[q.id] = { score: Math.round(full * passed / cases.length * 10) / 10, full, cases }
  }
  gradingNote.value = ''
  grading.value = false
  stage.value = 'result'
  await nextTick(); window.scrollTo({ top: 0 })
}

function stateOf(q: PracticeQuestion) {
  const r = results[q.id]
  if (!r) return ''
  return r.score === r.full ? 'right' : r.score > 0 ? 'partial' : 'wrong'
}
function judgmentText(v: string) { return v === 'T' ? '正确' : v === 'F' ? '错误' : '未作答' }
function retry() { for (const k of Object.keys(results)) delete results[k]; stage.value = 'paper'; window.scrollTo({ top: 0 }) }
function show(s: string) { return s === '' ? '（空）' : s }
</script>

<template>
  <div class="practice">
    <!-- 组卷 -->
    <section v-if="stage === 'setup'" class="practice-setup">
      <div class="practice-card">
        <h2>一键模拟卷</h2>
        <p>第 1–6 章随机抽题：判断 10 题、单选 10 题、填空 5 题、编程 2 题，满分 {{ 10 * 2 + 10 * 2 + 5 * 3 + 2 * 10 }} 分。</p>
        <button type="button" class="button-primary" @click="start(true)">开始模拟卷</button>
      </div>

      <div class="practice-card">
        <h2>自定义组卷</h2>
        <fieldset>
          <legend>章节范围</legend>
          <div class="chip-row">
            <label v-for="n in CHAPTERS" :key="n" class="chip" :class="{ on: chapters.includes(n) }">
              <input type="checkbox" :checked="chapters.includes(n)" @change="toggleChapter(n)" />{{ chapterLabel(n) }}
            </label>
          </div>
        </fieldset>
        <fieldset>
          <legend>题型和题量</legend>
          <div class="count-grid">
            <label v-for="k in KINDS" :key="k.kind" class="count-item">
              <span>{{ k.name }}<small>每题 {{ k.score }} 分，可选 {{ available[k.kind] }} 题</small></span>
              <input v-model.number="counts[k.kind]" type="number" min="0" :max="available[k.kind]" inputmode="numeric" />
            </label>
          </div>
        </fieldset>
        <p class="practice-hint">第 7、8 章没有练习题，暂不提供。编程题用题目的输入输出样例判分，第一次运行要下载约 10MB 的 Python 运行环境。</p>
        <button type="button" class="button-primary" :disabled="totalChosen === 0" @click="start(false)">生成试卷（{{ totalChosen }} 题）</button>
      </div>
    </section>

    <!-- 试卷与结果 -->
    <section v-else class="practice-paper">
      <div v-if="stage === 'result'" class="score-panel" role="status">
        <div class="score-number">{{ gotScore }}<span> / {{ fullScore }} 分</span></div>
        <div class="score-breakdown">
          <span v-for="s in sections" :key="s.kind">{{ s.name }} {{ s.items.reduce((t, q) => t + (results[q.id]?.score || 0), 0) }}/{{ s.items.length * s.score }}</span>
        </div>
        <div class="score-actions">
          <button type="button" class="button-secondary" @click="retry">重新作答这套题</button>
          <button type="button" class="button-primary" @click="stage = 'setup'">换一套题</button>
        </div>
      </div>
      <div v-else class="paper-bar">
        <span>共 {{ paper.length }} 题，满分 {{ fullScore }} 分</span>
        <span v-if="paper.some(q => q.kind === 'programming')" class="py-status" :class="pyStatus">
          {{ pyStatus === 'ready' ? 'Python 已就绪' : pyStatus === 'failed' ? 'Python 加载失败，编程题将无法判分' : '正在加载 Python…' }}
        </span>
        <button type="button" class="button-text-plain" @click="stage = 'setup'">返回组卷</button>
      </div>

      <div v-for="s in sections" :key="s.kind" class="paper-section">
        <h2 class="quiz-group">{{ s.name }}（每题 {{ s.score }} 分）</h2>
        <article v-for="(q, i) in s.items" :key="q.id" class="question-card practice-question" :class="stateOf(q)">
          <h3><span>{{ i + 1 }}.</span><span class="q-source">{{ q.source }} · {{ q.title }}</span>
            <span v-if="results[q.id]" class="q-score">{{ results[q.id].score }}/{{ results[q.id].full }} 分</span></h3>
          <div class="question-body">
            <div class="vp-doc q-stem" v-html="q.stem"></div>

            <div v-if="q.kind === 'judgment'" class="opt-list" role="radiogroup">
              <label v-for="v in ['T', 'F']" :key="v" class="opt" :class="{ on: answers[q.id][0] === v }">
                <input v-model="answers[q.id][0]" type="radio" :name="q.id" :value="v" :disabled="stage === 'result'" />{{ judgmentText(v) }}
              </label>
            </div>
            <div v-else-if="q.kind === 'choice'" class="opt-list" role="radiogroup">
              <label v-for="o in q.options" :key="o.key" class="opt" :class="{ on: answers[q.id][0] === o.key }">
                <input v-model="answers[q.id][0]" type="radio" :name="q.id" :value="o.key" :disabled="stage === 'result'" /><b>{{ o.key }}.</b><span v-html="o.html"></span>
              </label>
            </div>
            <div v-else-if="q.kind === 'blank'" class="blank-list">
              <label v-for="(b, j) in q.answer" :key="j">
                <span v-if="q.answer.length > 1">第 {{ j + 1 }} 空</span>
                <input v-model="answers[q.id][j]" type="text" autocomplete="off" spellcheck="false" :disabled="stage === 'result'" :placeholder="q.answer.length > 1 ? '' : '填写答案'" />
              </label>
            </div>
            <div v-else class="code-answer">
              <textarea v-model="answers[q.id][0]" spellcheck="false" autocapitalize="off" rows="10" :readonly="stage === 'result'" ":placeholder="q.judgeProgram ? '在这里写题目要求的函数。输入和输出由题目里的裁判测试程序完成。' : '在这里写 Python 代码。不要输出提示语，用 input() 读取输入。'" @keydown.tab.prevent="(e: any) => { const t = e.target; const p = t.selectionStart; answers[q.id][0] = t.value.slice(0, p) + '    ' + t.value.slice(t.selectionEnd); nextTick(() => t.selectionStart = t.selectionEnd = p + 4) }"></textarea>
            </div>

            <!-- 判分结果 -->
            <div v-if="results[q.id]" class="feedback">
              <p v-if="q.kind === 'judgment'">你的答案：{{ judgmentText(answers[q.id][0]) }}。正确答案：{{ judgmentText(q.answer[0]) }}。</p>
              <p v-else-if="q.kind === 'choice'">你的答案：{{ answers[q.id][0] || '未作答' }}。正确答案：{{ q.answer[0] }}。</p>
              <ul v-else-if="q.kind === 'blank'" class="blank-feedback">
                <li v-for="(e, j) in q.answer" :key="j" :class="sameBlank(answers[q.id][j] || '', e) ? 'ok' : 'bad'">
                  <span v-if="q.answer.length > 1">第 {{ j + 1 }} 空：</span>你填 <code>{{ show(answers[q.id][j] || '') }}</code>，参考答案 <code>{{ e }}</code>
                </li>
              </ul>
              <template v-else>
                <p v-if="results[q.id].detail">{{ results[q.id].detail }}</p>
                <div v-for="(c, j) in results[q.id].cases" :key="j" class="case" :class="c.ok ? 'ok' : 'bad'">
                  <div class="case-title">样例 {{ j + 1 }}：{{ c.ok ? '通过' : '未通过' }}</div>
                  <template v-if="!c.ok">
                    <div v-if="c.input" class="case-io"><span>输入</span><pre>{{ c.input }}</pre></div>
                    <div class="case-io"><span>期望输出</span><pre>{{ show(c.expected) }}</pre></div>
                    <div class="case-io"><span>你的输出</span><pre>{{ show(c.actual) }}</pre></div>
                    <div v-if="c.error" class="case-io error"><span>报错</span><pre>{{ c.error }}</pre></div>
                  </template>
                </div>
                <p v-if="results[q.id].cases" class="practice-hint">只用题目给出的样例判分。样例全部通过不代表程序在所有输入下都正确。</p>
              </template>
              <details class="ref-answer">
                <summary>参考答案与解析</summary>
                <div class="vp-doc" v-html="q.answerHtml"></div>
                <div v-if="q.explanationHtml" class="vp-doc" v-html="q.explanationHtml"></div>
                <p><a :href="withBase(q.sourceLink)" target="_blank" rel="noopener">在原题页面查看 →</a></p>
              </details>
            </div>
          </div>
        </article>
      </div>

      <div v-if="stage === 'paper'" class="submit-bar">
        <span v-if="unanswered">还有 {{ unanswered }} 题没有作答。</span>
        <span v-if="gradingNote">{{ gradingNote }}</span>
        <button type="button" class="button-primary" :disabled="grading" @click="submit">{{ grading ? '判分中…' : '交卷并判分' }}</button>
      </div>
    </section>
  </div>
</template>
