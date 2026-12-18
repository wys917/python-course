---
title: 期末上机真题
eyebrow: PAST EXAMS
description: 往届期末上机编程题、参考代码与解析。
code: Past Exams
questionGroups:
  - [2025-26 春夏 第一场, spring-2526-1, 3]
  - [2025-26 秋冬 第二场, autumn-2526-2, 3]
  - [2025-26 秋冬 第三场, autumn-2526-3, 3]
  - [2024-25 秋冬 第三场, autumn-2425-3, 2]
  - [2024-25 秋冬 第一题变式, variants-2425, 2]
  - [2024-25 秋冬 同类练习, stairs-2425, 1]
  - [2024 秋冬 第三场, autumn-24-3, 2]
  - [2024 年 6 月 第四场, fourth-24, 2]
  - [2022 春夏, spring-22, 1]
  - [2021 年 7 月 8 日下午, july-21, 1]
  - [2019-20 同类练习, related-1920, 1]
  - [2017 年 6 月 机考回忆, june-17, 6]
  - [样题, sample, 2]
---

<div class="editor-note">

本页共 **29 题**。做题前可以先看标题里的来源标注，判断题面与原卷的关系。

- **回忆版**　考生回忆了较完整的考题，个别细节或样例可能与原卷有出入。
- **回忆改编**　考生只记得考题大意，本站据此补写了输入输出、数据范围或样例。
- **同类练习**　考生推荐了与考题相似的练习，未提供完整原题。可用来练习相同的解题思路，不能据此认定考试出过这道题。

练习时以本页题面为准。点击题目旁的「CC98 原帖」可查看考生当时的描述。

</div>

<h2 id="spring-2526-1" class="quiz-group">2025-26 春夏 第一场<span>3 QUESTIONS</span></h2>

:::: question spring-2526-1-1 | 春夏第一场 第1题 分数序列求和

输入一个正整数 n，计算并输出如下分数序列的前 n 项之和：

1 + 1/3 + 1/5 + …… + 1/(2n-1)

#### 输入格式:

输入一个正整数 n。

#### 输出格式:

输出该序列的和，结果保留两位小数，并占 10 个字符宽度，右对齐。

#### 输入样例（自拟）:

```text
3
```

#### 输出样例（自拟，`□` 表示空格）:

```text
□□□□□□1.53
```

<div class="question-tags"><span class="question-tag">累加</span><span class="question-tag">格式化输出</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
total = 0
for i in range(1, n + 1):
    total += 1 / (2 * i - 1)
print('{:10.2f}'.format(total))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 第 i 项的分母是 2i−1（i = 1、2、3 时分别是 1、3、5），用循环把每一项加到 `total` 里。

**格式 `{:10.2f}`：** 冒号后面是格式说明。`10` 表示总共占 10 个字符宽，不够时在**左边**补空格，也就是右对齐；`.2f` 表示保留 2 位小数。

**用 n = 3 走一遍：**

| i | 分母 2i−1 | 这一项 | total |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 1 |
| 2 | 3 | 0.3333 | 1.3333 |
| 3 | 5 | 0.2 | 1.5333 |

`1.53` 只有 4 个字符，左边补 6 个空格，凑成 10 个字符宽。

**易错点：** 循环 `range(1, n + 1)` 要包含 n；分母写成 `2 * i - 1`，写成 `2 * i + 1` 会多算一项。

</div>

:::

::::

:::: question spring-2526-2 | 春夏第一场 第2题 字符串加密（回忆版）

输入一行字符串，按下面的规则加密并输出结果：

- 大写字母做字母表对称转换：A→Z，B→Y，……，Z→A。
- 小写字母向后移动三位，超过 z 后从 a 重新开始：a→d，……，x→a，y→b，z→c。
- 数字字符变成 10 减该数字的结果，其中 0 仍为 0。例如 3→7，8→2。
- 其他字符保持不变。

#### 输入样例（自拟）:

```text
Ab xyz 038
```

#### 输出样例（自拟）:

```text
Ze abc 072
```

<div class="question-tags"><span class="question-tag">字符串遍历</span><span class="question-tag">chr / ord</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
s = input()
result = ''
for ch in s:
    if ch.isupper():
        result += chr(ord('Z') - (ord(ch) - ord('A')))
    elif ch.islower():
        result += chr((ord(ch) - ord('a') + 3) % 26 + ord('a'))
    elif ch.isdigit():
        result += str((10 - int(ch)) % 10)
    else:
        result += ch
print(result)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 逐个字符判断类型，按规则变换后拼到 `result` 末尾。`isupper`、`islower`、`isdigit` 分别判断大写、小写、数字。`ord` 把字符变成编码数字，`chr` 把编码变回字符。

**大写对称：** `ord(ch) - ord('A')` 是这个字母在字母表中的位置（A 为 0）。对称转换就是从 Z 往回数同样的位置：`ord('Z') - 位置`。例如 B 的位置是 1，对应 `Z` 往回 1 位，得到 Y。

**小写后移：** 位置加 3 之后对 26 取余，超过 z 就绕回 a。例如 y 的位置是 24，(24+3) % 26 = 1，对应 b。

**数字：** `(10 - 数字) % 10`。`% 10` 是为了让 0 变成 0，而不是 10。

**用样例走一遍（`Ab xyz 038`）：**

| 字符 | 类型 | 结果 |
| --- | --- | --- |
| A | 大写 | Z |
| b | 小写 | e |
| 空格 | 其他 | 空格 |
| x、y、z | 小写 | a、b、c |
| 0、3、8 | 数字 | 0、7、2 |

输出 `Ze abc 072`。

</div>

:::

::::

:::: question spring-2526-3 | 春夏第一场 第3题 外卖搭配推荐（回忆版）

外卖平台记录了若干用户的历史点餐记录，每条记录是一名用户一次购买的所有食品。给定一个目标食品，要为用户推荐最常与它一起出现的其他食品。

- 只统计包含目标食品的记录。
- 在这些记录中统计除目标食品以外的各食品出现次数，推荐次数最多的。
- 次数并列最多时，按字典序升序输出，用一个空格分隔。
- 没有包含目标食品的记录，或这些记录里没有其他食品，输出 `NONE`。

#### 输入格式:

第一行是一个二维列表，表示历史点餐记录；第二行是目标食品。

#### 输入样例:

```text
[['炸鸡', '薯条', '可乐'], ['炸鸡', '薯条'], ['可乐', '薯条'], ['炸鸡', '薯条']]
薯条
```

#### 输出样例:

```text
炸鸡
```

<div class="question-tags"><span class="question-tag">eval</span><span class="question-tag">字典计数</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
history = eval(input())
target = input()
count = {}
for record in history:
    if target in record:
        for item in record:
            if item != target:
                count[item] = count.get(item, 0) + 1
if not count:
    print('NONE')
else:
    best = max(count.values())
    names = sorted(name for name in count if count[name] == best)
    print(' '.join(names))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 用字典 `count` 记录“食品 → 和目标一起出现的次数”。

1. `eval(input())` 把输入的列表字面量直接变成 Python 列表。
2. 遍历每条记录，只处理包含目标的记录（`target in record`）。
3. 对这条记录里**不是目标**的食品，次数加 1。`count.get(item, 0)` 表示取不到时当 0。
4. 字典为空，说明没有可推荐的食品，输出 `NONE`。
5. 否则先求最大次数，再取出所有等于最大次数的名字，排序后用空格连接。`' '.join(...)` 不会在末尾留空格。

