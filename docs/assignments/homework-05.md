---
title: 第5章作业
eyebrow: HOMEWORK 05
code: HOMEWORK 05
description: 题目、参考答案与解析。
questionGroups:
  - [判断题, judgment, 15]
  - [单选题, choice, 8]
  - [填空题, blank, 5]
  - [编程题, programming, 12]
---

<h2 id="judgment" class="quiz-group">判断题<span>15 QUESTIONS</span></h2>

:::: question judgment-1 | 1-1 判断题

集合的元素可以是任意数据类型。

<div class="question-tags"><span class="question-tag">集合</span> <span class="question-tag">可哈希对象</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

集合用元素的哈希值来查找和去重，所以元素必须可哈希。整数、字符串和只含整数的元组都可以放入集合。

试着执行 `{[1, 2]}`，列表不能被哈希，会报 `TypeError: unhashable type: 'list'`。把列表换成元组，写成 `{(1, 2)}`，就得到了一个只含一个元素的集合。

</div>

:::

::::

:::: question judgment-2 | 1-2 判断题

`len(set([0,4,5,6,0,7,8]))`的结果是7。

<div class="question-tags"><span class="question-tag">集合去重</span> <span class="question-tag">len</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

原列表有 7 个位置，但数字 `0` 出现了两次。转换成集合后只保留一个 `0`，其余还有 `4、5、6、7、8` 五个不同的数，所以 `len` 得到 `6`。

</div>

:::

::::

:::: question judgment-3 | 1-3 判断题

执行 `a={}` 后，`type(a)` 的结果是 `<class 'set'>`。

<div class="question-tags"><span class="question-tag">空字典</span> <span class="question-tag">空集合</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

执行 `a = {}` 后，`type(a)` 得到 `<class 'dict'>`。一对空花括号会创建空字典。

区分这两种写法可以看括号里的内容。写了键值对的 `{"a": 1}` 是字典，只写元素的 `{1}` 是集合。要创建空集合，需要专门写 `set()`。

</div>

:::

::::

:::: question judgment-4 | 1-4 判断题

下面程序的运行结果一定是：`1 2 3 4`

```python
set1={1,2,3,4}
for i in set1:
    print(i,end=" ")
```

<div class="question-tags"><span class="question-tag">集合遍历</span> <span class="question-tag">有序输出</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

题眼是“一定”。集合没有规定遍历顺序。在某次运行中看到 `1 2 3 4`，也不能据此推断集合会自动按升序排列。

需要保证从小到大输出时，可以写 `for i in sorted(set1):`。其中 `sorted` 会产生一个升序列表，`end=" "` 只控制每个数字后打印的空格。

</div>

:::

::::

:::: question judgment-5 | 1-5 判断题

列表可以作为字典的键。

<div class="question-tags"><span class="question-tag">字典的键</span> <span class="question-tag">可哈希对象</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

字典的键必须可哈希。列表可以原地修改，Python 没有为列表提供哈希值，所以 `d[[1, 2]] = 3` 会在给字典赋值时报 `TypeError`。

如果想用两个整数表示一个坐标，可以用元组作键，如 `d = {(1, 2): [3, 4]}`。这里列表放在值的位置，完全合法。

</div>

:::

::::

:::: question judgment-6 | 1-6 判断题

下面程序最后一行的输出是：`"岳瑜" : 13611987725`。

```python
dic={"赵洁" : 15264771766,"张秀华" : 13063767486,"胡桂珍" : 15146046882,"龚丽丽" : 13606379542,"岳瑜" : 13611987725}
for i in range(len(dic)):
     print(dic[i])
```

<div class="question-tags"><span class="question-tag">字典遍历</span> <span class="question-tag">键访问</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`len(dic)` 是 5，循环变量 `i` 依次取 0 到 4。第一次循环就要计算 `dic[0]`，但字典里的键都是姓名，没有整数键 `0`，因此会抛出 `KeyError: 0`，一行也没有打印。

要同时取出姓名和号码，可以让 `items()` 每次给出一对键值。

```python
for name, number in dic.items():
    print(f'"{name}" : {number}')
```

</div>

:::

::::

:::: question judgment-7 | 1-7 判断题

下面程序的输出是 `None`。

```python
dic={"赵洁" : 15264771766,"张秀华" : 13063767486,"胡桂珍" : 15146046882,"龚丽丽" : 13606379542,"岳瑜" : 13611987725}
print(dic.get("张军",None))
```

<div class="question-tags"><span class="question-tag">get</span> <span class="question-tag">默认值</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

T（正确）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`dic.get(键, 默认值)` 在找到键时返回对应的值，找不到时返回第二个参数。通讯录中没有“张军”，所以这里打印 `None`。

省略第二个参数时默认值也是 `None`。如果改为 `dic.get("张军", "未找到")`，就会得到字符串 `未找到`。

</div>

:::

::::

:::: question judgment-8 | 1-8 判断题

下面程序的输出是 `None`

```python
dic={"赵洁" : 15264771766,"张秀华" : 13063767486,"胡桂珍" : 15146046882,"龚丽丽" : 13606379542,"岳瑜" : 13611987725}
print(dic["张军"])
```

<div class="question-tags"><span class="question-tag">键访问</span> <span class="question-tag">KeyError</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

先计算方括号中的查找，再调用 `print`。字典中有“张秀华”，没有“张军”，所以 `dic["张军"]` 抛出 `KeyError`，程序没有执行打印。

如果希望查不到时输出 `None`，可以写 `print(dic.get("张军"))`。

</div>

:::

::::

:::: question judgment-9 | 1-9 判断题

下面程序的输出是`张秀华`。

```python
dic={"赵洁" : 15264771766,"张秀华" : 13063767486,"胡桂珍" : 15146046882,"龚丽丽" : 13606379542,"岳瑜" : 13611987725}
reversedic={v:k for k,v in dic.items()}
print(reversedic[13063767486])
```

<div class="question-tags"><span class="question-tag">字典推导式</span> <span class="question-tag">键值互换</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

T（正确）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`dic.items()` 依次给出姓名和号码。处理张秀华这一项时，`k` 是 `"张秀华"`，`v` 是整数 `13063767486`。推导式中的 `v:k` 将号码放在键的位置，于是用这个整数查找就能得到姓名。

这里的号码互不相同。如果两人共用一个号码，反向字典中这个键只能保留后写入的姓名。

</div>

:::

::::

:::: question judgment-10 | 1-10 判断题

下面程序的输出是`15929494512`。

```python
dic1={"赵洁" : 15264771766,"张秀华" : 13063767486,"胡桂珍" : 15146046882,"龚丽丽" : 13606379542,"岳瑜" : 13611987725}
dic2={"王玉兰" : 15619397270,"王强" : 15929494512,"王桂荣" : 13794876998,"邓玉英" : 18890393268,"何小红" : 13292597821}
dic3=dic1.update(dic2)
print(dic3["王强"])
```

<div class="question-tags"><span class="question-tag">update</span> <span class="question-tag">返回值</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`dic1.update(dic2)` 会把第二本通讯录的内容写入 `dic1`，同时返回 `None`。赋值后，王强的号码已经在 `dic1` 中，而 `dic3` 的值是 `None`。

对 `None` 使用方括号会引发 `TypeError`。把最后一行改为 `print(dic1["王强"])`，才会输出题目中的号码。

</div>

:::

::::

:::: question judgment-11 | 1-11 判断题

下面程序输出的是`True`。

```python
dic1={"赵洁" : 15264771766,"张秀华" : 13063767486,"胡桂珍" : 15146046882,"龚丽丽" : 13606379542,"岳瑜" : 13611987725}
dic2={"王玉兰" : 15619397270,"王强" : 15929494512,"王桂荣" : 13794876998,"邓玉英" : 18890393268,"何小红" : 13292597821}
dic3={**dic1,**dic2}
dic1.update(dic2)
print(dic1==dic3)
```

