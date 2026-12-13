import { readFileSync } from 'node:fs'
import { basename, dirname } from 'node:path'
import { createMarkdownRenderer, defineLoader } from 'vitepress'

// 从作业、小测和期末真题页面里读出题目，供“自动组题”使用。
// 题目页面是唯一的数据来源：改了题目页面，组题里的题目也会跟着更新。

export type Kind = 'judgment' | 'choice' | 'blank' | 'programming'

export interface Sample { input: string; output: string }

export interface PracticeQuestion {
  id: string
  kind: Kind
  chapter: number
  source: string
  sourceLink: string
  title: string
  stem: string
  options: { key: string; html: string }[]
  answer: string[]
  blanks: number
  answerHtml: string
  explanationHtml: string
  samples: Sample[]
  referenceCode: string
  /** 函数题：裁判测试程序，学生代码会替换其中的占位行后再运行。 */
  judgeProgram: string
}

export interface PracticeData {
  questions: PracticeQuestion[]
  skipped: { id: string; reason: string }[]
}

declare const data: PracticeData
export { data }

const SOURCES: { file: string; name: string; chapter?: number }[] = [
  { file: 'assignments/homework-01.md', name: '第1章作业', chapter: 1 },
  { file: 'assignments/homework-02.md', name: '第2章作业', chapter: 2 },
  { file: 'assignments/homework-03.md', name: '第3章作业', chapter: 3 },
  { file: 'assignments/homework-04.md', name: '第4章作业', chapter: 4 },
  { file: 'assignments/homework-05.md', name: '第5章作业', chapter: 5 },
  // 前两次小测按覆盖的最高章节归类，第三次小测按题目区分第 5、6 章。
  { file: 'quizzes/quiz-01.md', name: '第一次上机小测', chapter: 2 },
  { file: 'quizzes/quiz-02.md', name: '第二次上机小测', chapter: 4 },
  { file: 'quizzes/quiz-03.md', name: '第三次上机小测', chapter: 6 },
  // 期末真题涉及第 1–6 章，按最高章节 6 归类，只在勾选到第 6 章时出现。
  { file: 'final-review/past-exams.md', name: '期末上机真题', chapter: 6 }
]

// 第三次小测的原卷题号有重复，按页面内唯一的题目 ID 标记第 6 章函数题。
const quiz03Functions = new Set([
  'judgment-9',
  'choice-6', 'choice-7', 'choice-8', 'choice-9', 'choice-10', 'choice-11',
  ...Array.from({ length: 12 }, (_, i) => 'blank-' + (i + 4))
])

const QUESTION_RE = /^:::: question (\S+) \| (.*?)\n([\s\S]*?)^::::\s*$/gm
const ANSWER_RE = /<div class="answer-section-label">参考答案 <span>ANSWER<\/span><\/div>\s*\n([\s\S]*?)(?=<div class="explanation">|^:::\s*$)/m
const EXPLANATION_RE = /<div class="explanation">\s*\n\s*<div class="section-label">解析 <span>EXPLANATION<\/span><\/div>\s*\n([\s\S]*?)\n<\/div>\s*\n+:::\s*$/m

function kindOf(id: string, file: string): Kind | null {
  if (file.startsWith('final-review/')) return 'programming'
  const k = id.replace(/-\d+$/, '')
  // 函数题在组卷里归入编程题：学生写函数，裁判程序负责读入和输出。
  if (k === 'function') return 'programming'
  return (['judgment', 'choice', 'blank', 'programming'] as const).find(x => x === k) || null
}

function stripTags(md: string) {
  return md.replace(/<div class="question-tags">[\s\S]*?<\/div>/g, '').trim()
}

