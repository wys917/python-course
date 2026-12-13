---
title: 第三次上机小测
eyebrow: QUIZ 03
code: QUIZ 03
description: 集合、字典与函数，含题目、参考答案与解析。
questionGroups:
  - [判断题, judgment, 16]
  - [单选题, choice, 14]
  - [填空题, blank, 17]
  - [编程题, programming, 3]
---

<div class="editor-note">

本次小测共 **50 题**。各题按原卷顺序排列，保留原题号。遇到重复题号，可按目录中的顺序定位。

</div>

<h2 id="judgment" class="quiz-group">判断题<span>16 QUESTIONS</span></h2>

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

:::: question judgment-2 | 1-3 判断题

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

:::: question judgment-3 | 1-5 判断题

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

:::: question judgment-4 | 1-6 判断题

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

:::: question judgment-5 | 1-8 判断题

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

:::: question judgment-6 | 1-10 判断题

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

:::: question judgment-7 | 1-11 判断题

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

:::: question judgment-8 | 1-12 判断题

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

:::: question judgment-9 | 1-9 判断题

函数也是对象，下面程序可以正常运行吗？

```python
def func():
    print("11",end=" ")

print(id(func),type(func),func)
```

<div class="question-tags"><span class="question-tag">函数也是对象</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

T（正确）。

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

程序能正常运行。Python 中的数据都是对象，每个对象有编号（`id`）、类型（`type`）和值，函数也不例外。

注意最后一行写的是 `func`，没有括号，所以函数**没有被调用**，`print("11",end=" ")` 不会执行。这一行只是把函数对象本身交给 `id`、`type` 和 `print`：

- `id(func)`：函数对象的编号，是一个整数。
- `type(func)`：函数的类型，显示 `<class 'function'>`。
- `func`：函数本身，显示成 `<function func at 0x...>`。

实际运行的一次输出：

```text
4343410944 <class 'function'> <function func at 0x102e33100>
```

编号和 `0x` 后面的地址每次运行都可能不同，但程序不会报错。

**易错点：** 容易以为输出里会有 `11`。只有写成 `func()` 才会调用函数；`func` 是函数本身，`func()` 才是调用。

</div>

:::

::::

:::: question judgment-10 | 1-2 判断题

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

:::: question judgment-11 | 1-4 判断题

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

:::: question judgment-12 | 1-7 判断题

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

:::: question judgment-13 | 1-9 判断题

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

:::: question judgment-14 | 1-13 判断题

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

:::: question judgment-15 | 1-15 判断题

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

:::: question judgment-16 | 1-16 判断题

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

<h2 id="choice" class="quiz-group">单选题<span>14 QUESTIONS</span></h2>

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

:::: question choice-2 | 2-4 单选题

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

:::: question choice-3 | 2-5 单选题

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

:::: question choice-4 | 2-6 单选题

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

:::: question choice-5 | 2-7 单选题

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

:::: question choice-6 | 2-6 单选题

在Python中，对于函数定义代码的理解，正确的理解是________。

**A.** 必须存在形参

**B.** 必须存在return语句

**C.** 形参和return语句都是可有可无的

**D.** 形参和return语句要么都存在，要么都不存在

<div class="question-tags"><span class="question-tag">函数定义</span> <span class="question-tag">return</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

C

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

定义函数时，形参和 `return` 都可以没有，两者也互不相关。四种组合都合法：

| 有无形参 | 有无 return | 例子 |
| --- | --- | --- |
| 无 | 无 | `def hello(): print("hi")` |
| 无 | 有 | `def three(): return 3` |
| 有 | 无 | `def show(x): print(x)` |
| 有 | 有 | `def add(a, b): return a + b` |

没有 `return` 的函数执行完后自动返回 `None`。例如：

```python
def f():
    pass

print(f())  # 输出：None
```

所以选 C。

**易错点：** A、B、D 都把“常见写法”当成了“必须的写法”。函数体里连 `pass` 都可以只写一行，形参和 `return` 都不是必需的。

</div>

:::

::::