<div class="question-tags"><span class="question-tag">字典解包</span> <span class="question-tag">字典比较</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

T（正确）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

先用 `{**dic1, **dic2}` 创建一个新字典，再用 `dic1.update(dic2)` 把同样的键值对加入原字典。两种合并方式都先取 `dic1` 的内容，遇到同名键时都采用 `dic2` 的值。

`==` 比较两个字典包含的键值对，所以结果为 `True`。如果改用 `dic1 is dic3` 检查是否为同一个对象，结果则为 `False`。

</div>

:::

::::

:::: question judgment-12 | 1-12 判断题

下面程序输出的是`15146046882`。

```python
dic1={"赵洁" : 15264771766,"张秀华" : 13063767486,"胡桂珍" : 15146046882,"龚丽丽" : 13606379542,"岳瑜" : 13611987725}
dic2={"王玉兰" : 15619397270,"王强" : 15929494512,"王桂荣" : 13794876998,"邓玉英" : 18890393268,"胡桂珍" : 13292597821}
dic3={**dic1,**dic2}
print(dic3["胡桂珍"])
```

<div class="question-tags"><span class="question-tag">字典解包</span> <span class="question-tag">同名键覆盖</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

两个字典里都有“胡桂珍”。先展开 `dic1` 时，该键的值是 `15146046882`，再展开 `dic2` 时，同一个键的值被更新为 `13292597821`。

因此输出 `13292597821`。交换解包顺序，写成 `{**dic2, **dic1}`，才会保留题目给出的号码。

</div>

:::

::::

:::: question judgment-13 | 1-13 判断题

下面程序的输出是5。

```python
set2={num for num in range(1,15) if num%3==0}
print(len(set2))
```

<div class="question-tags"><span class="question-tag">集合推导式</span> <span class="question-tag">range</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`range(1, 15)` 包含 1 到 14，右端点 15 取不到。条件 `num % 3 == 0` 筛出 3、6、9、12，集合中共有 4 个元素，打印 `4`。

如果把上界改为 16，15 也能通过筛选，结果才是 5。

</div>

:::

::::

:::: question judgment-14 | 1-14 判断题

下面程序的输出是3。

```python
s={1,2,3}
s1=s
s1.remove(2)
print(len(s))
```

<div class="question-tags"><span class="question-tag">对象引用</span> <span class="question-tag">remove</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

赋值 `s1 = s` 后，两个名字指向同一个集合。`s1.remove(2)` 原地删除了元素 2，再通过 `s` 查看时，集合里也只剩 1 和 3，所以打印 `2`。

想保留原集合，可以先写 `s1 = s.copy()`，再对副本执行删除。

</div>

:::

::::

:::: question judgment-15 | 1-15 判断题

下面程序输出是 `circle`。

```python
d={"color":"red","shape":"circle"}
d1=d
d1["shape"]="triangle"
print("shape")
```

<div class="question-tags"><span class="question-tag">字符串字面量</span> <span class="question-tag">字典取值</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

F（错误）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

最后一行直接打印引号里的文字，输出 `shape`。整行没有访问字典，前面对字典的修改不会改变这段文字。

如果最后一行改为 `print(d["shape"])`，输出会是 `triangle`。因为 `d1 = d` 让两个名字指向同一个字典，通过 `d1` 修改的值也能从 `d` 读到。

</div>

:::

::::

<h2 id="choice" class="quiz-group">单选题<span>08 QUESTIONS</span></h2>

:::: question choice-1 | 2-1 单选题

以下哪一句会得到{'1','2','3'}？

**A.** list("123")

**B.** tuple("123")

**C.** set("123")

**D.** 以上都不是

<div class="question-tags"><span class="question-tag">创建集合</span> <span class="question-tag">set 函数</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

C

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

题目里的 `{'1','2','3'}` 用花括号括起若干元素，没有冒号，是一个**集合**，元素是三个字符串 `'1'`、`'2'`、`'3'`。

`list`、`tuple`、`set` 都可以把字符串拆成单个字符，区别在于得到的类型：

| 表达式 | 结果 | 类型 |
| --- | --- | --- |
| `list("123")` | `['1', '2', '3']` | 列表 |
| `tuple("123")` | `('1', '2', '3')` | 元组 |
| `set("123")` | 由 `'1'`、`'2'`、`'3'` 组成的集合 | 集合 |

只有 `set("123")` 得到集合，所以选 C。可以运行 `print(set("123") == {'1', '2', '3'})` 验证，输出 `True`。

**易错点：** 集合没有顺序，直接 `print(set("123"))` 时三个元素的排列顺序每次运行都可能不同。但集合只看元素是否相同，不看顺序，所以它和 `{'1','2','3'}` 始终相等。列表和元组的元素虽然一样，类型不同，不能算得到了这个集合。

</div>

:::

::::


:::: question choice-2 | 2-2 单选题

以下哪个方式可以创建一个空的集合？

**A.** set()

**B.** {}

**C.** []

**D.** ()

<div class="question-tags"><span class="question-tag">空集合</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

A

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

空集合只能写成 `set()`，选 A。

用 `type()` 查看四个选项的类型：

| 写法 | 类型 |
| --- | --- |
| `set()` | `set`，空集合 |
| `{}` | `dict`，空字典 |
| `[]` | `list`，空列表 |
| `()` | `tuple`，空元组 |

**易错点：** 最容易选 B。集合和字典都用花括号，Python 规定空的 `{}` 表示空字典。如果写 `s = {}` 再调用 `s.add(1)`，会报错，因为字典没有 `add` 方法。

</div>

:::

::::


:::: question choice-3 | 2-3 单选题

对于两个集合s1和s2，s1 < s2的意思是？

**A.** s1的大小小于s2的大小

**B.** s1的元素比s2的小

**C.** s1是s2的真子集

**D.** s2是s1的真子集

<div class="question-tags"><span class="question-tag">子集判断</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

C

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

两个集合之间的 `<` 判断的是**真子集**关系：s1 的每个元素都在 s2 里，并且 s2 至少多出一个 s1 没有的元素。选 C。

几个例子：

| 表达式 | 结果 | 原因 |
| --- | --- | --- |
| `{1, 2} < {1, 2, 3}` | `True` | 1、2 都在右边，右边还多一个 3 |
| `{1, 2} < {1, 2}` | `False` | 两者相等，是子集但不是真子集 |
| `{5} < {1, 2}` | `False` | 5 不在右边 |
| `{1, 2, 3} < {9}` | `False` | 左边元素不在右边 |

**易错点：**

- A 错：`{5} < {1, 2}` 左边只有 1 个元素，比右边少，结果仍是 `False`。比元素个数要用 `len(s1) < len(s2)`。
- B 错：`<` 不比较元素的数值大小。
- D 把方向说反了。s2 是 s1 的真子集要写成 `s2 < s1`，也可以写成 `s1 > s2`。

</div>

:::

::::


:::: question choice-4 | 2-4 单选题

对于集合s，以下哪个操作是不存在的？

**A.** len(s)

**B.** s.append(1)

**C.** max(s)

**D.** s - {1}

<div class="question-tags"><span class="question-tag">集合操作</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

B

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

集合没有 `append` 方法，选 B。往集合里加元素要用 `s.add(1)`。

以 `s = {1, 2}` 为例逐个检查：

| 选项 | 运行结果 |
| --- | --- |
| `len(s)` | `2`，元素个数 |
| `s.append(1)` | 报错 `AttributeError: 'set' object has no attribute 'append'` |
| `max(s)` | `2`，最大的元素 |
| `s - {1}` | 得到只含 2 的集合，这是差集运算 |