**用样例走一遍（目标 `薯条`）：**

| 记录 | 含薯条？ | 计数后的 count |
| --- | --- | --- |
| 炸鸡、薯条、可乐 | 是 | 炸鸡 1，可乐 1 |
| 炸鸡、薯条 | 是 | 炸鸡 2，可乐 1 |
| 可乐、薯条 | 是 | 炸鸡 2，可乐 2 |
| 炸鸡、薯条 | 是 | 炸鸡 3，可乐 2 |

最大次数是 3，只有炸鸡，输出 `炸鸡`。

**易错点：** 并列时要全部输出并排序；没有可推荐的食品要输出 `NONE`，不是空行。

</div>

:::

::::

<h2 id="autumn-2526-2" class="quiz-group">2025-26 秋冬 第二场<span>3 QUESTIONS</span></h2>

:::: question autumn-2526-2-1 | 秋冬第二场 第1题 能被3整除但不能被2整除的数之和（回忆版）

输入正整数 n，求 1 到 n 中所有**能被 3 整除但不能被 2 整除**的整数的和，输出时占 8 位、右对齐。

#### 输入样例:

```text
10
```

#### 输出样例（`□` 表示空格）:

```text
□□□□□□12
```

<div class="question-tags"><span class="question-tag">条件累加</span><span class="question-tag">格式化输出</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
total = 0
for i in range(1, n + 1):
    if i % 3 == 0 and i % 2 != 0:
        total += i
print('{:8d}'.format(total))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 遍历 1 到 n，两个条件同时满足才累加：`i % 3 == 0`（能被 3 整除）并且 `i % 2 != 0`（不能被 2 整除，即奇数）。

**格式 `{:8d}`：** `d` 表示整数，`8` 表示总宽度 8，不足时左边补空格，即右对齐。

**用 n = 10 走一遍：** 1 到 10 中能被 3 整除的有 3、6、9，其中 6 是偶数，被排除，剩下 3 和 9，和为 12。`12` 只有 2 个字符，左边补 6 个空格。

**易错点：** 两个条件要用 `and` 连接，不能写成 `or`。

</div>

:::

::::

:::: question autumn-2526-2-2 | 秋冬第二场 第2题 选课推荐（回忆版）

学校提供了学长学姐的过往选课表。先输入一个二维列表（每个子列表是一位学长或学姐的选课列表），再输入一个字符串 s，表示某位同学已经选的课程。

从选了 s 的学长学姐的课表中，找出 s 以外的其他课程，统计出现次数，推荐次数最多的课程。多门课程次数并列时，按字母顺序从小到大全部输出，用空格隔开。如果没有人选 s，或者选了 s 的人没有选其他课程，输出 `NONE`。

#### 输入样例1:

```text
[['physics','maths','chemistry'],['physics','maths']]
maths
```

#### 输出样例1:

```text
physics
```

#### 输入样例2:

```text
[['physics','chemistry'],['maths']]
biology
```

#### 输出样例2:

```text
NONE
```

**说明：** 原回忆卷的第二个样例没有写出第二行输入，这里补了一个没人选过的课程 `biology`，结果同样是 `NONE`（已用代码验证）。

<div class="question-tags"><span class="question-tag">eval</span><span class="question-tag">字典计数</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
history = eval(input())
target = input()
count = {}
for courses in history:
    if target in courses:
        for course in courses:
            if course != target:
                count[course] = count.get(course, 0) + 1
if not count:
    print('NONE')
else:
    best = max(count.values())
    names = sorted(name for name in count if count[name] == best)
    print(' '.join(names))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

这道题和春夏第一场的“外卖搭配推荐”是同一类题，做法完全一样：只统计包含目标的记录，数其余元素出现的次数，取最大值，并列时排序后输出，一个都没有就输出 `NONE`。

**用样例 1 走一遍（目标 `maths`）：**

| 课表 | 含 maths？ | 计数后的 count |
| --- | --- | --- |
| physics、maths、chemistry | 是 | physics 1，chemistry 1 |
| physics、maths | 是 | physics 2，chemistry 1 |

最大次数是 2，只有 physics，输出 `physics`。

样例 2 中没有任何课表含 `biology`，`count` 一直为空，输出 `NONE`。

</div>

:::

::::

:::: question autumn-2526-2-3 | 秋冬第二场 第3题 提取八进制字符（回忆版）

输入一个字符串，取出其中所有可以当作八进制数字的字符（`'0'` 到 `'7'`），按原顺序拼成一个八进制数字串，再把它转换成十进制整数输出。如果一个这样的字符都没有，输出 `NONE`。

#### 输入样例1:

```text
8&9
```

#### 输出样例1:

```text
NONE
```

#### 输入样例2（原卷作者说明这个样例是 AI 给的）:

```text
a1b2c7d8e
```

#### 输出样例2:

```text
87
```

<div class="question-tags"><span class="question-tag">字符串筛选</span><span class="question-tag">进制转换</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
s = input()
digits = ''
for ch in s:
    if ch in '01234567':
        digits += ch
if digits == '':
    print('NONE')
else:
    print(int(digits, 8))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 先筛选，再转换。

1. 遍历字符串，字符属于 `'01234567'` 就接到 `digits` 后面。注意 `8` 和 `9` 不是八进制数字。
2. 一个都没筛出来（`digits` 仍是空串），输出 `NONE`。
3. 否则用 `int(digits, 8)`：第二个参数 8 表示把字符串当作**八进制**解析，结果是十进制整数。

**用样例 2 走一遍：** `a1b2c7d8e` 中属于 0 到 7 的字符依次是 1、2、7，拼成 `"127"`。八进制 127 转十进制：1×64 + 2×8 + 7 = 87。

**样例 1：** `8&9` 里的 8 和 9 都不是八进制数字，没有可用字符，输出 `NONE`。

**易错点：** `int("", 8)` 会报错，所以空串必须先判断。

</div>

:::

::::

<h2 id="autumn-2526-3" class="quiz-group">2025-26 秋冬 第三场<span>3 QUESTIONS</span></h2>

:::: question autumn-2526-3-1 | 秋冬第三场 第1题 交错求和

输入一个正整数 m，计算并输出交错求和：

1 - 2 + 3 - 4 + 5 - 6 + …… ± m

从 1 开始为正号，之后正负交替。

#### 输入格式:

一行，一个正整数 m。

#### 输出格式:

输出交错求和的结果（整数）。

#### 输入样例:

```text
5
```

#### 输出样例:

```text
3
```

<div class="question-tags"><span class="question-tag">交替符号</span><span class="question-tag">累加</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
m = int(input())
total = 0
for i in range(1, m + 1):
    if i % 2 == 1:
        total += i
    else:
        total -= i
print(total)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 奇数项为正、偶数项为负，遍历 1 到 m，奇数加、偶数减。

**用 m = 5 走一遍：**

| i | 奇偶 | 操作 | total |
| --- | --- | --- | --- |
| 1 | 奇 | +1 | 1 |
| 2 | 偶 | −2 | −1 |
| 3 | 奇 | +3 | 2 |
| 4 | 偶 | −4 | −2 |
| 5 | 奇 | +5 | 3 |

输出 `3`。m 为偶数时结果是负数，例如 m = 6 得到 −3。

</div>

:::

::::

:::: question autumn-2526-3-2 | 秋冬第三场 第2题 早餐卡路里筛选与排序（回忆版）

给定一个卡路里字典（回忆卷自造，仅用于理解题意）：鸡蛋 90，牛奶 120，面包 80，咖啡 30，油条 250，豆浆 110，燕麦 150，酸奶 140，果汁 100，培根 200。