:::: question choice-7 | 2-7 单选题

在一个函数中如局部变量和全局变量同名，则_________________。

**A.** 局部变量屏蔽全局变量

**B.** 全局变量屏蔽局部变量

**C.** 全局变量和局部变量都不可用

**D.** 程序错误

<div class="question-tags"><span class="question-tag">局部变量</span> <span class="question-tag">全局变量</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

A

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

在函数里给一个名字赋值，这个名字就是局部变量。如果外面也有同名的全局变量，函数内部使用这个名字时，找到的是局部变量，全局变量被“挡住”了。这就叫局部变量屏蔽全局变量。

```python
x = 5
def g():
    x = 1      # 局部变量 x
    print(x)   # 输出：1

g()
print(x)       # 输出：5
```

函数里打印的是局部的 1；函数外的全局 `x` 没有被改动，仍是 5。两个 `x` 在不同的命名空间里，互不相干。所以选 A。

**易错点：** 同名不会报错，所以 D 不对。如果想在函数里修改全局变量，要先写 `global x` 声明，这时函数里就不再有局部的 `x` 了。

</div>

:::

::::

:::: question choice-8 | 2-8 单选题

area是tri模块中的一个函数，执行from tri import area 后，调用area函数应该使用____ 。

**A.** tri(area)

**B.** tri.area()

**C.** area()

**D.** tri()

<div class="question-tags"><span class="question-tag">模块导入</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

C

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`from 模块 import 函数` 只把这个函数的名字引入当前程序，调用时直接写函数名，不加模块名前缀。所以写 `area()`，选 C。

两种导入方式对照：

| 写法 | 调用方式 |
| --- | --- |
| `import tri` | `tri.area()` |
| `from tri import area` | `area()` |

验证时新建了一个只含 `area` 函数的 `tri.py`，执行 `from tri import area` 后，`area()` 能正常调用；而 `tri.area()` 报 `NameError: name 'tri' is not defined`。

**易错点：** B 是 `import tri` 的调用方式。`from tri import area` 没有引入 `tri` 这个名字，所以不能写 `tri.area()`。A 和 D 把模块当成函数来调用，也是错的。

</div>

:::

::::

:::: question choice-9 | 2-9 单选题

函数可以改变哪种数据类型的实参？

**A.** int

**B.** string

**C.** list

**D.** float

<div class="question-tags"><span class="question-tag">参数传递</span> <span class="question-tag">可变对象</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

C

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

形参得到的是实参所指向的那个对象，不是复制品。能不能改到实参，看这个对象能不能被原地修改：

- `int`、`string`（字符串）、`float` 都是不可变对象。函数里对形参做 `n += 1` 之类的操作，只是让形参指向一个新对象，实参不变。
- `list` 是可变对象。函数里用 `append` 等方法在原处修改，实参会跟着变。

```python
def k(a):
    a += 1

n = 1
k(n)
print(n)  # 输出：1，没变

def h(a):
    a.append(1)

L = []
h(L)
print(L)  # 输出：[1]，变了
```

所以选 C。

**易错点：** 即使实参是列表，函数里如果写 `a = [0]` 这样的重新赋值，实参也不会变。能影响实参的是“原地修改”，不是“重新赋值”。

</div>

:::

::::

:::: question choice-10 | 2-10 单选题

函数定义如下：

```python
def f1(a,b,c):
     print(a+b)
nums=(1,2,3)
f1(nums)
```

运行程序的输出是____。

**A.** 6

**B.** 3

**C.** 1

**D.** 语法错

<div class="question-tags"><span class="question-tag">位置参数</span> <span class="question-tag">拆包</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

D（最接近。实际报错为 `TypeError`，四个选项均不完全准确。）

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`f1` 需要 3 个位置参数 `a`、`b`、`c`。调用 `f1(nums)` 只传了**一个**实参，就是整个元组 `(1,2,3)`。它被交给 `a`，`b` 和 `c` 没有值，所以程序出错。实际运行的报错是：

```text
TypeError: f1() missing 2 required positional arguments: 'b' and 'c'
```

