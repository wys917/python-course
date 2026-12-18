---
title: 期末理论卷 · 2023–24 春夏
eyebrow: THEORY EXAM
code: 2023–24
description: Python 程序设计理论考试练习版，含五类题目、参考答案与解析。
questionGroups:
  - [判断题, judgment, 10]
  - [单选题, choice, 10]
  - [填空题, blank, 10]
  - [程序阅读, reading, 6]
  - [完善程序, complete, 4]
---

[CC98 原帖](https://www.cc98.org/topic/6221276)

<h2 id="judgment" class="quiz-group">一、判断题 · 10 × 1 分</h2>

:::: question judgment-1 | 1. 加号的用途

数值、字符串、列表、元组、集合、字典都可以用 `+` 合并两个同类型的对象。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

数字支持加法，字符串、列表和元组支持拼接。内置集合和字典都不支持 `+`。集合求并可用 `|`，Python 3.9 起字典也支持 `|` 合并。

</div>

:::

::::

:::: question judgment-2 | 2. 八进制表示

`oct(15)` 返回 `'0xf'`。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`oct(15)` 返回 `'0o17'`。`0x` 是十六进制前缀。

</div>

:::

::::

:::: question judgment-3 | 3. 负数下标

设 `prompt = 'Hello Python'`，则 `prompt[-7]` 的值为 `'o'`。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

末尾的 Python 占六个字符，向前再数一个是空格 `' '`。

</div>

:::

::::

:::: question judgment-4 | 4. 空容器

执行 `a = {}` 后，`type(a)` 是 `dict`。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

T（正确）

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

空花括号创建字典。创建空集合要用 `set()`。

</div>

:::

::::

:::: question judgment-5 | 5. 幂运算

`2 ** 3 ** 2` 的值是 64。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

幂运算从右结合，先算 3²，再算 2⁹，结果为 512。

</div>

:::

::::

:::: question judgment-6 | 6. 键和值

字典中的键和值分别都不能重复。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

键必须唯一，值可以重复。例如 `{'a': 1, 'b': 1}` 有两个键。

</div>

:::

::::

:::: question judgment-7 | 7. 创建字典

`dict(math="0001", python="0002", c="0003")` 可以创建字典。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

T（正确）

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

关键字参数名成为字符串键，对应的字符串值保留前导零。

</div>

:::

::::

:::: question judgment-8 | 8. 语法错误

编写 Python 程序时，如果存在语法错误就会引起异常。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

扫描件手写答卷选 **F**，另一份手写解析选 **T**。未找到官方评分标准。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

教材若按发生阶段区分语法错误和运行时异常，语法错误会使程序无法进入正常执行阶段，这是选 F 的一种理解。按 Python 的异常类型看，`SyntaxError` 确实继承自 `Exception`。例如在合法程序里调用 `compile("if True", "<test>", "exec")`，就能捕获它抛出的 `SyntaxError`。这两种说法区分了发生阶段与类型归属。

</div>

:::

::::

:::: question judgment-9 | 9. 全局变量

可以在函数内先声明 `global x`，再通过赋值修改全局变量 x。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

T（正确）

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

声明后该名字指向模块级作用域。若没有声明，函数内对名字直接赋值通常会创建局部变量。

</div>

:::

::::

:::: question judgment-10 | 10. 文件存储

磁盘上的文件必须先完整载入内存，Python 才能读取第一行。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

可以调用 `readline()` 或逐行迭代。文件在外存上持久保存，读取时可分批缓冲。

</div>

:::

::::

<h2 id="choice" class="quiz-group">二、单选题 · 10 × 2 分</h2>

:::: question choice-1 | 1. 集合操作

关于内置集合 `set`，哪一项有误？

**A.** 集合是可变对象。

**B.** 集合不保留重复元素。

**C.** 调用 `append` 可以添加元素。

**D.** 可以用 `in` 判断成员关系。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

C

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

添加单个元素使用 `add`。`append` 是列表的方法。

</div>

:::

::::

:::: question choice-2 | 2. 标识符

下列哪个名字可以直接用作 Python 变量名？

**A.** `3x`

**B.** `finally`

**C.** `s[1]`

**D.** `_x3`

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

D

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

标识符不能以数字开头，不能是保留字。`s[1]` 是下标表达式。

</div>

:::

::::

:::: question choice-3 | 3. 对象标识

哪个内置函数返回对象在其生命周期内的唯一标识？

**A.** `max`

**B.** `sum`

**C.** `id`

**D.** `type`

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

C

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`id` 返回整数标识。Python 语言不保证这个值一定是内存地址。

</div>

:::

::::

:::: question choice-4 | 4. 居中输出

以下代码分别作为 `for i in range(5):` 的循环体，哪一项能打印下图？

```text
####*####
###***###
##*****##
#*******#
*********
```

**A.** `print(("*" * (2*i+1)).center(9, "#"))`

**B.** `print("#" * (4-i) + "*" * (2*i+1))`

**C.** `print("*" * (i+1))`

**D.** `print(("*" * (2*i+1)).rjust(9, "#"))`

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

A

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

星号数量从 1 递增到 9，两侧各补 4−i 个井号。`center` 同时填充两侧。

</div>

:::

::::

:::: question choice-5 | 5. 标准库

要生成伪随机数，应选哪个模块？

**A.** `math`

**B.** `sys`

**C.** `random`

**D.** `re`

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

C

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`random.randint(a, b)` 可以生成两端都包含的随机整数。

</div>

:::

::::

:::: question choice-6 | 6. 嵌套推导式

哪个表达式会生成 `[[1,2,3], [4,5,6], [7,8,9]]`？

**A.** `[i for i in range(1, 10)]`

**B.** `[[3*i+j+1 for i in range(3)] for j in range(3)]`

**C.** `[[3*i+j+1 for j in range(3)] for i in range(3)]`

**D.** `[[3*i+j+1 for j in range(3) for i in range(3)]]`

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

C

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

外层变量 i 控制行号，内层变量 j 控制列号。固定 i 为 1 时这一行是 4、5、6。

</div>

:::

::::

:::: question choice-7 | 7. 异常类型

计算 `5 / 0` 会抛出哪类异常？

**A.** `IndexError`

**B.** `ModuleNotFoundError`

**C.** `TypeError`

**D.** `ZeroDivisionError`

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

D

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

两个操作数都是整数，运算类型合法，但除数为零。

</div>

:::

::::

:::: question choice-8 | 8. 匿名函数

`type(lambda x: 2*x)` 的结果是什么？

**A.** `<class 'int'>`

**B.** `<class 'function'>`

**C.** `<class 'str'>`

**D.** `<class 'float'>`

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

B

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

这里只创建了函数对象，没有传入实参调用它。

</div>

:::

::::

:::: question choice-9 | 9. 条件表达式

已知 x、y 是整数，m 尚未赋值。哪条语句总能把较小值赋给 m？

**A.** `if x < y: m = x`

**B.** `m = x < y ? x : y`

**C.** `m = if x < y: x else: y`

**D.** `m = x if x < y else y`

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

D

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

先判断条件，真时取 x，否则取 y。A 在 x ≥ y 时不赋值。

</div>

:::

::::

:::: question choice-10 | 10. 循环求和

以下哪段代码无法正常结束并得到 1 到 100 的和？

**A.** ```python
total = 0
for i in range(1, 101):
    total += i
```

**B.** ```python
total = 0
for i in range(100, 0, -1):
    total += i
```

**C.** ```python
total = 0
i = 1
while i <= 100:
    total += i
```

**D.** ```python
total = sum(i for i in range(101))
```

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

C

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

C 没有更新 i，条件始终成立。D 多加了 0，不改变总和 5050。

</div>

:::

::::

<h2 id="blank" class="quiz-group">三、填空题 · 10 × 2 分</h2>

:::: question blank-1 | 1. 进制转换

`int('A1', 16)` 的值是多少？

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`161`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

A 表示 10，10×16 + 1 = 161。

</div>

:::

::::

:::: question blank-2 | 2. 弹出元素

设 `lst = [1,2,3,4,5,6]`，`lst.pop(3)` 返回什么？

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`4`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

下标从 0 开始。这个操作会移除并返回第四个元素。

</div>

:::

::::

:::: question blank-3 | 3. 生成器与 any

设 `lst = [i for i in range(1,10,3)]`，求 `any(num % 2 for num in lst)`。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`True`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

列表为 1、4、7。第一个余数为 1，已经可以判定为真。

</div>

:::

::::

:::: question blank-4 | 4. 查找子串

设 `s = 'This is a sample.'`，求 `s.find('is', 6)`。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`-1`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

两次出现的起始下标为 2 和 5。搜索从下标 6 开始，找不到完整的子串。

</div>

:::

::::

:::: question blank-5 | 5. 模块调用

只执行了 `import math`，如何求弧度 x 的正弦值？

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`math.sin(x)`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

导入的是模块，需要通过模块名访问函数。

</div>

:::

::::

:::: question blank-6 | 6. 集合交集

求 `len(set([1,2,'1',(4,5)]) & set(['1,2',4,5]))`。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`0`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

字符串与整数不同。元组 (4,5) 是一个整体，不等于单独的 4 或 5。

</div>

:::

::::

:::: question blank-7 | 7. 反向切片

`print('ZheJiangUniversity'[:-7:-2])` 输出什么？

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`yir`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

依次取下标 −1、−3、−5。切片不包含终点 −7。

</div>

:::

::::

:::: question blank-8 | 8. 分隔与计数

求 `sum([len(i) for i in '2004-06-02'.split('0')])`。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`6`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

原串长 10，去掉四个 0，余下六个字符，包括两个连字符。

</div>

:::

::::

:::: question blank-9 | 9. 数学表达式

用 Python 表达 a² − 2bc 的绝对值。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`abs(a**2 - 2*b*c)`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

用 `**` 表示乘方，乘号不可省略。`^` 表示按位异或。

</div>

:::

::::

:::: question blank-10 | 10. 字典成员

设 `d = {'a':'b','c':'d'}`，求 `'b' in d`。

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`False`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

成员运算默认检查键。若要在值中查找，应写 `'b' in d.values()`。

</div>

:::

::::

<h2 id="reading" class="quiz-group">四、阅读程序写结果 · 6 × 5 分</h2>

:::: question reading-1 | 1. 重复字符

写出程序的完整输出，注意分隔符和换行。

```python
mylist = [i * 2 for i in 'Hello']
for i in mylist:
    print(i, end='#')
```

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```text
HH#ee#ll#ll#oo#
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

每个字符重复两次，两个 l 分别处理。最后一次输出也有井号。

</div>

:::

::::

:::: question reading-2 | 2. 按字符串降序排列

写出程序的完整输出，注意分隔符和换行。

```python
lst = [89, 100, 20, 82, 200]
lst.sort(key=lambda x: str(x), reverse=True)
for i in lst:
    print(i, end='#')
```

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```text
89#82#200#20#100#
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

比较键是字符串，首字符 8 排在 2 前面。200 的前缀为 20，降序时较长的 200 在前。

</div>

:::

::::

:::: question reading-3 | 3. 递归求值

写出程序的完整输出，注意分隔符和换行。

```python
def f(n):
    if n == 1 or n == 2 or n == 3:
        return 2
    return f(n-1) + f(n-3)

for i in range(5, 10):
    print(f(i), end='#')
```

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```text
6#8#12#18#26#
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

先算出 f(4)=4，再依次用前一项加前三项中的第一项。例如 f(7)=f(6)+f(4)=12。

</div>

:::

::::

:::: question reading-4 | 4. 逐行构造矩阵

输入 `5`，写出程序输出。

```python
line = int(input())
mat = []
for row in range(line):
    lst = [0] * (row + 1)
    lst[0] = lst[row] = 1
    for i in range(1, row):
        lst[i] = mat[row-1][i-1] + mat[row-1][i]
    mat.append(lst)
for row in mat:
    print('#'.join(str(i) for i in row))
```

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```text
1
1#1
1#2#1
1#3#3#1
1#4#6#4#1
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

这是杨辉三角。每行两端为 1，中间的值来自上一行相邻两项之和。`join` 只在元素之间添加分隔符。

</div>

:::

::::

:::: question reading-5 | 5. continue 的作用

写出程序的完整输出，注意分隔符和换行。

```python
for i in range(5, 20):
    if i % 3:
        continue
    else:
        print(i, end='#')
```

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```text
6#9#12#15#18#
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

余数非零就跳过本轮。只有 3 的倍数会被打印。

</div>

:::

::::

:::: question reading-6 | 6. 向两侧扩展

写出程序的完整输出，注意分隔符和换行。

```python
def Area(h):
    area = []
    for i in range(len(h)):
        left = right = i
        while left > 0 and h[left-1] >= h[i]:
            left -= 1
        while right < len(h)-1 and h[right+1] >= h[i]:
            right += 1
        area.append((right-left+1) * h[i])
    return area

h = [2, 1, 5, 6, 3, 4]
print(*Area(h))
print(max(Area(h)))
```

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```text
2 6 10 6 12 4
12
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

扩展时始终和固定高度 `h[i]` 比较。高度为 3 时可以覆盖 5、6、3、4 四根柱子，面积为 12。另一份回忆稿中比较对象不同，结果会变。

</div>

:::

::::

<h2 id="complete" class="quiz-group">五、完善程序 · 10 空 × 2 分</h2>

:::: question complete-1 | 1. 十进制转二进制 · 2 空

输入非负整数 n，输出无前缀的二进制表示。例如输入 100 输出 1100100，输入 0 输出 0。

```python
n = int(input())
lst = []
while True:
    ___1___
    n = n // 2
    if n == 0:
        ___2___
print(''.join(str(i) for i in lst))
```

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
lst.insert(0, n % 2)  # 1
break                 # 2
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

每次取余得到当前最低位，插到最前面。先取余再判断商是否为 0，这样输入 0 也会保存一位。

</div>

:::

::::

:::: question complete-2 | 2. 按水果名降序 · 3 空

用选择排序按英文名称降序输出，每行给出名称和对应数字。第一行应为 `watermelon 150`，最后一行为 `apple 200`。

```python
f_c = {'apple': 200, 'orange': 90, 'banana': 60, 'watermelon': 150}
f = list(f_c.items())
___3___
for i in range(n-1):
    maxid = i
    for j in range(i+1, n):
        if ___4___:
            maxid = j
    f[i], f[maxid] = f[maxid], f[i]
for item in f:
    print(___5___)
```

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = len(f)                # 3
f[j][0] > f[maxid][0]     # 4
*item                     # 5
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

元组的第一项是水果名。每一轮找到剩余名称中字典序最大的，交换到当前位置。`print(*item)` 将名称和数值分开输出。

</div>

:::

::::

:::: question complete-3 | 3. 圆面积与异常 · 2 空

输入半径 r。正数时打印面积并保留两位小数，否则抛出 ValueError，通过异常处理输出 `参数错误，半径需为正数！`。

```python
def area(r):
    if r > 0:
        return 3.14159 * r * r
    else:
        ___6___

r = float(input())
try:
    print(___7___)
except ValueError as msg:
    print(msg)
```

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
raise ValueError("参数错误，半径需为正数！")  # 6
f"{area(r):.2f}"                          # 7
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

异常由 `raise` 触发，函数调用发生在 try 内。使用格式说明符能保留末尾的零。

</div>

:::

::::

:::: question complete-4 | 4. 从文件汇总选票 · 3 空

文件 `vote.txt` 使用 UTF-8 编码，每行包含姓名和该选区的整数票数，空格分隔。合计同名候选人的票数，按总票数降序输出。同票时按首次出现的顺序输出。

文件示例

```text
Zhanglin 15
Wangqin 28
Liming 33
Zhanglin 30
Guyana 28
```

期望输出

```text
Zhanglin 45
Liming 33
Wangqin 28
Guyana 28
```

**整理说明**　原稿用 `lines[:-1]`，文件末尾没有额外空行时会漏掉最后一条记录。这里逐行读取并跳过空行。

```python
d = {}
with ___8___ as f:
    for line in f:
        if not line.strip():
            continue
        name, votes = line.split()
        d[name] = ___9___
vote_result = sorted(___10___)
for name, vote_count in vote_result:
    print(name, vote_count)
```

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
open("vote.txt", encoding="utf-8")                  # 8
d.get(name, 0) + int(votes)                         # 9
d.items(), key=lambda pair: pair[1], reverse=True   # 10
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

首次遇到一个名字时累计值从 0 开始。票数要先转为整数。字典保留插入顺序，稳定排序让同票者维持原先的顺序。

</div>

:::

::::