输入一个二维列表 L，`L[i]` 是第 i+1 类早餐包含的食物名称；第二行输入目标卡路里 m。

计算每类早餐的总卡路里，找出总卡路里**严格小于** m 的类别序号（从 1 开始），按总卡路里升序输出；总卡路里相同时按序号升序。没有满足的类别输出 `NONE`。

#### 输入样例:

```text
[["鸡蛋","牛奶"],["面包","咖啡"],["油条","豆浆"],["燕麦","酸奶","果汁"],["培根","鸡蛋","牛奶"]]
250
```

#### 输出样例:

```text
2 1
```

<div class="question-tags"><span class="question-tag">字典查值</span><span class="question-tag">多关键字排序</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
cal = {'鸡蛋': 90, '牛奶': 120, '面包': 80, '咖啡': 30, '油条': 250,
       '豆浆': 110, '燕麦': 150, '酸奶': 140, '果汁': 100, '培根': 200}
L = eval(input())
m = int(input())
result = []
for index in range(len(L)):
    total = 0
    for name in L[index]:
        total += cal[name]
    if total < m:
        result.append((total, index + 1))
result.sort()
if result:
    print(*[item[1] for item in result])
else:
    print('NONE')
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 算每类的总卡路里，把满足条件的存成 `(总卡路里, 序号)` 元组，排序后只输出序号。

**为什么存元组：** 元组排序时先比较第一项（总卡路里），相同再比较第二项（序号），正好符合“先按卡路里升序，相同按序号升序”。

**用样例走一遍：**

| 序号 | 食物 | 总卡路里 | 小于 250？ |
| --- | --- | --- | --- |
| 1 | 鸡蛋、牛奶 | 90+120 = 210 | 是 |
| 2 | 面包、咖啡 | 80+30 = 110 | 是 |
| 3 | 油条、豆浆 | 250+110 = 360 | 否 |
| 4 | 燕麦、酸奶、果汁 | 150+140+100 = 390 | 否 |
| 5 | 培根、鸡蛋、牛奶 | 200+90+120 = 410 | 否 |

结果列表是 `[(210, 1), (110, 2)]`，排序后变成 `[(110, 2), (210, 1)]`，输出 `2 1`。

**易错点：** 条件是严格小于，等于 m 的不算；序号从 1 开始，要用 `index + 1`。

</div>

:::

::::

:::: question autumn-2526-3-3 | 秋冬第三场 第3题 十六进制字符筛选、逆序、转十进制

输入一个字符串 s，从左往右筛选出属于十六进制字符集合的字符（`0-9`、`a-f`、`A-F`），按出现顺序组成新串，再把新串**逆序**，当作十六进制数，输出对应的十进制整数。没有任何十六进制字符时输出 `NONE`。

#### 输入样例1:

```text
xxabZ19
```

#### 输出样例1:

```text
37306
```

#### 输入样例2:

```text
GHI-xyz
```

#### 输出样例2:

```text
NONE
```

<div class="question-tags"><span class="question-tag">字符串筛选</span><span class="question-tag">进制转换</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
s = input()
kept = ''
for ch in s:
    if ch in '0123456789abcdefABCDEF':
        kept += ch
if kept == '':
    print('NONE')
else:
    print(int(kept[::-1], 16))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 筛选、逆序、转换三步。

1. 遍历字符串，属于十六进制字符集合的就接到 `kept` 后面。
2. `kept[::-1]` 是切片写法，步长 −1 表示从后往前取，得到逆序字符串。
3. `int(字符串, 16)` 把字符串当作十六进制数转成十进制。

**用样例 1 走一遍：** `xxabZ19` 中属于十六进制的字符依次是 a、b、1、9（x、Z 不是），拼成 `ab19`；逆序得 `91ba`；十六进制 91ba = 9×4096 + 1×256 + 11×16 + 10 = 37306。

**样例 2：** `GHI-xyz` 里没有十六进制字符，输出 `NONE`。

**易错点：** 大小写字母 a-f、A-F 都要算；空串要先判断，否则 `int('', 16)` 会报错。

</div>

:::

::::

<h2 id="autumn-2425-3" class="quiz-group">2024-25 秋冬 第三场<span>2 QUESTIONS</span></h2>

:::: question autumn-2425-3-1 | 2024-25 秋冬第三场 第1题 求数列前 n 项和（回忆版）

输入一个正整数 n，计算数列 1/2 + 1/6 + 1/10 + …… 的前 n 项之和，在一行中输出结果，保留 2 位小数。

#### 输入样例:

```text
3
```

#### 输出样例:

```text
0.77
```

<div class="question-tags"><span class="question-tag">累加</span><span class="question-tag">找规律</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
total = 0
for i in range(n):
    total += 1 / (4 * i + 2)
print(f'{total:.2f}')
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**找规律：** 分母依次是 2、6、10，每次加 4，所以第 k 项（k 从 1 开始）的分母是 4k−2。代码里 `i` 从 0 开始，对应分母 `4 * i + 2`。

**用 n = 3 走一遍：**

| i | 分母 | 这一项 | total |
| --- | --- | --- | --- |
| 0 | 2 | 0.5 | 0.5 |
| 1 | 6 | 0.1667 | 0.6667 |
| 2 | 10 | 0.1 | 0.7667 |

保留 2 位小数得 `0.77`。

</div>

:::

::::

:::: question autumn-2425-3-2 | 2024-25 秋冬第三场 第2题 判断马尔可夫矩阵（回忆版）

马尔可夫矩阵满足三个条件：

1. 是方阵（n×n）。
2. 所有元素非负。
3. 每一行的和等于 1。

给定一个矩阵，是马尔可夫矩阵输出 `yes`，否则输出 `no`。

#### 输入格式:

第一行一个正整数 n，随后 n 行，每行给出 n 个数，以空格分隔。

#### 输入样例1:

```text
3
0 0 1
0.5 0.5 0
0.3 0.5 0.2
```

#### 输出样例1:

```text
yes
```

#### 输入样例2（自拟，有负数且行和不为 1）:

```text
4
0.1 0.4 0.5 0
1 0 0 0
-0.5 0.5 1 0
0.2 0.8 0 0
```

#### 输出样例2:

```text
no
```

<div class="question-tags"><span class="question-tag">矩阵</span><span class="question-tag">浮点数比较</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
ok = True
for _ in range(n):
    row = list(map(float, input().split()))
    if len(row) != n:
        ok = False
    for x in row:
        if x < 0:
            ok = False
    if abs(sum(row) - 1) > 1e-9:
        ok = False
print('yes' if ok else 'no')
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 用标记 `ok` 先假设成立，逐行检查，一旦发现违反条件就改成 `False`，但**要把 n 行都读完**再输出，避免输入错位。

**逐项检查：**

- 方阵：每行元素个数 `len(row)` 应等于 n。
- 非负：行内有 `x < 0` 就不是。
- 行和为 1：不能直接写 `sum(row) == 1`，因为浮点数有误差（例如 0.1+0.2 不恰好等于 0.3），所以用 `abs(sum(row) - 1) > 1e-9` 判断“差得太多”。

**用样例 1 走一遍：** 三行的和分别是 1、1、1.0，元素都非负，每行 3 个数，输出 `yes`。

**样例 2：** 第 3 行有 −0.5，输出 `no`。

**说明：** 回忆卷里的第二个样例是 4 行、每行 3 个数，本身不是方阵，所以这里改成了自拟的方阵样例。