**易错点：** `append` 的意思是“加到末尾”，只有列表这种有顺序的结构才有“末尾”。集合没有顺序，所以加元素的方法叫 `add`。

</div>

:::

::::


:::: question choice-5 | 2-5 单选题

对于正确的表达式a[2]，a不可能是以下哪个类型？

**A.** 集合

**B.** 列表

**C.** 元组

**D.** 字典

<div class="question-tags"><span class="question-tag">集合无下标</span> <span class="question-tag">字典按键访问</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

A

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

集合没有顺序，不能用方括号取元素，所以 a 不可能是集合，选 A。

逐个运行验证：

| a 的值 | `a[2]` 的结果 | 含义 |
| --- | --- | --- |
| `{1, 2, 3}`（集合） | 报错 `TypeError: 'set' object is not subscriptable` | 集合不支持下标 |
| `[1, 2, 3]`（列表） | `3` | 下标为 2 的元素 |
| `(1, 2, 3)`（元组） | `3` | 下标为 2 的元素 |
| `{2: 'x'}`（字典） | `'x'` | 键为 2 的值 |

**易错点：** 字典的 `a[2]` 里，2 是**键**，不是位置。只要字典里有键 2，这个表达式就正确，所以 D 是可能的。

</div>

:::

::::


:::: question choice-6 | 2-6 单选题

可以使用____运算符来确定一个键是否在字典中。

**A.** &

**B.** in

**C.** ^替换为正确项

**D.** ?

<div class="question-tags"><span class="question-tag">in 运算符</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

B

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`键 in 字典` 判断这个键是否在字典里，结果是 `True` 或 `False`。选 B。

```python
d = {'a': 1}
print('a' in d)  # 输出：True
print(1 in d)    # 输出：False
```

第二行输出 `False`，因为 `in` 只查**键**，不查值。1 是值，不是键。

**易错点：** `&` 和 `^` 是集合的交集和对称差运算，不用于判断键是否存在。`?` 在 Python 里不是运算符。C 选项的文字“替换为正确项”是原题残留的编辑提示，可以忽略。

</div>

:::

::::


:::: question choice-7 | 2-7 单选题

你可以使用____从字典中删除元素。

**A.** remove

**B.** rease

**C.** delete

**D.** del

<div class="question-tags"><span class="question-tag">del 语句</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

D

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

用 `del 字典[键]` 删除字典中的一个条目，选 D。

```python
d = {'a': 1, 'b': 2}
del d['a']
print(d)  # 输出：{'b': 2}
```

删除不存在的键会报 `KeyError`。另外，`d.pop(键)` 也能删除条目，同时返回被删的值。

**易错点：** `remove` 是列表和集合的方法，字典没有 `remove`，写 `d.remove('a')` 会报错。`rease` 和 `delete` 在 Python 中都不存在。

</div>

:::

::::


:::: question choice-8 | 2-8 单选题

返回集合中元素个数的函数是______。

**A.** size()

**B.** len()

**C.** elements()

**D.** count()

<div class="question-tags"><span class="question-tag">len 函数</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

B

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`len()` 返回元素个数，选 B。例如 `len({1, 2, 3})` 的结果是 `3`。`len()` 对字符串、列表、元组、字典也同样适用。

**易错点：** Python 没有 `size()` 和 `elements()` 函数。`count()` 是列表和字符串的方法，用来统计某个值出现几次，例如 `[1, 1, 2].count(1)` 得 2。集合里的元素不重复，所以集合没有 `count` 方法。

</div>

:::

::::


<h2 id="blank" class="quiz-group">填空题<span>05 QUESTIONS</span></h2>

:::: question blank-1 | 4-1 填空题

下面程序的输出是 _____  。

```python
squares={x:x*x  for x in range(20)}
print(squares[12])
```

<div class="question-tags"><span class="question-tag">字典推导式</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`144`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

第一行是**字典推导式**：写法和列表推导式相同，只是用花括号，并写成“键: 值”。

`x` 依次取 0 到 19，每次放入一个条目：键是 `x`，值是 `x*x`。得到的字典是：

```text
{0: 0, 1: 1, 2: 4, 3: 9, ..., 12: 144, ..., 19: 361}
```

`squares[12]` 取键为 12 的值，也就是 12 × 12 = 144。

**易错点：** 这里的 12 是**键**，不是位置。字典按键取值，所以直接查键 12 对应的值即可，不用去数第几个条目。

</div>

:::

::::


:::: question blank-2 | 4-2 填空题

下面程序的输出是 _____

```python
text="four score and 7 years"
lenwords={s:len(s) for s in text.split()}
print(lenwords["score"])
```

<div class="question-tags"><span class="question-tag">字典推导式</span> <span class="question-tag">split</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`5`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

分两步看：

1. `text.split()` 按空格切分字符串，得到列表 `['four', 'score', 'and', '7', 'years']`。
2. 字典推导式让 `s` 依次取这些单词，键是单词本身，值是单词的长度 `len(s)`。

得到的字典：

| 键 | 值 |
| --- | --- |
| `'four'` | 4 |
| `'score'` | 5 |
| `'and'` | 3 |
| `'7'` | 1 |
| `'years'` | 5 |

`lenwords["score"]` 取键 `'score'` 的值，`'score'` 有 5 个字母，输出 `5`。

**易错点：** `'7'` 是字符串，长度是 1，不是数字 7。不过本题查的是 `'score'`，不受影响。

</div>

:::

::::


:::: question blank-3 | 4-3 填空题

下面程序的输出结果是 _____  。

```python
dic1 = {"姓名": "xiaoming", "年龄": 27}
dic2 = {"性别": "male","年龄": 30}
dic3 = {k:v for d in [dic1, dic2] for k,v in d.items()}
print(dic3["年龄"])
```

<div class="question-tags"><span class="question-tag">字典推导式</span> <span class="question-tag">键不重复</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`30`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

这个推导式有两层 `for`，执行顺序和下面的嵌套循环相同：

```python
dic3 = {}
for d in [dic1, dic2]:
    for k, v in d.items():
        dic3[k] = v
```

先把 `dic1` 的条目逐个放进去，再放 `dic2` 的条目。逐步看 `dic3` 的变化：

| 放入的条目 | 来自 | 操作 | `"年龄"` 的值 |
| --- | --- | --- | --- |
| `"姓名": "xiaoming"` | dic1 | 新增 | 还没有 |
| `"年龄": 27` | dic1 | 新增 | 27 |
| `"性别": "male"` | dic2 | 新增 | 27 |
| `"年龄": 30` | dic2 | 键已存在，值被改成 30 | 30 |

字典里的键不能重复。对已有的键再赋值，是修改它的值，不会多出一个条目。`"年龄"` 后来被 `dic2` 的 30 覆盖，所以输出 `30`。

**易错点：** 容易答 27。两个字典都有 `"年龄"` 时，**后放入的值会覆盖先放入的值**。`dic2` 排在列表后面，所以最终保留 30。

</div>

:::

::::


:::: question blank-4 | 4-4 填空题

下面程序的运行结果是 _____  。

```python
cells=dict(values=[[100, 90, 80, 90], [95, 85, 75, 95]])
print(cells["values"][1][2])
```

<div class="question-tags"><span class="question-tag">dict 函数</span> <span class="question-tag">嵌套结构</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`75`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`dict(values=...)` 用“参数名=值”的形式建字典，参数名会变成**字符串键**。所以 `cells` 只有一个条目：键是 `'values'`，值是一个二维列表。

`cells["values"][1][2]` 从左往右一层层取：