/** 拆出“A. …”选项。选项既可能是 **A.** 段落，也可能写在 text 代码块里。 */
function splitOptions(stem: string) {
  // 选项文字可能紧跟在 **A.** 后面，也可能是下一段的代码块（如 **D.** 后接一个 python 代码块）。
  const bold = [...stem.matchAll(/^\*\*([A-H])\.\*\*[ \t]*(.*)$(?:\n\n```[a-z]*\n([\s\S]*?)\n```)?/gm)]
  if (bold.length >= 2) {
    const first = bold[0].index!
    const md = (m: RegExpMatchArray) => m[2].trim() || (m[3] !== undefined ? '`' + m[3].trim() + '`' : '')
    return { stem: stem.slice(0, first).trim(), options: bold.map(m => ({ key: m[1], md: md(m) })) }
  }
  const blocks = [...stem.matchAll(/```text\n([\s\S]*?)```/g)]
  for (const b of blocks.reverse()) {
    const lines = b[1].split('\n')
    const start = lines.findIndex(l => /^A\.\s/.test(l))
    if (start < 0) continue
    const opts = lines.slice(start).filter(l => /^[A-H]\.\s/.test(l)).map(l => ({ key: l[0], md: '`' + l.slice(3).trim() + '`' }))
    if (opts.length < 2) continue
    const before = lines.slice(0, start).join('\n').trim()
    const replaced = before ? '```text\n' + before + '\n```' : ''
    const newStem = (stem.slice(0, b.index!) + replaced + stem.slice(b.index! + b[0].length)).trim()
    return { stem: newStem, options: opts }
  }
  return null
}