</div>

:::

::::

<h2 id="variants-2425" class="quiz-group">2024-25 秋冬 第一题变式<span>2 QUESTIONS</span></h2>

:::: question variants-2425-1 | 过滤 5 的倍数后求和（回忆改编）

<div class="exam-source"><span>据主楼附件第 2 页转述，补定输入格式和空集规则。</span><a href="https://www.cc98.org/topic/6052399" target="_blank" rel="noopener noreferrer">CC98 原帖 ↗</a></div>

给定一组整数，删除其中所有能被 5 整除的元素，求剩余元素的和。重复出现的数按出现次数计算。0 和负的 5 的倍数也要删除。

#### 输入格式

一行给出 1 至 10⁵ 个整数，相邻整数以空格分隔。每个整数的绝对值不超过 10⁹。输入不含表示元素个数的前缀。

#### 输出格式

输出一个整数，表示剩余元素的总和。如果所有元素都被删除，输出 `0`。

#### 输入样例 1

```text
5 2 -10 0 8 -1
```

#### 输出样例 1

```text
9
```

#### 输入样例 2

```text
0 15 -5
```

#### 输出样例 2

```text
0
```

#### 输入样例 3

```text
-6 5 -6 10 1
```

#### 输出样例 3

```text
-11
```

**样例 3 说明**　去掉 5 和 10，两个 −6 都要保留，因此结果为 −6 − 6 + 1 = −11。

<div class="question-tags"><span class="question-tag">筛选</span><span class="question-tag">取余</span><span class="question-tag">累加</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
total = 0
for x in map(int, input().split()):
    if x % 5 != 0:
        total += x
print(total)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

逐个判断余数，只把余数非零的数加入总和。第一组留下 2、8 和 −1，和为 9。零和负的 5 的倍数也会被过滤。直接累加可以避免边遍历边删除导致漏项。

</div>

:::

::::

:::: question variants-2425-2 | 奇数平方根求和（回忆改编）

<div class="exam-source"><span>据回帖补定首项、项数和输入范围。</span><a href="https://www.cc98.org/topic/6052399/1#3" target="_blank" rel="noopener noreferrer">CC98 原帖 · 3 楼 ↗</a></div>

从 1 开始依次取前 n 个正奇数，分别开平方后相加。请计算 S = √1 + √3 + √5 + … + √(2n−1)。这里 n 表示项数，最后一项的被开方数为 2n−1。

#### 输入格式

一行给出一个正整数 n（1 ≤ n ≤ 100000）。

#### 输出格式

输出一行，给出 S 的值，四舍五入保留两位小数。中间各项不单独舍入，末尾的 0 也要输出。

#### 输入样例 1

```text
3
```

#### 输出样例 1

```text
4.97
```

#### 输入样例 2

```text
1
```

#### 输出样例 2

```text
1.00
```

#### 输入样例 3

```text
4
```

#### 输出样例 3

```text
7.61
```

**样例 3 说明**　四项相加约为 7.61387。若先把每一项保留两位小数，再求和，会误得 7.62。

<div class="question-tags"><span class="question-tag">数列</span><span class="question-tag">累加</span><span class="question-tag">格式化输出</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
from math import sqrt

n = int(input())
total = 0
for k in range(1, 2 * n, 2):
    total += sqrt(k)
print(f'{total:.2f}')
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

步长为 2，从 1 走到 2n−1，恰好 n 项。n 为 3 时，三项约为 1、1.73205、2.23607。先分别开平方，再相加，最后统一保留两位小数。

</div>

:::

::::

<h2 id="stairs-2425" class="quiz-group">2024-25 秋冬 同类练习<span>1 QUESTION</span></h2>

:::: question stairs-2425-1 | 爬楼梯（同类练习）

<div class="exam-source"><span>发帖人把力扣「爬楼梯」称为当次实验考的母题，但没有给出考场题面。这里沿用力扣第 70 题的规则，改用标准输入输出。</span><a href="https://www.cc98.org/topic/6088800" target="_blank" rel="noopener noreferrer">CC98 原帖 ↗</a></div>

从楼梯底部的第 0 级出发，每一步只能向上走 1 级或 2 级。要恰好到达第 n 级，有多少种不同的走法？只要步长序列不同，就算作不同走法。例如先走 1 级再走 2 级，与先走 2 级再走 1 级分别计数。