| 步骤 | 表达式 | 结果 |
| --- | --- | --- |
| 1 | `cells["values"]` | `[[100, 90, 80, 90], [95, 85, 75, 95]]` |
| 2 | `cells["values"][1]` | 下标 1 的那一行：`[95, 85, 75, 95]` |
| 3 | `cells["values"][1][2]` | 这一行下标 2 的元素：`75` |

输出 `75`。

**易错点：** 下标从 0 开始。`[1]` 是第二行，`[2]` 是这一行的第三个数。如果按“第 1 行第 2 个”去数，会错答成 90。

</div>

:::

::::


:::: question blank-5 | 4-5 填空题

下面程序的运行结果是 _____  。

```python
myth=[{'label': color, 'value': color} for color in ['blue', 'red', 'yellow']]
print(myth[1]["label"])
```

<div class="question-tags"><span class="question-tag">列表里装字典</span> <span class="question-tag">列表推导式</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`red`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

外层是方括号，所以这是**列表推导式**，结果是一个列表。`color` 依次取三种颜色，每次生成一个字典放进列表：

| 下标 | 元素 |
| --- | --- |
| 0 | `{'label': 'blue', 'value': 'blue'}` |
| 1 | `{'label': 'red', 'value': 'red'}` |
| 2 | `{'label': 'yellow', 'value': 'yellow'}` |

`myth[1]` 取下标 1 的字典，再用 `["label"]` 取键 `'label'` 的值，得到 `'red'`。`print` 输出字符串时不带引号，所以输出 `red`。

**易错点：** 下标从 0 开始，`myth[1]` 是第二个字典，对应 `'red'`，不是 `'blue'`。

</div>

:::

::::


<h2 id="programming" class="quiz-group">编程题<span>12 QUESTIONS</span></h2>

:::: question programming-1 | 7-1 输出星期名缩写

输入一个1到7的数字，输出对应的星期名的缩写。  
1        Mon  
2        Tue  
3     Wed  
4        Thu  
5        Fri  
6        Sat  
7       Sun

#### 输入格式:

输入1到7之间数字

#### 输出格式:

输出对应的星期名的缩写

#### 输入样例:

在这里给出一组输入。例如：

```text
1
```

#### 输出样例:

在这里给出相应的输出。例如：

```text
Mon
```

<div class="question-tags"><span class="question-tag">用字典代替分支</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
days = {1: 'Mon', 2: 'Tue', 3: 'Wed', 4: 'Thu', 5: 'Fri', 6: 'Sat', 7: 'Sun'}
num = int(input())
print(days[num])
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 数字和缩写一一对应，正好可以做成字典：键是数字，值是缩写。读入数字后查一次字典就得到答案，不用写 7 个 `if-elif` 分支。

**逐句解释代码：**

1. `days = {...}`：建立对照表，键是整数 1 到 7，值是对应的缩写。
2. `num = int(input())`：读入数字。`input()` 得到的是字符串，要用 `int()` 转成整数，才能和字典里的整数键对上。
3. `print(days[num])`：用键取出对应的缩写并输出。

**用样例 1 走一遍：**

| 步骤 | 结果 |
| --- | --- |
| 读入 | `num = 1` |
| 查字典 | `days[1]` 是 `'Mon'` |
| 输出 | `Mon` |

**易错点：** 漏掉 `int()` 时，`num` 是字符串 `'1'`。字典里的键是整数 1，字符串 `'1'` 和整数 1 是不同的键，会报 `KeyError`。如果想省掉转换，也可以把键写成字符串 `'1'`、`'2'`……，两边类型一致即可。

</div>

:::

::::


:::: question programming-2 | 7-2 图的字典表示

![捕获.JPG](/images/problems/7f9f741e7f4c.jpg)

有向图的字典表示。输入多行字符串，每行表示一个顶点和该顶点相连的边及长度，输出顶点数，边数，边的总长度。比如上图0点表示：  
`{'O':{'A':2,'B':5,'C':4}}`。用eval函数处理输入，eval函数具体用法见第六章内置函数。

#### 输入格式:

第一行表示输入的行数  
下面每行输入表示一个顶点和该顶点相连的边及长度的字符串

#### 输出格式:

在一行中输出顶点数，边数，边的总长度

#### 输入样例:

在这里给出一组输入。例如：

```text
4
{'a':{'b':10,'c':6}}
{'b':{'c':2,'d':7}}
{'c':{'d':10}}
{'d':{}}
```

#### 输出样例:

在这里给出相应的输出。例如：

```text
4 5 35
```

<div class="question-tags"><span class="question-tag">字典的字典</span> <span class="question-tag">eval</span> <span class="question-tag">集合去重</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
vertices = set()
edges = 0
total = 0
for i in range(n):
    graph = eval(input())
    for start in graph:
        vertices.add(start)
        for end in graph[start]:
            vertices.add(end)
            edges = edges + 1
            total = total + graph[start][end]
print(len(vertices), edges, total)
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**先看懂数据：** 图中每个圆圈是一个顶点，每个箭头是一条边，箭头上的数字是边的长度。每行输入是一个“字典的字典”：外层键是起点，内层字典记录从这个起点出发的边，内层键是终点，内层值是边的长度。例如样例第一行的意思是：从 a 出发有两条边，到 b 长 10，到 c 长 6。

**思路：** 逐行把字符串变成字典，然后遍历每一条边：

- 顶点：起点和终点都记进一个集合。集合会自动去重，最后集合的元素个数就是顶点数。
- 边：内层字典有几个条目，就有几条边，逐个计数。
- 总长度：把每条边的长度加起来。

**逐句解释代码：**

1. `n = int(input())`：读入后面有几行。
2. `vertices = set()`：存放所有顶点的空集合。注意空集合要写 `set()`。
3. `edges = 0`、`total = 0`：边数和总长度，从 0 开始累加。
4. `for i in range(n)`：重复 n 次，每次处理一行。
5. `graph = eval(input())`：`input()` 读到的是字符串，`eval` 把它当作 Python 表达式计算，得到一个真正的字典。
6. `for start in graph`：遍历外层字典的键，也就是起点。每行只有一个起点。
7. `vertices.add(start)`：把起点加入集合。
8. `for end in graph[start]`：`graph[start]` 是内层字典，遍历它的键，也就是每条边的终点。
9. `vertices.add(end)`：终点也是顶点，加入集合。已经在集合里的顶点不会重复加入。
10. `edges = edges + 1`：每遇到一个终点就是一条边，边数加 1。
11. `total = total + graph[start][end]`：取出这条边的长度，累加到总长度。
12. `print(len(vertices), edges, total)`：`print` 的多个参数之间默认用空格隔开，正好符合输出格式。

**用样例 1 走一遍：**

| 读入的行 | 起点 | 这一行的边 | 顶点集合 | 边数 | 总长度 |
| --- | --- | --- | --- | --- | --- |
| 第 1 行 | a | a→b 长 10，a→c 长 6 | a、b、c | 2 | 16 |
| 第 2 行 | b | b→c 长 2，b→d 长 7 | a、b、c、d | 4 | 25 |
| 第 3 行 | c | c→d 长 10 | a、b、c、d | 5 | 35 |
| 第 4 行 | d | 没有边，内层字典为空 | a、b、c、d | 5 | 35 |

最后顶点集合有 4 个元素，输出 `4 5 35`，与样例一致。

**易错点：**

- 顶点要用集合去重。b、c、d 既当过终点又当过起点，如果每次遇到都计数，顶点数会算多。
- 终点也要加入顶点集合。某个顶点可能只当终点、没有自己的一行（比如图中的 T 没有出边时省略不写），只统计起点就会漏掉它。
- 第 4 行的内层字典是空的，内层循环一次也不执行，不影响边数和总长度。
- 不要直接把输入行当字典用。`input()` 得到的是字符串，必须先用 `eval` 转换。