四个选项中只有 D 表示程序出错。

严格地说，这是运行时的 `TypeError`（参数个数不对），不是语法错误：程序的写法符合 Python 语法，执行到 `f1(nums)` 这一行才报错。

如果想把元组里的 3 个数分别传给 `a`、`b`、`c`，调用时要在实参前加 `*` 拆包：

```python
f1(*nums)  # 等于 f1(1, 2, 3)，输出：3
```

**易错点：** 选 B 的同学默认了元组会被自动拆开。不加 `*` 时，元组只算一个参数。

</div>

:::

::::

:::: question choice-11 | 2-11 单选题

下面程序的运行结果是什么？

```python
def fun(x1,x2,x3,**x4):  
    print(x1,x2,x3,x4)

fun(x1=1,x2=22,x3=333,x4=4444)
```

**A.** 1 22 333 4444

**B.** 1 22 333 (4444)

**C.** 1 22 333 [4444]

**D.** 1 22 333 {'x4': 4444}

<div class="question-tags"><span class="question-tag">**kwargs</span> <span class="question-tag">关键字参数</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

D

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

形参前加 `**`，会把多出来的关键字参数收集成一个**字典**，键是参数名（字符串），值是参数值。

调用时的 4 个关键字参数这样分配：

| 实参 | 交给谁 |
| --- | --- |
| `x1=1` | 形参 `x1` |
| `x2=22` | 形参 `x2` |
| `x3=333` | 形参 `x3` |
| `x4=4444` | 没有普通形参叫 `x4`，被 `**x4` 收集 |

所以 `x4` 是字典 `{'x4': 4444}`。实际运行输出：

```text
1 22 333 {'x4': 4444}
```

选 D。

**易错点：** 这里 `x4` 恰好既是 `**` 形参的名字，又是实参的名字，容易误以为 4444 直接交给了 `x4`（选 A）。`**x4` 只接收“没有对应普通形参的关键字参数”，并把它们装进字典。B 的圆括号是 `*args` 收集成元组的样子。

</div>

:::

::::

:::: question choice-12 | 2-2 单选题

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

:::: question choice-13 | 2-3 单选题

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

:::: question choice-14 | 2-8 单选题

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

<h2 id="blank" class="quiz-group">填空题<span>17 QUESTIONS</span></h2>

:::: question blank-1 | 4-3 填空题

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

:::: question blank-2 | 4-4 填空题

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

:::: question blank-3 | 4-5 填空题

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

:::: question blank-4 | 4-4 填空题

下面程序的运行结果是 _____  。

```python
def scope():
     n=4
     m=5
     print(m,n,end=' ')
n=5
t=8
scope()
print(n,t)
```

<div class="question-tags"><span class="question-tag">局部变量</span> <span class="question-tag">全局变量</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`5 4 5 8`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

函数里给 `n`、`m` 赋值，它们是局部变量。函数里的 `n` 和函数外的 `n` 是两个不同的变量。

按执行顺序走一遍：

1. `n=5`、`t=8`：定义全局变量。
2. 调用 `scope()`：局部 `n=4`、`m=5`。`print(m,n,end=' ')` 输出 `5 4`，结尾接一个空格，不换行。
3. 函数结束，局部变量消失。`print(n,t)` 用的是全局的 `n` 和 `t`，输出 `5 8`。

两次输出连在同一行：`5 4 5 8`。

**易错点：** 第二个 `print` 输出的 `n` 是全局的 5，不是函数里的 4。函数里给 `n` 赋值不会改动全局变量，除非先写 `global n`。

</div>

:::

::::

:::: question blank-5 | 4-5 填空题