[查看力扣第 70 题](https://leetcode.cn/problems/climbing-stairs/)

#### 输入格式

一行给出一个正整数 n（1 ≤ n ≤ 45），表示楼梯总级数。

#### 输出格式

输出一个整数，表示恰好到达第 n 级的走法总数，无需列出每种走法。

#### 输入样例 1

```text
2
```

#### 输出样例 1

```text
2
```

#### 输入样例 2

```text
3
```

#### 输出样例 2

```text
3
```

#### 输入样例 3

```text
4
```

#### 输出样例 3

```text
5
```

**样例 3 说明**　五种走法分别为 `1+1+1+1`、`1+1+2`、`1+2+1`、`2+1+1` 和 `2+2`。

<div class="question-tags"><span class="question-tag">递推</span><span class="question-tag">分类讨论</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
a, b = 1, 1
for i in range(2, n + 1):
    a, b = b, a + b
print(b)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

把走法按最后一步分成两类。走 1 级的来自第 n−1 级，走 2 级的来自第 n−2 级，两类没有重叠。到第 0 级只有一种做法（原地不动），到第 1 级也只有一种。每轮同时更新这两个计数。

走 3 级时可以走 1+1+1、1+2、2+1，共 3 种。若把后两种合并，就漏掉了步长顺序的区别。

</div>

:::

::::

<h2 id="autumn-24-3" class="quiz-group">2024 秋冬 第三场<span>2 QUESTIONS</span></h2>

:::: question autumn-24-3-1 | 2024 秋冬第三场 第1题 统计字符（回忆版）

输入一个字符串，统计其中小写字母、大写字母、数字和其他字符的个数。

#### 输入样例（类似）:

```text
abCD& 123
```

#### 输出样例（类似）:

```text
小写 2
大写 2
数字 3
其他 2
```

<div class="question-tags"><span class="question-tag">字符分类</span><span class="question-tag">计数</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
s = input()
lower = upper = digit = other = 0
for ch in s:
    if 'a' <= ch <= 'z':
        lower += 1
    elif 'A' <= ch <= 'Z':
        upper += 1
    elif '0' <= ch <= '9':
        digit += 1
    else:
        other += 1
print('小写', lower)
print('大写', upper)
print('数字', digit)
print('其他', other)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 遍历每个字符，用 `if / elif / else` 分成四类，各自计数。`'a' <= ch <= 'z'` 是链式比较，判断字符是否落在 a 到 z 之间。

**用样例走一遍（`abCD& 123`）：** a、b 是小写（2）；C、D 是大写（2）；1、2、3 是数字（3）；`&` 和空格是其他（2）。

**易错点：** 空格也算“其他”，不要漏数。

</div>

:::

::::

:::: question autumn-24-3-2 | 2024 秋冬第三场 第2题 矩阵中的素数（回忆版）

输入一个 n，再输入一个 n×n 的矩阵。矩阵中恰有一个素数（所有数都大于 2），并且它不在边界上。输出这个素数的行号、列号（从 0 开始）和它本身，再输出它周围八个数的和。

#### 输入样例:

```text
4
4 4 4 4
4 4 4 4
4 4 37 4
4 4 4 4
```

#### 输出样例:

```text
(2,2):37
32
```

<div class="question-tags"><span class="question-tag">素数</span><span class="question-tag">二维列表</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
matrix = []
for _ in range(n):
    matrix.append(list(map(int, input().split())))

def is_prime(x):
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True

for i in range(1, n - 1):
    for j in range(1, n - 1):
        if is_prime(matrix[i][j]):
            around = 0
            for di in (-1, 0, 1):
                for dj in (-1, 0, 1):
                    if di != 0 or dj != 0:
                        around += matrix[i + di][j + dj]
            print(f'({i},{j}):{matrix[i][j]}')
            print(around)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 遍历非边界位置，找到素数后，把它周围 3×3 范围内除自己以外的 8 个数加起来。

**周围八个数：** 行偏移 `di` 和列偏移 `dj` 各取 −1、0、1，共 9 种组合，去掉 `(0, 0)`（自己）剩 8 个。因为素数不在边界，这 8 个位置一定不越界。

**判断素数：** 自定义函数 `is_prime`，试除到平方根（见作业 7-2）。

**用样例走一遍：** 4 阶矩阵的非边界位置是 (1,1)、(1,2)、(2,1)、(2,2)。只有 (2,2) 的 37 是素数（4 不是素数）。它周围 8 个数都是 4，和为 32，输出 `(2,2):37` 和 `32`。

**易错点：** 行号列号从 0 开始，直接输出下标即可；循环范围 `range(1, n - 1)` 排除了边界。

</div>

:::

::::

<h2 id="fourth-24" class="quiz-group">2024 年 6 月 第四场<span>2 QUESTIONS</span></h2>

:::: question fourth-24-1 | 矩阵中的凹点（回忆改编）

<div class="exam-source"><span>据回帖补定矩阵尺寸、相等时的处理和输出方式。</span><a href="https://www.cc98.org/topic/5904068/1#2" target="_blank" rel="noopener noreferrer">CC98 原帖 · 2 楼 ↗</a></div>

在一个 n 行 n 列的整数方阵中，若一个元素比它上、下、左、右和四个对角方向的八个相邻元素都小，就称它为一个凹点。请统计矩阵中凹点的总数。

只考虑有完整八个邻居的位置。边界元素不能成为凹点，但要参与比较。只要有一个邻居与中心相等，该中心就不算凹点。

#### 输入格式

第一行给出正整数 n（1 ≤ n ≤ 500）。接下来 n 行，每行给出 n 个以空格分隔的整数，每个整数的绝对值不超过 10⁹。

#### 输出格式

输出一个整数，表示所有凹点的个数。没有凹点时输出 `0`。

#### 输入样例 1

```text
5
9 9 9 9 9
9 1 8 2 9
9 9 9 9 9
9 9 9 9 9
9 9 9 9 9
```

#### 输出样例 1

```text
2
```

#### 输入样例 2

```text
3
1 2 3
4 1 6
7 8 9
```

#### 输出样例 2

```text
0
```

#### 输入样例 3

```text
2
-9 4
1 3
```

#### 输出样例 3

```text
0
```

**样例 3 说明**　左上角的 −9 虽然是最小值，但它没有完整的八个邻居。这个矩阵没有可选的中心。

<div class="question-tags"><span class="question-tag">二维列表</span><span class="question-tag">邻域比较</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
a = [list(map(int, input().split())) for _ in range(n)]
count = 0
for i in range(1, n - 1):
    for j in range(1, n - 1):
        if all(a[i][j] < a[r][c]
               for r in range(i - 1, i + 2)
               for c in range(j - 1, j + 2)
               if (r, c) != (i, j)):
            count += 1
print(count)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

中心只能落在内圈，行列下标均从 1 到 n−2。遍历周围的 3×3 方块时要跳过中心，否则会拿它和自己比较。第二组左上角也是 1，中心与它相等，因此不计入。n 小于 3 时没有合法中心。

</div>

:::

::::

:::: question fourth-24-2 | 按性别统计平均身高（回忆改编）

<div class="exam-source"><span>据回帖补定记录格式、舍入方式和无人时的输出。</span><a href="https://www.cc98.org/topic/5904068/1#2" target="_blank" rel="noopener noreferrer">CC98 原帖 · 2 楼 ↗</a></div>

体测系统将全班学生的身高记录保存在一行字符串中。每条记录由性别标记、英文冒号和身高组成，例如 `M:175` 表示男生身高 175 厘米，`F:162.5` 表示女生身高 162.5 厘米。请分别计算两组学生的平均身高。每条记录代表一名学生，相同记录也分别计入。

#### 输入格式

一行给出 1 至 10000 条记录，记录之间以空格分隔。标记只能是大写 `M` 或 `F`，身高在 1 至 250 厘米之间，最多有一位小数。记录内部没有空格，可能只出现一个组。

#### 输出格式

一行输出两个结果，先男生、后女生，以一个空格分隔。平均值按十进制四舍五入保留一位小数，不输出单位。某组无人时，该组输出 `NONE`。

#### 输入样例 1

```text
M:175 F:162.5 M:180 F:165.5
```

#### 输出样例 1

```text
177.5 164.0
```

#### 输入样例 2

```text
F:160
```

#### 输出样例 2

```text
NONE 160.0
```

#### 输入样例 3

```text
F:161 M:170 M:170.1 F:160
```

#### 输出样例 3

```text
170.1 160.5
```

**样例 3 说明**　男生平均身高 170.05 厘米，四舍五入为 170.1。虽然第一条是女生记录，输出仍先写男生结果。

<div class="question-tags"><span class="question-tag">字符串拆分</span><span class="question-tag">字典</span><span class="question-tag">分组统计</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
from decimal import Decimal, ROUND_HALF_UP

groups = {'M': [], 'F': []}
for item in input().split():
    sex, height = item.split(':')
    groups[sex].append(Decimal(height))

result = []
for sex in ('M', 'F'):
    heights = groups[sex]
    if heights:
        mean = sum(heights) / len(heights)
        result.append(str(mean.quantize(Decimal('0.1'), rounding=ROUND_HALF_UP)))
    else:
        result.append('NONE')
print(*result)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

先按空白拆出记录，再按冒号拆出组别和数值。每组的总身高除以本组人数。显式指定 M、F 的输出顺序，即使第一条记录来自女生也不会颠倒。空列表单独处理，避免除以零。直接从字符串构造 `Decimal`，再用 `ROUND_HALF_UP` 舍入，可以让 170.05 按题意得到 170.1。

</div>

:::

::::

<h2 id="spring-22" class="quiz-group">2022 春夏<span>1 QUESTIONS</span></h2>

:::: question spring-22-1 | 2022 春夏 沙漏图形（回忆版）

输入一个 n（1≤n≤30），打印沙漏形状的图形。每个数字前后都要有空格，每一行末尾也有一个空格。

#### 输入样例1:

```text
5
```

#### 输出样例1（`□` 表示空格）:

```text
□3□4□5□4□3□
□□3□4□4□3□
□□□3□4□3□
□□□□3□3□
□□□□□3□
□□□□3□3□
□□□3□4□3□
□□3□4□4□3□
□3□4□5□4□3□
```

#### 输入样例2:

```text
6
```

#### 输出样例2（`□` 表示空格）:

```text
□3□4□5□5□4□3□
□□3□4□5□4□3□
□□□3□4□4□3□
□□□□3□4□3□
□□□□□3□3□
□□□□□□3□
□□□□□3□3□
□□□□3□4□3□
□□□3□4□4□3□
□□3□4□5□4□3□
□3□4□5□5□4□3□
```

**说明：** 样例 2 共 11 行，下半部分是按图形的上下对称性整理的，原回忆卷里只给出了完整的 n=7 输出。

<div class="question-tags"><span class="question-tag">图形输出</span><span class="question-tag">对称</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())