</div>

:::

::::


:::: question programming-3 | 7-3 四则运算（用字典实现）

四则运算（用字典实现），比较c语言的switch语句。

#### 输入格式:

在一行中输入一个数字  
在一行中输入一个四帜运算符(+,-,*,/)  
在一行中输入一个数字

#### 输出格式:

在一行中输出运算结果（小数保留2位）

#### 输入样例1:

在这里给出一组输入。例如：

```text
7
/
3
```

#### 输出样例1:

在这里给出相应的输出。例如：

```text
2.33
```

#### 输入样例2:

在这里给出一组输入。例如：

```text
10
/
0
```

#### 输出样例2:

在这里给出相应的输出。例如：

```text
divided by zero
```

<div class="question-tags"><span class="question-tag">用字典代替分支</span> <span class="question-tag">除数为零</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
a = float(input())
op = input()
b = float(input())
if op == '/' and b == 0:
    print('divided by zero')
else:
    results = {'+': a + b, '-': a - b, '*': a * b}
    if b != 0:
        results['/'] = a / b
    print(f'{results[op]:.2f}')
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 题目要求用字典代替 C 语言的 `switch`。做法是建一个字典，键是运算符，值是对应的运算结果，读入运算符后用它当键查出结果。除数为 0 的情况要先单独处理。

**逐句解释代码：**

1. `a = float(input())`、`b = float(input())`：读入两个数。用 `float` 转换，输入整数或小数都能处理。
2. `op = input()`：读入运算符，它本身就是字符串，不用转换。
3. `if op == '/' and b == 0`：做除法而除数为 0 时，不能计算，按样例 2 输出 `divided by zero`。
4. `results = {'+': a + b, '-': a - b, '*': a * b}`：建立“运算符→结果”的对照表。建字典时，三个值都会先算出来。
5. `if b != 0: results['/'] = a / b`：除法单独加入字典。如果把 `a / b` 直接写进第 4 步的字典，那么输入 `5`、`+`、`0` 时，虽然要做的是加法，建字典时也会计算 `5 / 0`，程序会报错。
6. `print(f'{results[op]:.2f}')`：用运算符当键取出结果，`.2f` 保留 2 位小数。

**用样例 1 走一遍（输入 `7`、`/`、`3`）：**

| 步骤 | 结果 |
| --- | --- |
| 读入 | `a = 7.0`，`op = '/'`，`b = 3.0` |
| 判断除数为 0 | 不成立，进入 `else` |
| 建字典 | 加 10.0，减 4.0，乘 21.0；b 不为 0，再加入除 2.333... |
| 查字典 | `results['/']` 是 2.333... |
| 输出 | `2.33` |

**用样例 2 走一遍（输入 `10`、`/`、`0`）：** `op` 是 `'/'`，`b` 等于 0，条件成立，直接输出 `divided by zero`。

**易错点：**

- 除数为 0 必须先判断。直接计算 `10 / 0` 会报 `ZeroDivisionError`，程序中断。
- 输出要保留两位小数，整数结果也一样，例如输入 `3`、`+`、`4.5` 输出 `7.50`。
- 题目对整数结果只说了“小数保留2位”，没有单独的样例。这里统一保留两位小数。

</div>

:::

::::


:::: question programming-4 | 7-4 分析活动投票情况

利用集合分析活动投票情况。第一小队有五名队员，序号是1,2,3,4,5;第二小队也有五名队员，序号6,7,8,9,10。输入一个得票字符串，求第二小队没有得票的队员

#### 输入格式:

在一行中输入得票的队员的序列号，用逗号隔开。

#### 输出格式:

一行中输出第二小队没有得票的队员序号。

#### 输入样例:

在这里给出一组输入。例如：

```text
1,5,9,3,9,1,1,7,5,7,7,3,3,1,5,7,4,4,5,4,9,5,10,9
```

#### 输出样例:

在这里给出相应的输出。例如：

```text
6 8
```

<div class="question-tags"><span class="question-tag">集合差集</span> <span class="question-tag">sorted 排序</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
votes = set(input().split(','))
team2 = {'6', '7', '8', '9', '10'}
missing = team2 - votes
result = sorted(missing, key=int)
print(' '.join(result))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** “第二小队没有得票的队员”就是“在第二小队里，但不在得票名单里”的人，正好是集合的**差集**：第二小队集合减去得票集合。

**逐句解释代码：**

1. `votes = set(input().split(','))`：`split(',')` 按逗号把输入切成一个个序号字符串，`set()` 把它们放进集合，重复的票自动合并。集合里只记录“谁得过票”。
2. `team2 = {'6', '7', '8', '9', '10'}`：第二小队的序号。这里写成字符串，和 `votes` 里的元素类型一致，才能正确比较。
3. `missing = team2 - votes`：差集，留下在 `team2` 中、不在 `votes` 中的序号。
4. `result = sorted(missing, key=int)`：集合没有顺序，直接输出时顺序可能每次不同，所以先排序。`key=int` 表示按每个元素转成整数后的大小排序。
5. `print(' '.join(result))`：用空格把序号连成一行输出。

**用样例 1 走一遍：**

| 步骤 | 结果 |
| --- | --- |
| 得票集合 `votes` | 1、3、4、5、7、9、10（重复的票只留一个） |
| 第二小队 `team2` | 6、7、8、9、10 |
| 差集 `team2 - votes` | 6、8 |
| 排序后输出 | `6 8` |

**易错点：**

- 类型要一致。输入切出来的是字符串 `'6'`，如果 `team2` 写成整数 `{6, 7, 8, 9, 10}`，两者没有共同元素，差集就是整个第二小队。
- 不能直接打印集合，也不要省掉排序。集合的顺序不固定，`'10'` 可能出现在任何位置。
- 排序要按数值。字符串按字符逐个比较，`sorted(['6', '10'])` 会得到 `['10', '6']`，因为字符 `'1'` 排在 `'6'` 前面。加上 `key=int` 后才是 `['6', '10']`。

</div>

:::

::::


:::: question programming-5 | 7-5 统计字符出现次数

本题要求编写程序，统计并输出某给定字符在给定字符串中出现的次数。

#### 输入格式：

输入第一行给出一个以回车结束的字符串（少于80个字符）；第二行输入一个字符。

#### 输出格式：

在一行中输出给定字符在给定字符串中出现的次数。

#### 输入样例：

```text
programming is More fun!
m
```

#### 输出样例：

```text
2
```

<div class="question-tags"><span class="question-tag">字符串 count 方法</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
s = input()
c = input()
print(s.count(c))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 字符串自带 `count()` 方法，`s.count(c)` 直接返回 c 在 s 中出现的次数，不需要自己写循环。

**逐句解释代码：**

1. `s = input()`：读入第一行，得到整个字符串。`input()` 会保留行内的空格，所以 `"programming is More fun!"` 完整地存进 `s`。
2. `c = input()`：读入第二行，得到要统计的字符。
3. `print(s.count(c))`：`count` 从头到尾数出 `c` 出现了几次，直接输出这个整数。

**用样例 1 走一遍：**

| 位置 | 字符 | 是否为 `m` |
| --- | --- | --- |
| `progra` 后 | `m` | 是，第 1 次 |
| `program` 后 | `m` | 是，第 2 次 |
| `More` 开头 | `M` | 否，大写不算 |

共 2 次，输出 `2`，与样例一致。

**易错点：**

- 字母区分大小写。`More` 里的 `M` 是大写，不等于小写 `m`，所以不计入。题目没有要求忽略大小写，不要先调用 `lower()`。
- 第二行不要用 `strip()` 或 `split()` 处理。如果要统计的字符正好是空格，`strip()` 会把它删掉，变成空字符串。
- 也可以用字典计数（`d[ch] = d.get(ch, 0) + 1`）再取 `d.get(c, 0)`，结果相同。本题只问一个字符，用 `count` 更直接。