/** 从参考答案里取出填空题每个空的标准答案。 */
function blankAnswers(answer: string): string[] | null {
  const slots = [...answer.matchAll(/第\d+空：\s*(?:`([^`\n]+)`|([^；。\n]+))/g)].map(m => (m[1] ?? m[2]).trim())
  if (slots.length) return slots
  const fenced = answer.match(/^```text\n([\s\S]*?)\n```$/)
  if (fenced) return [fenced[1]]
  // 只取答案开头连续的行内代码；括号里的补充说明不算答案。
  const head = answer.split(/（|\n\n/)[0]
  const codes = [...head.matchAll(/`([^`]+)`/g)].map(m => m[1])
  if (!codes.length) return null
  const rest = head.replace(/`[^`]+`/g, '').replace(/[、；，。\s]/g, '')
  return rest ? null : codes
}

function countBlanks(stem: string) {
  return (stem.match(/_{3,}/g) || []).length
}

/** 取出输入/输出样例，按出现顺序配对。原题的样例编号有笔误（如两个“输出样例1”），所以不按编号配对。 */
function extractSamples(stem: string): Sample[] {
  const re = /^(?:#{2,4}\s*|\*\*)?(输入|输出)样例[^\n]*\n([\s\S]*?)(?=^#{2,4}\s|^\*\*[^*\n]+[:：]\*\*|^(?:\*\*)?(?:输入|输出)样例|$(?![\s\S]))/gm
  const ins: string[] = []; const outs: string[] = []
  for (const m of stem.matchAll(re)) {
    const code = m[2].match(/```[a-z]*\n([\s\S]*?)```/)
    if (!code) continue
    let text = code[1]
    if (/□/.test(m[0].split('\n')[0])) text = text.replace(/□/g, ' ')
    ;(m[1] === '输入' ? ins : outs).push(text)
  }
  return outs.map((output, i) => ({ input: ins[i] ?? '', output }))
}

// 原题样例与题意冲突、已在 materials/README.md 记录的样例，不用来判分。
const BAD_SAMPLES: Record<string, number[]> = {
  'homework-03/programming-8': [2] // 变位词题样例 3：Wellcom / mocllew 按题意应为 yes
}

export default defineLoader({
  watch: ['../assignments/homework-*.md', '../quizzes/quiz-*.md', '../final-review/past-exams.md'],
  async load(files: string[]): Promise<PracticeData> {
    // VitePress 传入的是 watch 匹配到的绝对路径，由此得到 docs 目录。
    const anchor = files.find(f => f.endsWith('/final-review/past-exams.md'))
    if (!anchor) throw new Error('找不到 final-review/past-exams.md')
    const root = dirname(dirname(anchor)) + '/'
    const md = await createMarkdownRenderer(root, { theme: { light: 'github-light', dark: 'github-dark' } }, '/')
    const render = (text: string) => text ? md.render(text, { relativePath: 'practice/index.md' }) : ''
    const questions: PracticeQuestion[] = []
    const skipped: PracticeData['skipped'] = []
    const seen = new Set<string>()

    for (const src of SOURCES) {
      let text = ''
      try { text = readFileSync(root + src.file, 'utf8') } catch { continue }
      const page = basename(src.file, '.md')
      for (const m of text.matchAll(QUESTION_RE)) {
        const [, qid, title, body] = m
        const id = `${page}/${qid}`
        const kind = kindOf(qid, src.file)
        const [rawStem] = body.split(/^::: answer\s*$/m)
        const stemMd = stripTags(rawStem)
        const answerMd = (body.match(ANSWER_RE)?.[1] || '').trim()
        const explanationMd = (body.match(EXPLANATION_RE)?.[1] || '').trim()
        const skip = (reason: string) => skipped.push({ id, reason })
        if (!kind || !answerMd) { skip('无法识别题型或答案'); continue }

        // 小测里与作业完全相同的题只保留一份。
        const key = kind + stemMd.replace(/\s+/g, '')
        if (seen.has(key)) continue
        seen.add(key)

        const q: PracticeQuestion = {
          id, kind, source: src.name,
          chapter: page === 'quiz-03' ? (quiz03Functions.has(qid) ? 6 : 5) : src.chapter || 0,
          sourceLink: `/${src.file.replace(/\.md$/, '.html')}#${qid}`,
          title, stem: '', options: [], answer: [], blanks: 0,
          answerHtml: render(answerMd), explanationHtml: render(explanationMd),
          samples: [], referenceCode: '', judgeProgram: ''
        }

        if (kind === 'judgment') {
          const a = answerMd.match(/^([TF])（/)
          if (!a || !/^[TF]（(正确|错误)）。$/.test(answerMd)) { skip('判断题答案带附加条件'); continue }
          q.answer = [a[1]]
          q.stem = render(stemMd)
        } else if (kind === 'choice') {
          const a = answerMd.match(/^([A-H])(?:[。（]|$)/)
          const split = splitOptions(stemMd)
          if (!a || !split) { skip(a ? '没有选项' : '没有唯一正确选项'); continue }
          q.answer = [a[1]]
          q.stem = render(split.stem)
          // 选项末尾的 {…} 会被 markdown-it-attrs 当成属性块，所以按普通段落渲染再去掉外层 <p>。
          q.options = split.options.map(o => ({ key: o.key, html: md.render(o.md, { relativePath: 'practice/index.md' }).trim().replace(/^<p>([\s\S]*)<\/p>$/, '$1') }))
        } else if (kind === 'blank') {
          const answers = blankAnswers(answerMd)
          if (!answers) { skip('填空答案无法自动比对'); continue }
          if (answers.some(x => x.includes('□'))) { skip('答案含有用 □ 表示的空格，无法可靠比对'); continue }
          q.answer = answers
          q.blanks = answers.length
          if (countBlanks(stemMd) < answers.length && answers.length > 1) { skip('空的个数与答案对不上'); continue }
          q.stem = render(stemMd)
        } else {
          const samples = extractSamples(stemMd).filter((_, i) => !(BAD_SAMPLES[id] || []).includes(i))
          if (!samples.length) { skip('没有输出样例'); continue }
          q.samples = samples
          q.referenceCode = answerMd.match(/```python\n([\s\S]*?)```/)?.[1] || ''
          if (qid.startsWith('function-')) {
            const jm = stemMd.match(/####\s*裁判测试程序样例[^\n]*\n\s*```python\n([\s\S]*?)```([\s\S]*?)(?=^####)/m)
            // PTA 模板里的提示行不是代码；原题排版有时把最后几行放到了代码块外面。
            const trailing = jm?.[2].trim() || ''
            const judge = jm ? [
              ...jm[1].split('\n').filter(l => !l.trim().startsWith('在这里给出函数被调用进行测试的例子')),
              ...(trailing && !/[\u4e00-\u9fff]/.test(trailing) ? trailing.split('\n').map(l => l.replace(/\s+$/, '')).filter(Boolean) : [])
            ].join('\n') : ''
            if (!judge.includes('/* 请在这里填写答案 */')) { skip('函数题缺少裁判测试程序'); continue }
            q.judgeProgram = judge
          }
          q.stem = render(stemMd)
        }
        questions.push(q)
      }
    }
    return { questions, skipped }
  }
})