下面程序的输出是什么?(字符串不要加引号） _____

```python
lst=[(1,"one"),(2,"two"),(3,"three"),(4,"four")]
lst.sort(key=lambda x:x[1])
print(lst[3][1][2])
```

<div class="question-tags"><span class="question-tag">lambda 作 key</span> <span class="question-tag">字符串比较</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`o`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`key=lambda x:x[1]` 表示按每个元组的第二个元素（英文单词）排序。字符串比较是逐个字符比，先比首字母：

| 单词 | 首字母 |
| --- | --- |
| `"four"` | f |
| `"one"` | o |
| `"three"` | t |
| `"two"` | t |

`three` 和 `two` 首字母相同，再比第二个字母：`h` 小于 `w`，所以 `three` 在前。

排序后：

```python
[(4, 'four'), (1, 'one'), (3, 'three'), (2, 'two')]
```

再逐层取下标：

1. `lst[3]`：第 4 个元素 `(2, 'two')`。
2. `lst[3][1]`：元组的第 2 个元素 `'two'`。
3. `lst[3][1][2]`：字符串 `'two'` 下标为 2 的字符 `'o'`。

输出 `o`。

**易错点：** 排序依据是单词的字母顺序，不是前面的数字。下标从 0 开始，`[2]` 是第 3 个字符。

</div>

:::

::::

:::: question blank-6 | 4-6 填空题

在Python中，函数是对象，可以像其他数据对象一样使用。下面程序的输出是 _____  。

```python
def func1():
    print("11",end=" ")

def func2():
    print("22",end=" ")

def func3():
    print("33",end=" ")

funclist=[func1,func2,func3]
for func in funclist:
    func()
```

<div class="question-tags"><span class="question-tag">函数也是对象</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```text
11 22 33 
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

函数也是对象，可以放进列表。`funclist` 里存的是 3 个函数本身（没有括号，没有调用）。

`for func in funclist` 每次让 `func` 指向其中一个函数，`func()` 才真正调用它：

| 第几轮 | `func` 指向 | 输出 |
| --- | --- | --- |
| 1 | `func1` | `11 ` |
| 2 | `func2` | `22 ` |
| 3 | `func3` | `33 ` |

每次输出后接一个空格，不换行，所以结果是 `11 22 33 `，末尾还有一个空格。填空时一般只写到 `33`。

**易错点：** 定义 `funclist` 时写的是 `func1` 而不是 `func1()`，这时什么都不会输出。函数在循环里执行 `func()` 时才被调用。

</div>

:::

::::

:::: question blank-7 | 4-7 填空题

下面程序的输出是 _____ 。

```python
def factorial(n):
    match n:
        case 0 | 1:
            return 1
        case _:
            return n * factorial(n - 1)
print(factorial(5))
```

<div class="question-tags"><span class="question-tag">递归</span> <span class="question-tag">阶乘</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`120`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

这是用递归求阶乘，`match` 语句（Python 3.10 起支持）在这里相当于 `if`/`else`：

- `case 0 | 1`：`n` 等于 0 或 1 时返回 1，这是递归的结束条件。
- `case _`：其他情况，返回 `n * factorial(n - 1)`。

展开计算：

```text
factorial(5) = 5 * factorial(4)
             = 5 * 4 * factorial(3)
             = 5 * 4 * 3 * factorial(2)
             = 5 * 4 * 3 * 2 * factorial(1)
             = 5 * 4 * 3 * 2 * 1
             = 120
```

输出 `120`。

**易错点：** `case 0 | 1` 中的 `|` 表示“或”，匹配 0 或 1，不是按位或运算。`case _` 匹配其他所有值。

</div>

:::

::::

:::: question blank-8 | 4-8 填空题

下面程序的运行结果是 _____ 。

```python
l=[1]
def scope1():
    l.append(6)  
    print(*l)
scope1()
```

<div class="question-tags"><span class="question-tag">全局变量</span> <span class="question-tag">拆包</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`1 6`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

函数里没有给 `l` 赋值，只是调用了 `l.append(6)`，所以这里的 `l` 就是全局变量 `l`，不需要写 `global`。

- `l.append(6)`：在原处修改全局列表，`l` 变成 `[1, 6]`。
- `print(*l)`：`*` 把列表拆开，等于 `print(1, 6)`，两个数用空格隔开。

输出 `1 6`。

**易错点：** 只有给变量重新赋值（如 `l = [0]`）才需要 `global`；调用 `append` 是原地修改，不算赋值。另外 `print(*l)` 输出的是 `1 6`，不是 `[1, 6]`。

</div>

:::

::::

:::: question blank-9 | 4-9 填空题

下 面程序的运行结果是 _____ 。

```python
a=10
def func():
    global a
    a=20
    print(a,end=' ')
func()
print(a)
```

<div class="question-tags"><span class="question-tag">global</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`20 20`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

`global a` 声明：函数里的 `a` 就是全局变量 `a`。所以 `a=20` 修改的是全局变量。

1. `a=10`：全局 `a` 为 10。
2. 调用 `func()`：全局 `a` 被改成 20，输出 `20`，后面接一个空格，不换行。
3. `print(a)`：全局 `a` 已经是 20，输出 `20`。

结果是 `20 20`。

**易错点：** 如果去掉 `global a`，函数里的 `a` 是局部变量，最后一行会输出 10，结果变成 `20 10`。

</div>

:::

::::

:::: question blank-10 | 4-10 填空题

下面程序的运行结果是 _____ 。

```python
b, c=2, 4
def g_func(d):
    global a
    a=d*c
g_func(b)
print(a)
```

<div class="question-tags"><span class="question-tag">global</span> <span class="question-tag">全局变量</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`8`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

1. `b, c=2, 4`：全局 `b` 为 2，`c` 为 4。
2. `g_func(b)`：形参 `d` 得到 2。函数里只读取 `c`，不需要声明，用的就是全局的 4。
3. `global a` 后执行 `a=d*c`，即 2 × 4 = 8。因为有 `global`，这个 `a` 是全局变量。函数调用前并没有全局 `a`，这次赋值就在全局创建了它。
4. `print(a)`：输出 `8`。

**易错点：** 如果没有 `global a`，`a` 只是函数里的局部变量，函数外的 `print(a)` 会报 `NameError`。

</div>

:::

::::

:::: question blank-11 | 4-11 填空题

下面程序的运行结果是 _____  。

```python
import math
def factors(x):
    y=int(math.sqrt(x))
    for i in range(2,y+1):
        if (x%i ==0):
            factors(x//i)
            break
        else:
            print(x,end=' ')
        return
factors(38)
```

<div class="question-tags"><span class="question-tag">递归</span> <span class="question-tag">break 和 return</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

```text
19 
```

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

注意缩进：`else` 和 `if` 对齐，是 `if` 的 `else`；`return` 在 `for` 循环体内，所以循环最多只走一轮（`i` 只取 2）。

调用过程：

| 调用 | `y` | `i=2` 时 | 结果 |
| --- | --- | --- | --- |
| `factors(38)` | 6 | 38 % 2 == 0，调用 `factors(19)` | 返回后执行 `break` |
| `factors(19)` | 4 | 19 % 2 != 0，走 `else` | 输出 `19 `，然后 `return` |

`factors(19)` 输出 `19` 后接一个空格并返回；回到 `factors(38)` 后执行 `break` 结束循环，不再输出。所以最终输出是 `19 `，末尾有一个空格，填空时写 `19`。

补充：这段代码看起来是想“输出 x 的质因数”，但由于 `return` 放在循环里，它只试了 2 这一个除数，所以 38 的因数 2 没有被输出。即使把 `else` 和 `return` 改为与 `for` 对齐（循环的 `else`），`factors(38)` 的输出仍然是 `19 `。

**易错点：** 容易答成 `2 19`。程序里没有打印 `i` 的语句，只在“`x` 除不尽 2”时打印 `x` 本身。

</div>

:::

::::

:::: question blank-12 | 4-12 填空题

下面程序的运行结果是 _____  。

```python
def ins_sort_rec(seq, i):
    if i == 0: return
    ins_sort_rec(seq, i - 1)
    j = i
    while j > 0 and seq[j - 1] > seq[j]:
        seq[j - 1], seq[j] = seq[j], seq[j - 1]
        j -= 1

seq = [3,-6,79,45,8,12,6,8]
ins_sort_rec(seq, len(seq)-1)
print(seq[5])
```

<div class="question-tags"><span class="question-tag">递归</span> <span class="question-tag">插入排序</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`12`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

这是递归写法的插入排序。`ins_sort_rec(seq, i)` 的作用是把 `seq[0]` 到 `seq[i]` 排成从小到大：

1. 先递归调用 `ins_sort_rec(seq, i - 1)`，把前 `i` 个元素排好。
2. 再把 `seq[i]` 不断和前一个元素比较，前一个更大就交换，直到它落到正确位置。

`i == 0` 时只有一个元素，本身就是有序的，直接返回。

调用 `ins_sort_rec(seq, len(seq)-1)` 会把整个列表排好序。列表是可变对象，函数在原处修改，函数外的 `seq` 也变了。排序后：

```python
[-6, 3, 6, 8, 8, 12, 45, 79]
```

`seq[5]` 是下标为 5 的元素（第 6 个），即 `12`。

**易错点：** 下标从 0 开始，`seq[5]` 是第 6 个数，不是第 5 个数 8。

</div>

:::

::::

:::: question blank-13 | 4-13 填空题

下面程序的运行结果是 _____  。

```python
def basic_lis(seq):
    l=[1]*len(seq)
    for cur ,val in enumerate(seq):           #enumerate返回元素的"索引和值"
        for pre in range(cur):
            if seq[pre]<val:
                l[cur]=max(l[cur],1+l[pre])
    return max(l)

L=[49, 64, 17, 100, 86, 66, 78, 68, 87, 96, 19, 99, 35]
print(basic_lis(L))
```

<div class="question-tags"><span class="question-tag">嵌套循环</span> <span class="question-tag">最长递增子序列</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`7`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

函数求的是“最长递增子序列”的长度：从列表中按原来的顺序挑出一些数（可以不连续），要求越来越大，最多能挑几个。

`l[cur]` 表示“以 `seq[cur]` 结尾的最长递增子序列的长度”，初值都是 1（只有它自己）。对每个位置 `cur`，检查它前面的每个位置 `pre`：如果 `seq[pre]` 比当前值小，当前值就能接在以 `seq[pre]` 结尾的序列后面，长度为 `1+l[pre]`，取最大的那个。

逐个位置算出 `l`：

| 下标 | 值 | `l` | 一条最长序列 |
| --- | --- | --- | --- |
| 0 | 49 | 1 | 49 |
| 1 | 64 | 2 | 49, 64 |
| 2 | 17 | 1 | 17 |
| 3 | 100 | 3 | 49, 64, 100 |
| 4 | 86 | 3 | 49, 64, 86 |
| 5 | 66 | 3 | 49, 64, 66 |
| 6 | 78 | 4 | 49, 64, 66, 78 |
| 7 | 68 | 4 | 49, 64, 66, 68 |
| 8 | 87 | 5 | 49, 64, 66, 78, 87 |
| 9 | 96 | 6 | 49, 64, 66, 78, 87, 96 |
| 10 | 19 | 2 | 17, 19 |
| 11 | 99 | 7 | 49, 64, 66, 78, 87, 96, 99 |
| 12 | 35 | 3 | 17, 19, 35 |

`max(l)` 是 7，输出 `7`。

**易错点：** 子序列不要求相邻，所以中间的 17、100、86、68、19 可以跳过。`enumerate(seq)` 每次给出一对“下标和值”，分别赋给 `cur` 和 `val`。

</div>

:::

::::

:::: question blank-14 | 4-14 填空题

下面程序是冒泡排序的实现,请填空(答案中不要有空格) _____ 。

```python
def bubble(List):
    for j in range(________,0,-1):
        for i in range(0,j):
            if List[i]>List[i+1]:List[i],List[i+1]=List[i+1],List[i]
    return List

testlist = [49, 38, 65, 97, 76, 13, 27, 49]
print( bubble(testlist))
```

<div class="question-tags"><span class="question-tag">冒泡排序</span> <span class="question-tag">range</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`len(List)-1`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

冒泡排序每一趟从头开始比较相邻的两个数，前面的大就交换。一趟走完，这一段中最大的数就“冒”到了末尾。

内层循环 `i` 取 0 到 `j-1`，比较的是 `List[i]` 和 `List[i+1]`，所以 `j` 是这一趟能比到的最后一个下标：

- 第一趟要比到列表最后一个元素，最后一个下标是 `len(List)-1`，所以 `j` 从 `len(List)-1` 开始。
- 每趟结束后末尾多一个排好的数，`j` 减 1（`range` 的步长是 -1）。
- `j` 到 1 为止（`range` 不包含终点 0）。

填 `len(List)-1`，运行输出：

```text
[13, 27, 38, 49, 49, 65, 76, 97]
```

**易错点：** 如果填 `len(List)`，第一趟 `i` 会取到 `len(List)-1`，`List[i+1]` 越界，报 `IndexError`。这道题的列表有 8 个数，填 `7` 也能得到正确结果，但函数就只适用于长度为 8 的列表，应填通用的 `len(List)-1`。

</div>

:::

::::

:::: question blank-15 | 4-15 填空题

下面程序是选择排序的实现,请填空(答案中不要有空格) _____ 。

```python
def selSort(nums):
    n = len(nums)
    for bottom in range(n-1):
        mi = bottom
        for i in range(_________, n):
            if nums[i] < nums[mi]:
                 mi = i
        nums[bottom], nums[mi] = nums[mi], nums[bottom]
    return nums

numbers = [49, 38, 65, 97, 76, 13, 27, 49]
print(selSort(numbers))
```

<div class="question-tags"><span class="question-tag">选择排序</span> <span class="question-tag">range</span></div>

::: answer

<div class="answer-section-label">参考答案 <span>ANSWER</span></div>

`bottom+1`

<div class="explanation">

<div class="section-label">解析 <span>EXPLANATION</span></div>

选择排序每一趟从还没排好的部分里找出最小的数，放到这部分的最前面：

- `bottom` 是这一趟要放最小数的位置。下标在 `bottom` 之前的数已经排好。
- 先假设 `nums[bottom]` 最小，记 `mi = bottom`。
- 再从 `bottom` 的**下一个位置**开始往后找，遇到更小的就更新 `mi`。
- 找完后交换 `nums[bottom]` 和 `nums[mi]`。

`nums[bottom]` 已经作为初始的最小值，不用再和自己比，所以内层从 `bottom+1` 开始。填 `bottom+1`，运行输出：

```text
[13, 27, 38, 49, 49, 65, 76, 97]
```

**易错点：** 填 `bottom` 程序结果也正确，只是多比较了一次自己和自己。从 0 开始则会把已经排好的数也算进来，结果错误。

</div>

:::

::::

:::: question blank-16 | 4-1 填空题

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

:::: question blank-17 | 4-2 填空题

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

<h2 id="programming" class="quiz-group">编程题<span>03 QUESTIONS</span></h2>

:::: question programming-1 | 7-2 图的字典表示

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
- 不要直接把输入行当字典用。`input()` 得到的是字符串，这里按题意用 `eval` 转换。

**输入提示**　`eval` 会执行表达式，仅适用于可信的题目输入。处理外部提供的字面量时可以用 `ast.literal_eval`。

</div>

:::

::::

:::: question programming-2 | 7-7 列表去重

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

**输入提示**　`eval` 会执行表达式，仅适用于可信的题目输入。处理外部提供的字面量时可以用 `ast.literal_eval`。

</div>

:::

::::

:::: question programming-3 | 7-9 求矩阵鞍点的个数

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

- 最大值或最小值可能出现多次。如果只用 `index()` 记下第一个位置，样例 3 中第 1 列的第二个最小值位于 (2, 1)，就会漏掉这个鞍点，结果变成 1。
- 题目只问个数，所以输出 `len(...)`，不要输出位置。
- 位置要用元组 `(i, j)`，写成列表 `[i, j]` 放进集合会报 `TypeError: unhashable type: 'list'`。

</div>

:::

::::