</div>

:::

::::


:::: question programming-6 | 7-6 统计工龄

给定公司 $n$ 名员工的工龄，要求按工龄增序输出每个工龄段有多少员工。

#### 输入格式:

输入首先给出正整数 $n$（$\le 10^5$），即员工总人数；随后给出 $n$ 个整数，即每个员工的工龄，范围在 [0, 50]。

#### 输出格式:

按工龄的递增顺序输出每个工龄的员工个数，格式为：“工龄:人数”。每项占一行。如果人数为 0 则不输出该项。

#### 输入样例:

```text
8
10 2 0 5 7 2 5 2
```

#### 输出样例:

```text
0:1
2:3
5:2
7:1
10:1

```

<div class="question-tags"><span class="question-tag">字典计数</span> <span class="question-tag">sorted 排序</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
ages = []
while len(ages) < n:
    ages = ages + input().split()
count = {}
for age in ages:
    age = int(age)
    count[age] = count.get(age, 0) + 1
for age in sorted(count):
    print(f'{age}:{count[age]}')
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 用字典计数：键是工龄，值是这个工龄的人数。统计完后把键从小到大排序，依次输出“工龄:人数”。

只有出现过的工龄才会成为字典的键，所以人数为 0 的工龄自然不会输出。

**逐句解释代码：**

1. `n = int(input())`：读入员工人数。
2. `ages = []` 和 `while len(ages) < n:`：PTA 上的 n 个工龄可能分在几行里给出。这里一行一行地读，把每行 `split()` 切出来的数接到 `ages` 后面，读够 n 个为止。样例中它们都在一行，循环只执行一次。
3. `count = {}`：建立空字典，准备计数。
4. `for age in ages:` 循环中，先 `age = int(age)` 转成整数，再执行 `count[age] = count.get(age, 0) + 1`。工龄第一次出现时字典里还没有它，`get` 返回 0，加 1 后存进去。
5. `for age in sorted(count):`：`sorted(字典)` 对字典的键排序，得到从小到大的工龄列表。
6. `print(f'{age}:{count[age]}')`：按“工龄:人数”的格式输出，冒号是英文冒号，前后没有空格。

**用样例 1 走一遍：**

读入的工龄依次是 10 2 0 5 7 2 5 2，计数后字典为 `{10: 1, 2: 3, 0: 1, 5: 2, 7: 1}`。

字典按第一次出现的顺序保存键，10 在最前面。所以必须先排序：

| `sorted(count)` 中的键 | 输出 |
| --- | --- |
| 0 | `0:1` |
| 2 | `2:3` |
| 5 | `5:2` |
| 7 | `7:1` |
| 10 | `10:1` |

与样例一致。

**易错点：**

- 工龄要先转成整数再作键。如果用字符串 `'10'`、`'2'` 作键，排序按字符比较，`'10'` 会排在 `'2'` 前面，输出顺序就错了。
- 不能直接遍历 `count` 输出。字典保持的是插入顺序，不是工龄大小的顺序。
- 也可以用长度为 51 的列表计数（下标就是工龄），再跳过值为 0 的项，结果一样。

</div>

:::

::::


:::: question programming-7 | 7-7 列表去重

输入一个列表，去掉列表中重复的数字，按原来次序输出！

#### 输入格式:

在一行中输入列表

#### 输出格式:

在一行中输出不重复列表元素

#### 输入样例:

在这里给出一组输入。例如：

```text
[4,7,5,6,8,6,9,5]
```

#### 输出样例:

在这里给出相应的输出。例如：

```text
4 7 5 6 8 9
```

<div class="question-tags"><span class="question-tag">集合查重</span> <span class="question-tag">保持原有顺序</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
lst = eval(input())
seen = set()
result = []
for x in lst:
    if x not in seen:
        seen.add(x)
        result.append(str(x))
print(' '.join(result))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 题目要求“按原来次序输出”，所以不能直接用 `set(lst)` 去重。集合不记顺序，转成集合后再输出，顺序就无法保证。

这里用讲义中“列表去重并保持原有顺序”的做法：集合 `seen` 记录见过的数，列表 `result` 按顺序保存第一次出现的数。

**逐句解释代码：**

1. `lst = eval(input())`：输入是 `[4,7,5,6,8,6,9,5]` 这样的列表写法，`eval` 把这个字符串当作 Python 表达式计算，得到真正的列表。
2. `seen = set()`：空集合。注意不能写成 `{}`，那是空字典。
3. `result = []`：按顺序保存结果。
4. `for x in lst:`：按原列表的顺序逐个取数。
5. `if x not in seen:`：这个数之前没见过，就把它加入 `seen`，并把 `str(x)` 追加到 `result`。见过的数直接跳过。转成字符串是为了下一步能用 `join` 拼接。
6. `print(' '.join(result))`：用一个空格把结果连成一行。

**用样例 1 走一遍：**

| x | 在 seen 里吗 | result |
| --- | --- | --- |
| 4 | 否 | 4 |
| 7 | 否 | 4 7 |
| 5 | 否 | 4 7 5 |
| 6 | 否 | 4 7 5 6 |
| 8 | 否 | 4 7 5 6 8 |
| 6 | 是，跳过 | 4 7 5 6 8 |
| 9 | 否 | 4 7 5 6 8 9 |
| 5 | 是，跳过 | 4 7 5 6 8 9 |

输出 `4 7 5 6 8 9`，与样例一致。

**易错点：**

- 写成 `print(*set(lst))` 或 `list(set(lst))`。这样去重是对的，但顺序由集合决定，不一定是原来的次序。
- `join` 只能拼接字符串，列表里是整数时直接 `' '.join(...)` 会报 `TypeError`，所以要用 `str(x)`。
- 判断“见过没有”也可以写 `if x not in result`，但在列表里查找要逐个比较，元素多时比集合慢。

</div>

:::

::::


:::: question programming-8 | 7-8 能被3,5和7整除的数的个数（用集合实现）

求指定区间内能被3,5和7整除的数的个数

#### 输入格式:

在一行中从键盘输入2个正整数a,b（1<=a<b<=10000000），用空格隔开。

#### 输出格式:

在一行输出大于等于a且小于等于b的能被3,5和7整除的数的个数。

#### 输入样例1:

在这里给出一组输入。例如：

```text
10  100
```

#### 输出样例1:

在这里给出相应的输出。例如：

```text
0
```

#### 输入样例2:

在这里给出一组输入。例如：

```text
1000  100000
```

#### 输出样例:

在这里给出相应的输出。例如：

```text
943
```

<div class="question-tags"><span class="question-tag">集合运算</span> <span class="question-tag">最小公倍数</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
a, b = input().split()
a = int(a)
b = int(b)
upto_b = set(range(105, b + 1, 105))
below_a = set(range(105, a, 105))
print(len(upto_b - below_a))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 3、5、7 两两互质，能同时被它们整除，等价于能被 3 × 5 × 7 = 105 整除。所以只需要统计区间 [a, b] 内 105 的倍数。

题目要求用集合实现。做法是：

- `upto_b`：所有不超过 b 的 105 的倍数。
- `below_a`：所有小于 a 的 105 的倍数。
- 两者的差集 `upto_b - below_a` 正好是 [a, b] 内的 105 的倍数，求它的元素个数。

**逐句解释代码：**