def line(k):
    nums = [str(3 + min(j, k - 1 - j)) for j in range(k)]
    return ' ' * (n - k + 1) + ' '.join(nums) + ' '

rows = [line(k) for k in range(n, 0, -1)] + [line(k) for k in range(2, n + 1)]
print('\n'.join(rows))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**观察图形：** 上半部分从第 n 行的 n 个数逐行减少到 1 个数，下半部分再逐行增加回 n 个数，中间那一行（1 个数）只出现一次。所以行的“长度”依次是 n、n−1、……、2、1、2、……、n。

**每一行的数字：** 一行有 k 个数，从两端往中间依次是 3、4、5……，到中间不再增大，左右对称。第 j 个位置（j 从 0 开始）的值是 `3 + min(j, k-1-j)`：`j` 是到左端的距离，`k-1-j` 是到右端的距离，取较小的就是“离最近一端有多远”。

**每一行前面的空格：** 每缩短一个数，前面多一个空格，所以第 k 个数的行前面有 `n - k + 1` 个空格。

**拼接一行：** `' '.join(nums)` 在数字之间放一个空格，最后加上末尾的一个空格。

**上下两半：** 上半是 `range(n, 0, -1)`（n 到 1），下半是 `range(2, n + 1)`（2 到 n），中间的 1 个数那一行不重复。

**用 n = 5 走一遍（部分）：**

| k | 数字 | 前导空格数 |
| --- | --- | --- |
| 5 | 3 4 5 4 3 | 1 |
| 4 | 3 4 4 3 | 2 |
| 1 | 3 | 5 |
| 2 | 3 3 | 4 |

**易错点：** 最宽一行前面也有 1 个空格；中间一行不能打印两次。

</div>

:::

::::

<h2 id="july-21" class="quiz-group">2021 年 7 月 8 日下午<span>1 QUESTION</span></h2>

:::: question july-21-1 | 顺时针螺旋矩阵（回忆版）

<div class="exam-source"><span>方向和第 1 组数值来自主楼截图，补定范围与分隔格式。</span><a href="https://www.cc98.org/topic/5117823" target="_blank" rel="noopener noreferrer">CC98 原帖 ↗</a></div>

将 1 到 n² 的整数依次填入一个 n 阶方阵，每个数使用一次。先把 1 放在左上角，初始方向向右。每次沿当前方向前进一格；如果下一格越界或已经填过，就顺时针转 90° 后再前进。按右、下、左、上的顺序循环，直到方阵填满。

#### 输入格式

一行给出一个正整数 n（1 ≤ n ≤ 100），表示方阵的阶数。

#### 输出格式

从上到下输出 n 行，每行从左到右输出 n 个整数，相邻整数之间恰好一个空格。行首、行末不留空格，无需对齐列宽。

#### 输入样例 1

```text
4
```

#### 输出样例 1

```text
1 2 3 4
12 13 14 5
11 16 15 6
10 9 8 7
```

#### 输入样例 2

```text
3
```

#### 输出样例 2

```text
1 2 3
8 9 4
7 6 5
```

#### 输入样例 3

```text
1
```

#### 输出样例 3

```text
1
```

**样例 3 说明**　只有一个位置，填入 1 后立即结束。

<div class="question-tags"><span class="question-tag">二维列表</span><span class="question-tag">方向模拟</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
a = [[0] * n for _ in range(n)]
i = j = 0
di, dj = 0, 1
for value in range(1, n * n + 1):
    a[i][j] = value
    if value == n * n:
        break
    r, c = i + di, j + dj
    if not (0 <= r < n and 0 <= c < n) or a[r][c] != 0:
        di, dj = dj, -di
    i, j = i + di, j + dj
for row in a:
    print(*row)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

方向用行列增量表示。向右是 `(0, 1)`，按 `(dj, -di)` 更新后依次变成下、左、上、右。前方越界或已有数字时转一次弯。

**易错点**　用列表推导式给每行单独分配列表。写成 `[[0] * n] * n` 会让所有行指向同一个列表，改一个格子就会改动整列。与本页的逆时针样题对照时，先看数字 2 在 1 的右边还是下边。

</div>

:::

::::

<h2 id="related-1920" class="quiz-group">2019-20 同类练习<span>1 QUESTION</span></h2>

:::: question related-1920-1 | 整数的分类处理（同类练习）

<div class="exam-source"><span>发帖人只记得第三题是整数分类，附图展示的是一道相似练习。这里按图中规则出题并补写样例，无法确认原卷也按除以 3 的余数分组。</span><a href="https://www.cc98.org/topic/5023523" target="_blank" rel="noopener noreferrer">CC98 原帖 ↗</a></div>

给定 N 个正整数，按除以 3 的余数将它们分为三组。请依次求出以下三个结果，重复元素分别计入。

- 余数为 0 的一组，求最大值。
- 余数为 1 的一组，统计元素个数。
- 余数为 2 的一组，求算术平均值。

