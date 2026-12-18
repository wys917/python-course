# Python 程序设计课程学习资源

浙江大学 Python 程序设计课程（2026 秋冬学期，孟炳泉老师班）的辅助学习网站，由课程助教苏易文维护，非学校官方网站。

在线访问：https://wys917.github.io/python-course/

## 网站内容

| 栏目 | 内容 |
| --- | --- |
| 课后作业 | 第 1–5 章作业题目、参考答案与解析，共 245 题 |
| 课堂小测 | 三次上机小测，共 133 题，附参考答案与解析 |
| 期末复习 | 2023–24 春夏理论卷 40 题、上机题与配套练习 29 题，附参考答案与解析 |
| 课程知识点 | 第 1–8 章讲解，按课件整理 |

答案默认收起，点击后展开。支持本地搜索、深浅色切换、代码复制和页面评论。

## 本地预览

需要 Node.js 22 及以上。

```sh
npm ci
npm run dev
```

打开终端里显示的地址即可，保存 Markdown 后页面会自动刷新。

## 测试

```sh
npm run test:e2e  # 浏览器回归测试（首次需要 npx playwright install chromium）
```

## 目录结构

```text
docs/
  assignments/    课后作业
  quizzes/        课堂小测
  final-review/   期末复习与真题
  topics/         课程知识点
  public/         图片等静态资源
  .vitepress/     站点配置、布局与组件
materials/        题目与参考解答的整理数据
scripts/          资料整理与校验脚本
templates/        作业、小测页面模板
tests/            内容测试与浏览器测试
```

## 添加内容

新增作业或小测：复制 `templates/` 里的模板到 `docs/assignments/` 或 `docs/quizzes/`，在对应目录的 `index.md` 里加一张 `ResourceCard` 入口卡片。

题目的写法：

```md
:::: question hw01-q1 | Q01. 题目标题

题干，可包含选项、表格、图片、代码和输入输出样例。

::: answer

参考答案，可使用文字或 Python 代码块。

:::

::: explanation

详细解析。

:::

::::
```

- 外层用四个冒号，内层用三个冒号，容器与正文之间留空行。
- 题目 ID 不含空格，同一页面内不可重复。
- 代码块标记 `python`，输出样例标记 `text`，不要清除样例行尾的空格。
- 图片放在 `docs/public/images/`，Markdown 中写 `![说明](/images/xxx.png)`。
- 公式：行内 `$x^2$`，独立公式用两行 `$$` 包围。
- 想要桌面题号侧栏和手机分组目录，在 frontmatter 里加 `questionGroups`，格式参考 `docs/quizzes/quiz-02.md`。

## 更新通知

首页弹出的更新通知在 `docs/.vitepress/theme/components/UpdateNotice.vue`。修改其中的 `VERSION`，访客会再看到一次。

## 页面评论

作业、小测和期末复习页底部的「本页讨论」使用 giscus，对应本仓库 Discussions 的 General 分类。更改页面文件名时，应同步迁移对应的讨论标题。