1. `a, b = input().split()`：样例中两个数之间有两个空格。`split()` 不带参数时，把连续的空白当作一个分隔符，所以仍然得到两个字符串。
2. `a = int(a)`、`b = int(b)`：转成整数。
3. `upto_b = set(range(105, b + 1, 105))`：`range` 从 105 开始，每次加 105，不超过 b。`range` 不包含终点，所以终点写 `b + 1`，b 本身是 105 的倍数时也能取到。
4. `below_a = set(range(105, a, 105))`：终点写 `a`，取到的都小于 a。
5. `print(len(upto_b - below_a))`：差集是“在 upto_b 里、不在 below_a 里”的元素，也就是大于等于 a 且小于等于 b 的那些倍数。

**用样例走一遍：**

| 样例 | upto_b | below_a | 差集元素个数 |
| --- | --- | --- | --- |
| 10 100 | 空集（105 > 100） | 空集 | 0 |
| 1000 100000 | 105, 210, ……, 99960，共 952 个 | 105, 210, ……, 945，共 9 个 | 943 |

两个样例的输出 `0`、`943` 都与样例一致。

**易错点：**

- 不要从 1 到 b 逐个判断 `x % 3 == 0 and x % 5 == 0 and x % 7 == 0`。b 最大是一千万，逐个判断要循环一千万次，在 PTA 上容易超时。只取 105 的倍数，最多约 9.5 万个。
- 不要把 `x % 105 == 0` 的数先全部放进集合再筛选，那样仍然是一千万次循环。
- 区间两端都包含。如果 `below_a` 的终点写成 `a + 1`，a 本身是 105 的倍数时就会被错误地减掉。

</div>

:::

::::


:::: question programming-9 | 7-9 求矩阵鞍点的个数

一个矩阵元素的“鞍点”是指该位置上的元素值在该行上最大、在该列上最小。

本题要求编写程序，求一个给定的n阶方阵的鞍点。

输入格式：  
输入第一行给出一个正整数n（1≤n≤6）。随后n行，每行给出n个整数，其间以空格分隔。

输出格式：  
鞍点的个数

输入样例1：

```text
4  
1 7 4 1  
4 8 3 6
1 6 1 2
0 7 8 9
```

输出样例1：

```text
1
```

输入样例2：

```text
2
1 7
4 1
```

输出样例2：

```text
0
```

输入样例3：

```text
3
4    7    8
1    3    3
2    3    1
```

输出样例3：

```text
2
```

<div class="question-tags"><span class="question-tag">二维列表</span> <span class="question-tag">集合交集</span> <span class="question-tag">元组</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
a = []
for i in range(n):
    row = [int(x) for x in input().split()]
    a.append(row)
rowset = set()
colset = set()
for i in range(n):
    maxa = max(a[i])
    for j in range(n):
        if a[i][j] == maxa:
            rowset.add((i, j))
for j in range(n):
    mina = min(a[k][j] for k in range(n))
    for k in range(n):
        if a[k][j] == mina:
            colset.add((k, j))
print(len(rowset & colset))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 采用讲义“求矩阵的鞍点”中的集合做法：

- 把每一行最大值所在的位置 `(行号, 列号)` 放进集合 `rowset`。
- 把每一列最小值所在的位置放进集合 `colset`。
- 鞍点要同时满足两个条件，所以它的位置在两个集合的交集里。交集的元素个数就是鞍点个数。

**逐句解释代码：**

1. `n = int(input())`：读入阶数。
2. 循环 n 次，每次 `[int(x) for x in input().split()]` 把一行切开并转成整数，追加到 `a`。`a` 就成了二维列表，`a[i][j]` 是第 i 行第 j 列。样例中有多个空格和行尾空格，`split()` 都能正确处理。
3. 第一个双重循环：`maxa = max(a[i])` 求第 i 行最大值，再找出这一行中所有等于 `maxa` 的位置，用 `rowset.add((i, j))` 加入集合。位置用元组表示，因为列表不能放进集合。
4. 第二个双重循环：`min(a[k][j] for k in range(n))` 求第 j 列最小值，所有等于它的位置加入 `colset`。
5. `print(len(rowset & colset))`：`&` 求交集，`len` 求元素个数。

**用样例 3 走一遍：**

矩阵为：

```text
4 7 8
1 3 3
2 3 1
```

| 步骤 | 结果 |
| --- | --- |
| 各行最大值 | 第 0 行 8；第 1 行 3（两个）；第 2 行 3 |
| rowset | (0, 2)、(1, 1)、(1, 2)、(2, 1) |
| 各列最小值 | 第 0 列 1；第 1 列 3（两个）；第 2 列 1 |
| colset | (1, 0)、(1, 1)、(2, 1)、(2, 2) |
| 交集 | (1, 1)、(2, 1) |

交集有 2 个元素，输出 `2`，与样例一致。样例 1 的交集只有 (2, 1)（值为 6），输出 `1`；样例 2 的交集为空，输出 `0`。

**易错点：**

- 最大值或最小值可能出现多次。如果只用 `index()` 记下第一个位置，样例 3 中第 1 行的 (1, 1) 就会漏掉，结果变成 1。
- 题目只问个数，所以输出 `len(...)`，不要输出位置。
- 位置要用元组 `(i, j)`，写成列表 `[i, j]` 放进集合会报 `TypeError: unhashable type: 'list'`。

</div>

:::

::::


:::: question programming-10 | 7-10 两数之和

给定一组整数，还有一个目标数，在给定这组整数中找到两个数字，使其和为目标数，如找到，解是唯一的。找不到则显示 "no answer"。输出的下标按从小到大排序。用一重循环加字典实现。

#### 输入格式:

在一行中给出这组数。  
在下一行输入目标数

#### 输出格式:

在一行中输出这两个数的下标，用一个空格分开。

#### 输入样例1:

在这里给出一组输入。例如：

```text
2,7,11,15
9
```

#### 输出样例1:

在这里给出相应的输出。例如：

```text
0 1
```

#### 输入样例2:

在这里给出一组输入。例如：

```text
3,6,9
10
```

#### 输出样例2:

在这里给出相应的输出。例如：

```text
no answer
```

<div class="question-tags"><span class="question-tag">字典查找</span> <span class="question-tag">两数之和</span> <span class="question-tag">循环的 else 子句</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
nums = [int(x) for x in input().split(',')]
target = int(input())
hm = {}
for i in range(len(nums)):
    if nums[i] in hm:
        print(hm[nums[i]], i)
        break
    hm[target - nums[i]] = i
else:
    print('no answer')
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 题目要求“一重循环加字典”，就是讲义“两数之和”的做法。字典 `hm` 记录“还需要哪个数 → 等它的数的下标”。

遍历到 `nums[i]` 时，如果它正好是某个数在等的那个数，就找到了答案；否则把“我需要 `target - nums[i]`”记进字典。

**逐句解释代码：**

1. `nums = [int(x) for x in input().split(',')]`：输入的数用逗号分隔，所以 `split(',')`，再逐个转成整数。
2. `target = int(input())`：读入目标数。
3. `hm = {}`：空字典。
4. `for i in range(len(nums)):`：只用一重循环，逐个下标处理。
5. `if nums[i] in hm:`：`in` 判断的是字典的键。成立说明前面下标为 `hm[nums[i]]` 的数正在等 `nums[i]`，两数之和等于 target。输出两个下标并 `break`。
6. `hm[target - nums[i]] = i`：没找到就登记：下标 i 的数需要 `target - nums[i]`。
7. `else: print('no answer')`：这是 `for` 循环的 `else`。循环被 `break` 打断时不执行；循环走完都没找到时才执行。

**为什么输出的下标一定从小到大：** 字典里存的是更早遍历到的下标，当前的 `i` 一定比它大。所以先输出 `hm[nums[i]]`、再输出 `i`，顺序就是从小到大，不需要再排序。

**用样例 1 走一遍（target = 9）：**