同帖另一道练习见[求矩阵鞍点的个数](/assignments/homework-05.html#programming-9)。

#### 输入格式

第一行给出整数 N（1 ≤ N ≤ 100000）。第二行给出 N 个以空格分隔的正整数，每个数均不超过 100。

#### 输出格式

一行按上述顺序输出三个结果，之间用一个空格分隔。前两项为整数，第三项四舍五入保留一位小数。任何一组为空都在对应位置输出 `NONE`，包括统计个数的组。

#### 输入样例 1

```text
7
3 4 5 8 9 10 11
```

#### 输出样例 1

```text
9 2 8.0
```

#### 输入样例 2

```text
2
3 6
```

#### 输出样例 2

```text
6 NONE NONE
```

#### 输入样例 3

```text
5
1 1 4 5 8
```

#### 输出样例 3

```text
NONE 3 6.5
```

**样例 3 说明**　没有 3 的倍数，第一项输出 NONE。余数为 1 的两个 1 和一个 4 共计三个，余数为 2 的两个数的平均值为 (5 + 8) ÷ 2 = 6.5。

<div class="question-tags"><span class="question-tag">取余</span><span class="question-tag">分类统计</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
from decimal import Decimal, ROUND_HALF_UP

n = int(input())
groups = [[], [], []]
for x in map(int, input().split()):
    groups[x % 3].append(x)
a, b, c = groups
average = 'NONE'
if c:
    mean = Decimal(sum(c)) / len(c)
    average = mean.quantize(Decimal('0.1'), rounding=ROUND_HALF_UP)
print(max(a) if a else 'NONE', len(b) if b else 'NONE', average)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

第一组中，3 和 9 取最大值得 9，4 和 10 共两个数，5、8、11 的平均值为 8.0。三类分别检查是否为空，避免对空列表取最大值或求平均。这里按题图的缺项规则，第二组没有余数为 1 的数时也输出 `NONE`。

</div>

:::

::::

<h2 id="june-17" class="quiz-group">2017 年 6 月 机考回忆<span>6 QUESTIONS</span></h2>

[2017 年 6 月的机考汇总帖](https://www.cc98.org/topic/4708789) 列出四个题位的九种题型，未注明是否为期末考。以下六题据题意改编，输入输出格式和部分样例自拟。同一题号下的不同版本来自不同考生。

另三种题型可直接练习已有作业：

- 第 2 题另一版 · [最大公约数和最小公倍数](/assignments/homework-04.html#programming-6)
- 第 4 题另一版 · 列表或元组的数字元素求和（第 6 章 7-4）
- 第 4 题另一版 · 按层数加权求和（第 6 章 7-5）

:::: question june-17-1 | 2017 机考 第1题 区间整数求和（回忆改编）

<div class="exam-source"><span>据机考汇总帖补定闭区间和取值范围。</span><a href="https://www.cc98.org/topic/4708789" target="_blank" rel="noopener noreferrer">CC98 原帖 ↗</a></div>

给定整数 m 和 n，求从 m 到 n 的所有整数的和。两个端点都计入。若 m 与 n 相等，区间内只有这一个整数。

#### 输入格式

一行输入两个用空格分隔的整数 m 和 n，满足 −100000 ≤ m ≤ n ≤ 100000。

#### 输出格式

一行输出一个整数，表示 m + (m + 1) + … + n 的值。

#### 输入样例 1

```text
3 7
```

#### 输出样例 1

```text
25
```

#### 输入样例 2

```text
-3 1
```

#### 输出样例 2

```text
-5
```

#### 输入样例 3

```text
-4 -4
```

#### 输出样例 3

```text
-4
```

**样例 3 说明**　左右端点相同，−4 只计入一次。

<div class="question-tags"><span class="question-tag">区间</span><span class="question-tag">累加</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
m, n = map(int, input().split())
total = 0
for x in range(m, n + 1):
    total += x
print(total)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`range` 的右端不包含在内，因此上界写成 `n + 1`。第二组从 −3 加到 1，依次得到 −3、−5、−6、−6、−5。两端相等时只加一次。

</div>

:::

::::

:::: question june-17-2 | 2017 机考 第2题 统计元音字母（回忆改编）

<div class="exam-source"><span>据机考汇总帖补定字符范围与大小写规则。</span><a href="https://www.cc98.org/topic/4708789" target="_blank" rel="noopener noreferrer">CC98 原帖 ↗</a></div>

统计一行文本中英文元音字母出现的总次数。元音包括 `a`、`e`、`i`、`o`、`u` 及其大写形式。相同字母出现多次就计数多次。字母 y、空格、数字和标点都不计入。

#### 输入格式

输入一行长度为 0 至 100000 的文本，由可打印的 ASCII 字符组成。行内可能有空格，空行也是合法输入。

#### 输出格式

一行输出元音字母的总个数。没有元音时输出 `0`。

#### 输入样例 1

```text
Hello, CC98!
```

#### 输出样例 1

```text
2
```

#### 输入样例 2

```text
Aa ee I!
```

#### 输出样例 2

```text
5
```

#### 输入样例 3

```text
Rhythm 123!
```

#### 输出样例 3

```text
0
```

**样例 3 说明**　y 不属于这道题规定的五个元音。

<div class="question-tags"><span class="question-tag">字符串</span><span class="question-tag">成员判断</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
s = input()
count = 0
for ch in s:
    if ch in 'aeiouAEIOU':
        count += 1
print(count)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

每次读取一个字符，只有该字符出现在元音表中才计数。第二组的 A、a、e、e、I 各贡献一次。先把输入转成集合会丢掉重复字符。

</div>

:::

::::

:::: question june-17-3 | 2017 机考 第3题 A 对应数位乘积之和（回忆改编）

<div class="exam-source"><span>据机考汇总帖的算例补定输入范围和对齐规则。</span><a href="https://www.cc98.org/topic/4708789" target="_blank" rel="noopener noreferrer">CC98 原帖 ↗</a></div>

给定两个非负十进制整数，把它们的个位对齐，个位与个位相乘，十位与十位相乘，依此类推。较短的数在左边补零，直到位数相同。求所有对应位乘积的总和。

#### 输入格式

一行给出两个用空格分隔的非负整数，每个数有 1 至 10000 位。除数字 0 本身外，没有前导零。数字前没有正负号。

#### 输出格式

输出一个十进制整数，表示对应位乘积之和。

#### 输入样例 1

```text
12 345
```

#### 输出样例 1

```text
14
```

#### 输入样例 2

```text
105 21
```

#### 输出样例 2

```text
5
```

#### 输入样例 3

```text
9876 34
```

#### 输出样例 3

```text
45
```

**样例 3 说明**　把第二个数补成 0034，个位乘积为 24，十位乘积为 21，其余两项都是 0。

<div class="question-tags"><span class="question-tag">字符串</span><span class="question-tag">数位</span><span class="question-tag">逆序</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
a, b = input().split()
total = 0
for x, y in zip(a[::-1], b[::-1]):
    total += int(x) * int(y)
print(total)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

先逆序，再用 `zip` 从个位开始配对。较长一侧余下的高位都与 0 相乘，因此可以直接略过。第一组是 2×5 + 1×4 = 14。第二组的十位是 0，仍要占一个位置。

</div>

:::

::::

:::: question june-17-4 | 2017 机考 第3题 B 去掉两端极值后求和（回忆改编）

<div class="exam-source"><span>据机考汇总帖补定重复极值的删除规则。</span><a href="https://www.cc98.org/topic/4708789" target="_blank" rel="noopener noreferrer">CC98 原帖 ↗</a></div>

从一组整数中去掉最小的两个元素和最大的两个元素，求剩余元素之和。删除时按元素个数计算，即先从小到大排序，再删去开头两个和末尾两个元素。相同数值占据不同位置，共删除四个元素。

#### 输入格式

一行输入 5 至 100000 个用空格分隔的整数，每个整数的绝对值不超过 10⁹。输入不含表示元素个数的前缀。

#### 输出格式

输出一个整数，表示删除四个元素后的总和。

#### 输入样例 1

```text
8 1 2 9 4 7 3
```

#### 输出样例 1

```text
14
```

#### 输入样例 2

```text
5 5 5 5 5
```

#### 输出样例 2

```text
5
```

#### 输入样例 3

```text
-2 9 -2 9 4 -2 9
```

#### 输出样例 3

```text
11
```

**样例 3 说明**　去掉两个 −2 和两个 9 后，还剩 −2、4、9。重复的极值不会被全部删掉。

<div class="question-tags"><span class="question-tag">排序</span><span class="question-tag">切片</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
a = sorted(map(int, input().split()))
print(sum(a[2:-2]))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

第一组排序后是 1、2、3、4、7、8、9，去掉前两个和后两个，剩下 3、4、7。切片的右端不取，所以 `-2` 所在的倒数第二项恰好被排除。即使所有数相等也只删四个元素。

</div>

:::

::::

:::: question june-17-5 | 2017 机考 第4题 A 按层递减计分（回忆改编）

<div class="exam-source"><span>据机考汇总帖补定嵌套深度和空列表规则。</span><a href="https://www.cc98.org/topic/4708789" target="_blank" rel="noopener noreferrer">CC98 原帖 ↗</a></div>

给定一个由整数和子列表组成的列表。最外层直接包含的整数每个记 10 分；每进入一层子列表，整数的分值就减少 1 分。也就是说，第 d 层每个整数记 11−d 分。整数本身的大小和正负不影响得分。子列表本身不计分，空列表贡献 0 分。请计算所有整数的总分。

#### 输入格式

输入一行合法的 Python 列表字面量，长度不超过 10000 个字符。只含列表和绝对值不超过 10⁹ 的十进制整数，元素间用逗号分隔，可有空格。最外层为第 1 层，嵌套深度不超过 20 层。

#### 输出格式

输出一个整数，表示总分。第 11 层整数得 0 分，更深层的分值继续递减，可以为负。

#### 输入样例 1

```text
[1,[2,[3]],4]
```

#### 输出样例 1

```text
37
```

#### 输入样例 2

```text
[0,[],[-8,99]]
```

#### 输出样例 2

```text
28
```

#### 输入样例 3

```text
[[1,2],[],3,[4,[5]]]
```

#### 输出样例 3

```text
45
```

**样例 3 说明**　最外层的 3 得 10 分，第二层的 1、2、4 共得 27 分，第三层的 5 得 8 分。

<div class="question-tags"><span class="question-tag">递归</span><span class="question-tag">嵌套列表</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
from ast import literal_eval

def score(items, points):
    total = 0
    for x in items:
        if isinstance(x, list):
            total += score(x, points - 1)
        else:
            total += points
    return total

print(score(literal_eval(input()), 10))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

第一组最外层有 1 和 4，贡献 20 分。第二层的 2 得 9 分，第三层的 3 得 8 分，共 37 分。用函数参数传递分值，返回上一层后原分值自然保留。第二组中的 0 也算一个整数。

</div>

:::

::::

:::: question june-17-6 | 2017 机考 第4题 B 最长严格上升子序列（回忆改编）

<div class="exam-source"><span>据机考汇总帖补定严格递增规则和数据规模。</span><a href="https://www.cc98.org/topic/4708789" target="_blank" rel="noopener noreferrer">CC98 原帖 ↗</a></div>

给定一个整数序列，允许删除零个或多个元素，但保留的元素必须维持原有的先后顺序。若保留下来的每个元素都严格大于它的前一个元素，就得到一个严格上升子序列。求这样的子序列最多能包含多少个元素。

选中的元素无需在原序列里相邻。相同数值不能同时出现在严格上升子序列中，且不能先对原序列排序。

#### 输入格式

一行输入 1 至 2000 个整数，以空格分隔。每个整数的绝对值不超过 10⁹。第一个数也是序列元素。

#### 输出格式

输出一个正整数，表示最长严格上升子序列的长度，不需要输出子序列本身。

#### 输入样例 1

```text
6 5 7 2 8 1 9
```

#### 输出样例 1

```text
4
```

#### 输入样例 2

```text
3 3 2 2
```

#### 输出样例 2

```text
1
```

#### 输入样例 3

```text
1 4 2 3 0
```

#### 输出样例 3

```text
3
```

**样例 3 说明**　选取 1、2、3 可以得到长度为 3 的序列。最后一个数 0 无法接在它们后面，最优子序列可以提前结束。

<div class="question-tags"><span class="question-tag">动态规划</span><span class="question-tag">列表</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
a = list(map(int, input().split()))
dp = [1] * len(a)
for i in range(len(a)):
    for j in range(i):
        if a[j] < a[i]:
            dp[i] = max(dp[i], dp[j] + 1)
print(max(dp))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`dp[i]` 表示必须以第 i 个元素结尾的最长长度。每个数单独都能组成长度为 1 的序列。考察它左侧所有更小的数，尝试接在它们后面。

第一组的长度依次为 1、1、2、1、3、1、4，可以选 5、7、8、9。相等的数不能相接，所以第二组答案为 1。最终取整个列表的最大值，因为最优序列未必以最后一个数结尾。

</div>

:::

::::

<h2 id="sample" class="quiz-group">样题 <small class="exam-priority">往年真题 · 重点练习</small><span>2 QUESTIONS</span></h2>

据 [CC98 原帖第 4 楼](https://www.cc98.org/topic/5614264/1#4)，这两道样题来自往年考试，具体年份未注明。

:::: question sample-1 | 样题 7-1 求平方与倒数序列的近似和

对 m ≤ n，计算 m² + 1/m + (m+1)² + 1/(m+1) + …… + n² + 1/n，近似和取“小于序列和的最大整数”（向下取整）。

#### 输入格式:

一行输入两个正整数 m 和 n（m ≤ n）。

#### 输出格式:

按 `sum = S` 的格式输出，等号两侧各有一个空格。

#### 输入样例:

```text
5 10
```

#### 输出样例:

```text
sum = 355
```

<div class="question-tags"><span class="question-tag">累加</span><span class="question-tag">取整</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
m, n = map(int, input().split())
total = 0
for i in range(m, n + 1):
    total += i * i + 1 / i
print(f'sum = {int(total)}')
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 通项是 `i*i + 1/i`，i 从 m 取到 n，全部加起来再取整。

**取整：** `int()` 对正数是直接舍去小数部分，等于向下取整。

**用样例走一遍（5 到 10）：** 平方和 25+36+49+64+81+100 = 355；倒数和 1/5+1/6+…+1/10 约 0.846；总和约 355.846，取整得 355，输出 `sum = 355`。

**易错点：** 输出格式里 `sum = ` 等号两侧都有空格。

</div>

:::

::::

:::: question sample-2 | 样题 7-2 逆时针蛇形矩阵

输入一个正整数 N（1≤N≤20），输出 N×N 的逆时针蛇形矩阵：数字 1 到 N×N 从左上角出发，先向下，再向右，再向上，再向左，一圈圈往里收。每个数占 4 位。

#### 输入样例:

```text
5
```

#### 输出样例:

```text
   1  16  15  14  13
   2  17  24  23  12
   3  18  25  22  11
   4  19  20  21  10
   5   6   7   8   9
```

<div class="question-tags"><span class="question-tag">螺旋填数</span><span class="question-tag">二维列表</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
grid = [[0] * n for _ in range(n)]
num = 1
top, bottom, left, right = 0, n - 1, 0, n - 1
while top <= bottom and left <= right:
    for i in range(top, bottom + 1):
        grid[i][left] = num
        num += 1
    left += 1
    for j in range(left, right + 1):
        grid[bottom][j] = num
        num += 1
    bottom -= 1
    if left <= right:
        for i in range(bottom, top - 1, -1):
            grid[i][right] = num
            num += 1
        right -= 1
    if top <= bottom:
        for j in range(right, left - 1, -1):
            grid[top][j] = num
            num += 1
        top += 1
for row in grid:
    print(''.join(f'{x:4d}' for x in row))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 一圈一圈填。用 `top`、`bottom`、`left`、`right` 表示还没填的矩形范围，每圈按“下、右、上、左”四段填，填完一段就把对应的边界往里收一格。

**四段：**

1. 沿左边一列向下填（行 `top` 到 `bottom`），然后 `left += 1`。
2. 沿底边一行向右填（列 `left` 到 `right`），然后 `bottom -= 1`。
3. 沿右边一列向上填（行 `bottom` 到 `top`），然后 `right -= 1`。
4. 沿顶边一行向左填（列 `right` 到 `left`），然后 `top += 1`。

**为什么第 3、4 段要先判断：** 范围收到只剩一行或一列时，前面的段已经把数填完了，再填会重复覆盖，所以先用 `if` 检查范围是否还有效。

**用 N = 5 走一遍：**

| 圈 | 填的数字 |
| --- | --- |
| 最外圈 | 1 到 5 向下，6 到 9 向右，10 到 13 向上，14 到 16 向左 |
| 中间圈 | 17 到 19 向下，20 到 21 向右，22 到 23 向上，24 向左 |
| 中心 | 25 |

**输出格式：** `f'{x:4d}'` 让每个数占 4 位右对齐，`''.join(...)` 把一行拼起来。

</div>

:::

::::