| i | nums[i] | 在 hm 里吗 | 之后的 hm |
| --- | --- | --- | --- |
| 0 | 2 | 否 | 7:0 |
| 1 | 7 | 是，hm[7] 是 0 | 输出 `0 1`，结束 |

样例 2（target = 10）：依次登记 7:0、4:1、1:2，3、6、9 都不在字典的键里。循环走完，执行 `else`，输出 `no answer`。

**易错点：**

- 先登记再判断（把第 5、6 步顺序颠倒）会出错。例如 target 为 6、`nums[i]` 为 3 时，会把同一个数用两次，输出 `i i`。
- `else` 要和 `for` 对齐，而不是和 `if` 对齐。和 `if` 对齐时，每个不匹配的数都会输出一次 `no answer`。
- 输入不是用空格分隔的，写 `split()` 会得到 `['2,7,11,15']` 一个元素，转整数时报错。

</div>

:::

::::


:::: question programming-11 | 7-11 字典合并

输入用字符串表示两个字典，输出合并后的字典。字典的键用一个字母或数字表示。注意：1和‘1’是不同的关键字！

#### 输入格式:

在第一行中输入第一个字典字符串；

在第二行中输入第二个字典字符串。

#### 输出格式:

在一行中输出合并的字典，输出按字典序。

"1" 的 ASCII 码为 49，大于 1，排序时 1 在前，"1" 在后。其它的字符同理。

#### 输入样例1:

在这里给出一组输入。例如：

```text
{1:3,2:5}
{1:5,3:7}

```

#### 输出样例1:

在这里给出相应的输出。例如：

```text
{1:8,2:5,3:7}

```

#### 输入样例2:

在这里给出一组输入。例如：

```text
{"1":3,1:4}
{"a":5,"1":6}

```

#### 输出样例2:

在这里给出相应的输出。例如：

```text
{1:4,"1":9,"a":5}

```

**鸣谢用户 卧龙几两钱 补充数据！**

<div class="question-tags"><span class="question-tag">字典合并</span> <span class="question-tag">字典 get 方法</span> <span class="question-tag">sorted 排序</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
d1 = eval(input())
d2 = eval(input())
merged = {}
for key in d1:
    merged[key] = merged.get(key, 0) + d1[key]
for key in d2:
    merged[key] = merged.get(key, 0) + d2[key]
int_keys = sorted(k for k in merged if type(k) == int)
str_keys = sorted(k for k in merged if type(k) == str)
parts = []
for k in int_keys:
    parts.append(str(k) + ':' + str(merged[k]))
for k in str_keys:
    parts.append('"' + k + '":' + str(merged[k]))
print('{' + ','.join(parts) + '}')
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 从样例 1 可以看出，“合并”的意思是**相同的键把值相加**（键 1 的值 3 + 5 = 8），不是用后一个字典的值覆盖。所以不能用 `{**d1, **d2}` 或 `update`，要用 `get` 逐个累加。

输出有两个要求：

- 按题目说明，整数键排在前面并从小到大排列，字符串键排在后面并按字典序排列。Python 不能直接比较整数和字符串，`sorted` 混合排序会报错，所以要把两类键分开排序。
- 输出格式没有空格，字符串键用双引号，和 `print(字典)` 的格式（有空格、用单引号）不同，要自己拼接。

**逐句解释代码：**

1. `d1 = eval(input())`、`d2 = eval(input())`：输入就是字典的写法，`eval` 直接把它变成字典。`{"1":3,1:4}` 中，`"1"` 是字符串键，`1` 是整数键，两者不同。
2. `merged = {}`：存放合并结果。
3. 两个循环分别遍历 `d1` 和 `d2` 的键，执行 `merged[key] = merged.get(key, 0) + 字典[key]`。键第一次出现时 `get` 返回 0，再次出现时就把值加上去。
4. `int_keys = sorted(k for k in merged if type(k) == int)`：挑出所有整数键并排序。
5. `str_keys = sorted(k for k in merged if type(k) == str)`：挑出所有字符串键，按字符编码排序。
6. 两个循环把每一项拼成字符串：整数键写成 `1:4`，字符串键前后加双引号写成 `"1":9`。
7. `print('{' + ','.join(parts) + '}')`：用逗号连接各项，两头加花括号。这里用字符串拼接，而不是 f-string，因为 f-string 中输出花括号要写两个花括号，不够直观。

**用样例 2 走一遍：**

| 步骤 | 结果 |
| --- | --- |
| d1 | `"1"` → 3，`1` → 4 |
| d2 | `"a"` → 5，`"1"` → 6 |
| merged | `"1"` → 9，`1` → 4，`"a"` → 5 |
| int_keys | `[1]` |
| str_keys | `['1', 'a']`（`'1'` 编码 49，小于 `'a'` 的 97） |
| parts | `1:4`、`"1":9`、`"a":5` |

输出 `{1:4,"1":9,"a":5}`，与样例一致。

**易错点：**

- 用 `{**d1, **d2}` 合并，键 1 的值会是 5 而不是 8。
- 直接 `sorted(merged)`，键里同时有整数和字符串时报 `TypeError: '<' not supported between instances of 'str' and 'int'`。
- 直接 `print(merged)` 会输出 `{1: 4, '1': 9, 'a': 5}`，空格和引号都与要求不符。
- 输入样例末尾有一个空行，代码只读两行，不受影响。

</div>

:::

::::


:::: question programming-12 | 7-12 显示数字出现次数

输入一个十进制正整数，转换成16进制数。再输入一个数(0,1,2,3,4,5,6,7,8,9,a,b,c,d,e,f）,统计这个数出现的次数。

#### 输入格式:

一行输入十进制正整数。  
另一行输入要统计的数。

#### 输出格式:

要统计的数出现的次数。

#### 输入样例1:

在这里给出一组输入。例如：

```text
84117512
8
```

#### 输出样例1:

在这里给出相应的输出。例如：

```text
3
```

#### 输入样例2:

在这里给出一组输入。例如：

```text
46883310
e
```

#### 输出样例2:

在这里给出相应的输出。例如：

```text
2
```

<div class="question-tags"><span class="question-tag">进制转换</span> <span class="question-tag">字符串 count 方法</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```python
n = int(input())
digit = input().strip().lower()
h = hex(n)[2:]
print(h.count(digit))
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

**思路：** 先用 `hex()` 把十进制数转成十六进制字符串，再用 `count()` 统计指定字符出现的次数。

**逐句解释代码：**

1. `n = int(input())`：读入十进制正整数。
2. `digit = input().strip().lower()`：读入要统计的字符。`strip()` 去掉可能多出的空格，`lower()` 把大写字母转成小写，因为 `hex()` 输出的字母都是小写。
3. `h = hex(n)[2:]`：`hex(84117512)` 的结果是字符串 `'0x5038808'`，开头的 `0x` 是十六进制的前缀。切片 `[2:]` 去掉前两个字符，得到 `'5038808'`。
4. `print(h.count(digit))`：统计并输出次数。

**用样例走一遍：**

| 输入 | `hex(n)` | 去掉前缀 | 统计的字符 | 次数 |
| --- | --- | --- | --- | --- |
| 84117512 | `0x5038808` | `5038808` | 8 | 3 |
| 46883310 | `0x2cb61ee` | `2cb61ee` | e | 2 |

两个样例都一致。

**易错点：**

- 不去掉 `0x` 前缀，统计 `0` 时会多算 1 次。前缀里的 `x` 也不是十六进制数字。
- 统计的是十六进制表示中的字符，不是原来十进制数中的字符。例如 84117512 的十进制里有 1 个 8，十六进制里有 3 个。
- 也可以用 `format(n, 'x')` 得到不带前缀的十六进制字符串，效果相同。

</div>

:::

::::

