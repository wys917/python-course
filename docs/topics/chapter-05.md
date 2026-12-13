---
title: 第5章 集合和字典
eyebrow: CHAPTER 05
chapter: true
code: 第5章
---

<div class="chapter-source">依据第5章课件（62 页）整理，补充了初学者需要的解释和往届题目中的易错点。</div>

## 5.1 集合

### 集合是什么

集合（set）是一种装数据的容器。它有两个特点：里面的元素不重复，元素之间没有先后顺序。

集合用花括号写，元素之间用逗号隔开，例如 `{1, 5, 7}`。

需要集合的场合主要有两类。一类是去掉重复的数据。另一类是快速判断“某个值有没有出现过”。

```python
fruit = {'apple', 'orange', 'apple', 'pear', 'orange'}
print(len(fruit))  # 输出：3
print(sorted(fruit))  # 输出：['apple', 'orange', 'pear']
```

运行过程：

1. 第 1 行写了 5 个元素，其中 `'apple'` 和 `'orange'` 各出现两次。
2. Python 建立集合时自动去掉重复值，只剩 3 个元素。
3. `len()` 求元素个数，得到 3。
4. 直接 `print(fruit)` 时，元素的排列顺序每次运行都可能不同。这里用 `sorted()` 把元素排好序再输出，结果才固定。

常见错误：以为集合会按写入顺序或从小到大保存。集合不记顺序，打印出来的顺序不能当作依据。

### 创建集合

创建集合有三种常用写法。

```python
a = {2, 3, 5}
b = set()
c = set([1, 3, 3, 5])
print(sorted(a))  # 输出：[2, 3, 5]
print(b)  # 输出：set()
print(sorted(c))  # 输出：[1, 3, 5]
print(sorted(set('123')))  # 输出：['1', '2', '3']
print(type({}))  # 输出：<class 'dict'>
```

逐行解释：

1. `a` 直接写成集合字面量。“字面量”就是在代码里直接写出来的值。
2. `b = set()` 建立一个空集合。
3. `set([1, 3, 3, 5])` 把列表转换成集合，重复的 3 被去掉。元组、字符串也可以这样转换。
4. `set('123')` 把字符串拆成单个字符，得到由 `'1'`、`'2'`、`'3'` 组成的集合。`list('123')` 和 `tuple('123')` 也会拆字符，但得到的是列表和元组。[作业 2-1](../assignments/homework-05.html#choice-1) 考的就是这一点。
5. 最后一行说明：`{}` 建立的是空字典，不是空集合。

常见错误：

- 想建空集合却写成 `s = {}`。这样得到的是字典，后面调用 `s.add(1)` 会报错。空集合只能写 `set()`，见[作业 2-2](../assignments/homework-05.html#choice-2)。

### 集合里能放什么

集合的元素必须是不可变的值，例如数字、字符串、元组。列表、字典、集合本身都可以被修改，所以不能放进集合。

这条规则的准确说法是：元素必须“可哈希”。可以先把“可哈希”理解成“值固定不变，Python 能据此快速定位它”。

```python
s = {1, 'a', (2, 3)}
print(len(s))  # 输出：3
t = {[1, 2]}  # 报错：TypeError: unhashable type: 'list'
```

`(2, 3)` 是元组，可以放进集合。`[1, 2]` 是列表，放进去就报错。报错信息里的 unhashable 就是“不可哈希”。

### 添加、删除和统计

集合常用的操作如下。表中的 `s` 是一个集合。

| 操作 | 作用 |
| --- | --- |
| `s.add(x)` | 加入元素 x，已有 x 时什么也不做 |
| `s.remove(x)` | 删除 x，x 不存在时报 `KeyError` |
| `s.discard(x)` | 删除 x，x 不存在时不报错 |
| `s.pop()` | 随便取出并删除一个元素 |
| `s.clear()` | 清空集合 |
| `len(s)`、`min(s)`、`max(s)`、`sum(s)` | 元素个数、最小值、最大值、总和 |

```python
s = {2, 3, 5, 7, 11}
s.add(13)
s.add(2)
s.discard(100)
s.remove(3)
print(sorted(s))  # 输出：[2, 5, 7, 11, 13]
print(len(s), min(s), max(s), sum(s))  # 输出：5 2 13 38
s.remove(100)  # 报错：KeyError: 100
```

运行过程：

1. `add(13)` 加入新元素 13。
2. `add(2)` 什么也不改变，因为 2 已经在集合里。
3. `discard(100)`：100 不在集合中，安静地跳过。
4. `remove(3)` 删掉 3。
5. 此时集合是 2、5、7、11、13，共 5 个，和为 38。
6. 最后一行 `remove(100)` 删除不存在的元素，报 `KeyError`。

常见错误：

- 用 `s.append(1)` 往集合里加元素。`append` 是“加到末尾”，只有列表这种有顺序的结构才有末尾。集合要用 `add`，见[作业 2-4](../assignments/homework-05.html#choice-4)。
- 求元素个数写成 `s.size()` 或 `s.count()`。Python 统一用 `len(s)`，见[作业 2-8](../assignments/homework-05.html#choice-8)。

集合没有顺序，所以不能用下标访问。`s[0]` 会报 `TypeError: 'set' object is not subscriptable`。[作业 2-5](../assignments/homework-05.html#choice-5) 问“`a[2]` 正确时，a 不可能是什么类型”，答案就是集合。列表、元组的 `a[2]` 取下标 2 的元素；字典的 `a[2]` 取键为 2 的值，也可能正确。

要逐个取出集合的元素，用 `for` 循环：

```python
s = {2, 3, 5}
total = 0
for x in s:
    total = total + x
print(total)  # 输出：10
```

循环会把每个元素各取一次，但取出的先后顺序不固定。这里只求和，顺序不影响结果。

### 判断元素、子集和相等

`in` 和 `not in` 判断某个值是否在集合中，结果是 `True` 或 `False`。

```python
s = {2, 3, 5, 7, 11}
print(5 in s)  # 输出：True
print(4 not in s)  # 输出：True
```

子集和超集是数学里的概念。如果 s1 的每个元素都在 s2 里，就说 s1 是 s2 的子集，s2 是 s1 的超集。

“真子集”指 s1 是 s2 的子集，而且 s2 至少多出一个 s1 没有的元素。也就是“是子集，但两者不相等”。“真超集”同理。

| 写法 | 结果为 True 的条件 |
| --- | --- |
| `s1.issubset(s2)` 或 `s1 <= s2` | s1 是 s2 的子集 |
| `s1 < s2` | s1 是 s2 的真子集 |
| `s2.issuperset(s1)` 或 `s2 >= s1` | s2 是 s1 的超集 |
| `s2 > s1` | s2 是 s1 的真超集 |
| `s1 == s2` | 两个集合元素完全相同 |
| `s1 != s2` | 两个集合元素不完全相同 |

```python
s1 = {2, 3, 5, 7}
s2 = {1, 2, 3, 4, 5, 6, 7}
print(s1.issubset(s2))  # 输出：True
print(s2.issuperset(s1))  # 输出：True
print(s1 < s2)  # 输出：True
print(s1 <= s1, s1 < s1)  # 输出：True False
print({2, 3, 5, 7} == {7, 5, 3, 2})  # 输出：True
```

倒数第二行说明：一个集合是它自己的子集，但不是它自己的真子集。最后一行说明：集合没有顺序，元素一样就相等。

常见错误：

- 把 `<` 当成“比较大小”。用在两个集合之间时，`<` 判断的是真子集关系，见[作业 2-3](../assignments/homework-05.html#choice-3)。
- 以为 `<` 比的是元素个数。`{5} < {1, 2}` 的结果是 `False`，因为 5 不在右边。比个数要写 `len(s1) < len(s2)`。

### 集合运算

集合可以做数学中的四种运算。设 `s1 = {2, 3, 5, 7, 11}`，`s2 = {2, 3, 4, 5, 6, 7}`。

| 运算 | 运算符 | 方法 | 含义 | 结果 |
| --- | --- | --- | --- | --- |
| 并集 | `s1 \| s2` | `s1.union(s2)` | 在任意一个集合中 | 2、3、4、5、6、7、11 |
| 交集 | `s1 & s2` | `s1.intersection(s2)` | 同时在两个集合中 | 2、3、5、7 |
| 差集 | `s1 - s2` | `s1.difference(s2)` | 在 s1 中但不在 s2 中 | 11 |
| 对称差 | `s1 ^ s2` | `s1.symmetric_difference(s2)` | 只在其中一个集合中 | 4、6、11 |

```python
s1 = {2, 3, 5, 7, 11}
s2 = {2, 3, 4, 5, 6, 7}
print(sorted(s1 | s2))  # 输出：[2, 3, 4, 5, 6, 7, 11]
print(sorted(s1 & s2))  # 输出：[2, 3, 5, 7]
print(sorted(s1 - s2))  # 输出：[11]
print(sorted(s2 - s1))  # 输出：[4, 6]
print(sorted(s1 ^ s2))  # 输出：[4, 6, 11]
```

这些运算都生成新集合，原来的 s1、s2 不变。

常见错误：

- 以为差集两边可以交换。`s1 - s2` 和 `s2 - s1` 结果不同。
- 用 `+` 合并两个集合。集合不支持 `+`，要用 `|`。

### 例：用差集解题

题目里出现“在 A 里但不在 B 里”，就可以想到差集 `A - B`。

[作业 7-4](../assignments/homework-05.html#programming-4) 求第二小队中没有得票的队员。得票名单从输入切出来，是字符串。下面用一组较短的票试一下：

```python
votes = set('1,9,7,9,1'.split(','))
team2 = {'6', '7', '8', '9', '10'}
print(sorted(team2 - votes))  # 输出：['10', '6', '8']
print(sorted(team2 - votes, key=int))  # 输出：['6', '8', '10']
print(sorted({6, 7, 8, 9, 10} - votes))  # 输出：[6, 7, 8, 9, 10]
```

运行过程：

1. `split(',')` 按逗号切开，`set()` 去掉重复的票。`votes` 里是 `'1'`、`'7'`、`'9'`。
2. `team2 - votes` 留下第二小队中没得票的 `'6'`、`'8'`、`'10'`。
3. 字符串按字符逐个比较，`'1'` 小于 `'6'`，所以 `'10'` 排在最前面。加上 `key=int` 后按数值排序，顺序才对。
4. 最后一行把第二小队写成整数。整数 6 和字符串 `'6'` 不相等，两个集合没有共同元素，差集就是整个第二小队。

[作业 7-8](../assignments/homework-05.html#programming-8) 求区间 [a, b] 内能同时被 3、5、7 整除的数的个数，b 最大是一千万。

3、5、7 两两互质，能同时被它们整除，就是能被 3 × 5 × 7 = 105 整除。所以只需要 105 的倍数。“[a, b] 内的倍数”等于“不超过 b 的倍数”减去“小于 a 的倍数”，正好是差集。

```python
a, b = 200, 1000
upto_b = set(range(105, b + 1, 105))
below_a = set(range(105, a, 105))
print(sorted(upto_b))  # 输出：[105, 210, 315, 420, 525, 630, 735, 840, 945]
print(sorted(below_a))  # 输出：[105]
print(len(upto_b - below_a))  # 输出：8
```

`range(105, b + 1, 105)` 从 105 开始，每次加 105。终点写 `b + 1`，b 本身是 105 的倍数时也能取到。`below_a` 的终点写 `a`，取到的都小于 a，所以 a 本身不会被减掉。

常见错误：

- 从 1 到 b 逐个判断 `x % 3 == 0 and x % 5 == 0 and x % 7 == 0`。b 为一千万时要循环一千万次，在 PTA 上容易超时。只生成 105 的倍数，最多约 9.5 万个。

### 例：筛法求素数

素数是只能被 1 和自身整除的、大于 1 的整数。筛法的思路是：先把 2 到 m 全部当作候选，再把每个素数的倍数“筛掉”，剩下的就是素数。

```python
import math
m = int(input())
primes = set(range(2, m + 1))
for i in range(2, int(math.sqrt(m)) + 1):
    if i in primes:
        primes = primes - set(range(i * i, m + 1, i))
print(sorted(primes))
```

示例输入：

```text
30
```

输出：

```text
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
```

用 m = 30 走一遍：

1. `primes` 一开始是 2 到 30 的全部整数。
2. 30 的平方根约为 5.48，取整后是 5，所以 i 只取 2、3、4、5。
3. i = 2：2 还在集合里，减去集合 4、6、8、…、30。
4. i = 3：减去 9、12、15、…、30。
5. i = 4：4 已经被筛掉，跳过。
6. i = 5：减去 25、30。
7. 剩下的就是 30 以内的素数。

两个细节：

- 倍数从 `i * i` 开始，不从 `i * 2` 开始。比 `i * i` 小的倍数，例如 `i * 2`、`i * 3`，已经在处理 2、3 时筛掉了。从 `i * 2` 开始结果也对，只是多做了重复工作。
- i 只需要取到 m 的平方根。一个合数一定有一个不超过它平方根的因子，所以早已被筛掉。

### 例：列表去重并保持原有顺序

`list(set(lst))` 能去重，但集合不记顺序，得到的列表顺序是乱的。课件给出了用 `sort` 恢复原顺序的方法。

```python
mailto = ['cc', 'bbbb', 'afa', 'sss', 'bbbb', 'cc', 'shafa']
addr_to = list(set(mailto))
addr_to.sort(key=mailto.index)
print(addr_to)  # 输出：['cc', 'bbbb', 'afa', 'sss', 'shafa']
```

运行过程：

1. `list(set(mailto))` 去掉重复，此时顺序不确定。
2. `mailto.index` 是一个函数，`mailto.index('afa')` 返回 `'afa'` 在原列表中第一次出现的下标 2。
3. `sort(key=mailto.index)` 表示“按每个元素在原列表中第一次出现的位置排序”。
4. 排序后就恢复了第一次出现的顺序。

更常用的做法是一边遍历一边用集合记录“见过的值”。第3章[作业 7-6](../assignments/homework-03.html#programming-6)“输出10个不重复的英文字母”就是这种写法。

```python
seen = set()
result = []
for value in [3, 1, 3, 2, 1]:
    if value not in seen:
        seen.add(value)
        result.append(value)
print(result)  # 输出：[3, 1, 2]
```

集合 `seen` 负责查重，列表 `result` 负责按顺序保存。

[作业 7-7](../assignments/homework-05.html#programming-7) 要求“去掉重复的数字，按原来次序输出”，用的就是这种写法。区别有两点：输入是 `[4,7,5,6,8,6,9,5]` 这样的列表写法，要先用 `eval` 变成列表；输出要用空格连成一行，所以存进 `result` 前先 `str(x)`，才能用 `join` 拼接。

常见错误：

- 直接输出 `list(set(lst))`，以为顺序和原来一样。
- 题目要求“不区分大小写”时，忘了统一大小写。正确做法是把 `c.lower()` 放进集合查重，输出时仍用原字符 `c`。
- 判断两个字符串是否由相同字母组成（变位词）时，比较 `set(a) == set(b)`。集合会丢掉重复次数，`'aab'` 和 `'abb'` 的集合相同。应比较 `sorted(a) == sorted(b)`。

### 例：生成幂集

一个集合的所有子集组成的集合，叫它的幂集。`{1, 2, 3}` 有 8 个子集：空集、`{1}`、`{2}`、`{3}`、`{1, 2}`、`{1, 3}`、`{2, 3}`、`{1, 2, 3}`。

普通集合不能作为另一个集合的元素，所以课件用列表装这些子集。

```python
s = [1, 2, 3]
ps = [set()]
for x in s:
    for item in ps:
        ps = ps + [{x} | item]
for item in ps:
    print(sorted(item))
```

输出：

```text
[]
[1]
[2]
[1, 2]
[3]
[1, 3]
[2, 3]
[1, 2, 3]
```

运行过程：每取一个新元素 x，就把已有的每个子集加上 x，作为新子集补进列表。

| 取出的 x | 新生成的子集 | 此时 ps 中的子集个数 |
| --- | --- | --- |
| 开始 | 空集 | 1 |
| 1 | `{1}` | 2 |
| 2 | `{2}`、`{1, 2}` | 4 |
| 3 | `{3}`、`{1, 3}`、`{2, 3}`、`{1, 2, 3}` | 8 |

内层 `for item in ps` 开始时就固定了要遍历的列表。循环中 `ps = ps + [...]` 让 ps 指向一个新列表，不影响正在遍历的旧列表，所以循环不会无限进行下去。课件中 s 写成集合 `{1, 2, 3}`，这里改成列表，是为了让取元素的顺序固定。每个子集输出前用 `sorted()` 排序，也是为了输出固定。

## 5.2 字典

### 字典是什么

字典（dict）也是一种容器。它保存的是一对一对的数据：用一个“键”找到对应的“值”。一个键和它的值合起来叫一个“条目”。

例如用学号查姓名：学号是键，姓名是值。列表只能用 0、1、2 这样的整数下标找数据。字典可以用字符串等作为“下标”，更适合“按名字查东西”。

```python
name = {'2050921018': '詹延峰', '2050921036': '李小鹏'}
print(name['2050921036'])  # 输出：李小鹏
print(len(name))  # 输出：2
```

`name` 有两个条目。冒号左边是键，右边是值。`name['2050921036']` 用键取出对应的值。

### 创建字典

```python
fac1 = {'math': '0001', 'python': '0002', 'c': '0003'}
fac2 = dict([('math', '0001'), ('python', '0002'), ('c', '0003')])
fac3 = dict(math='0001', python='0002', c='0003')
print(fac1 == fac2 == fac3)  # 输出：True
print(fac3)  # 输出：{'math': '0001', 'python': '0002', 'c': '0003'}
print({}, dict())  # 输出：{} {}
```

三种写法得到同一个字典：

1. 花括号里直接写“键: 值”。
2. 把由二元元组组成的列表交给 `dict()`。每个元组的第 1 项当键，第 2 项当值。
3. 用 `dict(键=值, ...)` 的形式。
4. 空字典可以写成 `{}`，也可以写成 `dict()`。

常见错误：第 3 种写法中，等号左边必须是合法的变量名，而且会自动变成字符串键。`dict(1math='0001')` 是语法错误，因为变量名不能以数字开头。

第 3 种写法的值可以是任何类型，例如一个二维列表：

```python
cells = dict(values=[[1, 2, 3], [4, 5, 6]])
print(list(cells.keys()))  # 输出：['values']
print(cells['values'][1])  # 输出：[4, 5, 6]
print(cells['values'][1][0])  # 输出：4
```

`cells` 只有一个条目，键是字符串 `'values'`。`cells['values'][1][0]` 从左往右一层层取：先取出二维列表，再取下标 1 的那一行，最后取这一行下标 0 的数。下标从 0 开始，`[1]` 是第二行。[作业 4-4](../assignments/homework-05.html#blank-4) 就是这样取值的。

### 键和值的要求

键有两条规则：

- 键不能重复。同一个键赋值两次，后一次覆盖前一次。
- 键必须是不可变的值，例如数字、字符串、元组。列表、字典、集合不能当键。规则和集合的元素相同，也就是要“可哈希”。

值没有限制，任何类型都可以，包括列表和字典。

```python
d = {'a': 1, 'b': 2, 'a': 3}
print(d)  # 输出：{'a': 3, 'b': 2}
d2 = {(3, 1): 3, (3, 2): 6}
print(d2[(3, 2)])  # 输出：6
d3 = {[1, 2]: 'x'}  # 报错：TypeError: unhashable type: 'list'
```

第 1 行的键 `'a'` 写了两次，最后保留的是 3。第 3 行用元组当键，可以。第 5 行用列表当键，报错。

### 字典推导式

列表推导式用一行代码生成列表。字典推导式用同样的方法生成字典，写法是：

```text
{键表达式: 值表达式 for 变量 in 可迭代对象}
```

和列表推导式相比，有两处不同：外面用花括号，里面写成“键: 值”。

```python
print([x * x for x in range(5)])  # 输出：[0, 1, 4, 9, 16]
squares = {x: x * x for x in range(5)}
print(squares)  # 输出：{0: 0, 1: 1, 2: 4, 3: 9, 4: 16}
print(squares[3])  # 输出：9
lens = {w: len(w) for w in 'to be or not'.split()}
print(lens)  # 输出：{'to': 2, 'be': 2, 'or': 2, 'not': 3}
```

运行过程：

1. 第 1 行是列表推导式，x 依次取 0 到 4，得到 5 个平方数组成的列表。
2. 第 2 行是字典推导式。x 每取一个值，就放入一个条目：键是 x，值是 `x * x`。
3. `squares[3]` 取键为 3 的值，得到 9。这里的 3 是键，不是位置。
4. 最后一个推导式先用 `split()` 把字符串切成单词，再让每个单词当键、单词长度当值。

[作业 4-1](../assignments/homework-05.html#blank-1) 和[作业 4-2](../assignments/homework-05.html#blank-2) 的写法和这里的 `squares`、`lens` 相同，只是范围和字符串不一样。

字典推导式也遵守“键不能重复”的规则。同一个键放入两次，后放入的值覆盖先放入的值。

```python
first = {len(w): w for w in ['a', 'bb', 'cc']}
print(first)  # 输出：{1: 'a', 2: 'cc'}
```

`'bb'` 和 `'cc'` 的长度都是 2。先放入 `2: 'bb'`，再放入 `2: 'cc'` 时，键 2 已存在，值被改成 `'cc'`。

[作业 4-3](../assignments/homework-05.html#blank-3) 的推导式有两层 `for`，下面用相同结构的例子逐步讲解：

```python
a = {'name': 'Li', 'age': 18}
b = {'city': 'Hangzhou', 'age': 19}
c = {k: v for d in [a, b] for k, v in d.items()}
print(c)  # 输出：{'name': 'Li', 'age': 19, 'city': 'Hangzhou'}
```

两层 `for` 从左往右读，左边是外层，右边是内层。它等价于下面的嵌套循环：

```python
c = {}
for d in [a, b]:
    for k, v in d.items():
        c[k] = v
```

逐步看 c 的变化：

| 放入的条目 | 来自 | 操作 | `'age'` 的值 |
| --- | --- | --- | --- |
| `'name': 'Li'` | a | 新增 | 还没有 |
| `'age': 18` | a | 新增 | 18 |
| `'city': 'Hangzhou'` | b | 新增 | 18 |
| `'age': 19` | b | 键已存在，改值 | 19 |

结果中 `'age'` 的值是 19，来自后放入的 b。它的位置仍是第一次放入时的位置，所以排在 `'city'` 前面。

常见错误：

- 以为两个字典都有的键会保留先出现的值。字典推导式按顺序逐个放入条目，后放入的值覆盖先放入的值。
- 把字典推导式和列表推导式弄混。[作业 4-5](../assignments/homework-05.html#blank-5) 外层是方括号，结果是列表，只是列表的每个元素是字典。看最外面的括号就能分清。

### 访问、修改、增加和删除条目

用 `字典[键]` 读取值。对 `字典[键]` 赋值时，键已存在就修改，键不存在就新增。

```python
score = {'张三': 78, '李四': 92}
print(score['张三'])  # 输出：78
score['李四'] = 89
score['王五'] = 100
print(score)  # 输出：{'张三': 78, '李四': 89, '王五': 100}
del score['张三']
print(score)  # 输出：{'李四': 89, '王五': 100}
print(score['赵六'])  # 报错：KeyError: '赵六'
```

逐行解释：

1. `score['李四'] = 89`：键 `'李四'` 已存在，值从 92 改为 89。
2. `score['王五'] = 100`：键 `'王五'` 不存在，新增一个条目。
3. `del score['张三']` 删除这个条目。删除不存在的键同样报 `KeyError`。
4. 读取不存在的键 `'赵六'`，报 `KeyError`。

删除字典条目用 `del 字典[键]`，或用后面讲到的 `d.pop(键)`，见[作业 2-7](../assignments/homework-05.html#choice-7)。

```python
d = {'a': 1, 'b': 2}
del d['a']
print(d)  # 输出：{'b': 2}
d.remove('b')  # 报错：AttributeError: 'dict' object has no attribute 'remove'
```

常见错误：

- 用 `remove` 删除字典条目。`remove` 是列表和集合的方法，字典没有，所以最后一行报错。

从 Python 3.7 开始，字典会记住条目加入的先后顺序，打印和遍历都按这个顺序。字典不会自动按键排序。

### 遍历、长度、判断和比较

```python
score = {'张三': 78, '李四': 92, '王五': 89}
for name in score:
    print(name + ':' + str(score[name]))
print(len(score))
print('李四' in score)
print(92 in score)
print(score == {'王五': 89, '张三': 78, '李四': 92})
```

输出：

```text
张三:78
李四:92
王五:89
3
True
False
True
```

要点：

1. `for name in score` 取出的是键，不是值。要用 `score[name]` 再取值。
2. `len()` 得到条目个数。
3. `in` 只检查键。`92` 是值，不是键，所以 `92 in score` 是 `False`。判断键是否在字典中就用 `in`，见[作业 2-6](../assignments/homework-05.html#choice-6)。
4. `==` 比较两个字典的键和值是否全部相同，与条目顺序无关。

常见错误：

- 写 `print(name + ':' + score[name])`。字符串不能和整数直接相加，要先用 `str()` 转换。
- 想判断某个值在不在字典里，却写 `值 in 字典`。应写 `值 in 字典.values()`。

### 合并字典

`{**d1, **d2}` 把两个字典合成一个新字典。`**` 在这里的作用是“拆包”，即把字典里的条目全部取出来。两个字典有相同的键时，后一个字典的值覆盖前一个。

```python
name1 = {'2050921018': '詹延峰', '2050921036': '李小鹏'}
name2 = {'2050151003': '韩平医', '2050921036': '李大鹏'}
print({**name1, **name2})
```

输出：

```text
{'2050921018': '詹延峰', '2050921036': '李大鹏', '2050151003': '韩平医'}
```

键 `'2050921036'` 两边都有，结果取后面 name2 的 `'李大鹏'`。它的位置仍是第一次出现时的位置。

`d1.update(d2)` 也能合并，区别是它直接修改 d1，不生成新字典。

有些题目说的“合并”不是覆盖。[作业 7-11](../assignments/homework-05.html#programming-11) 从样例看，同名键要把两个值相加。这时不能用 `{**d1, **d2}` 或 `update`，要用 `get` 逐个累加：

```python
d1 = {'b': 2, 1: 3}
d2 = {1: 5, 'a': 4}
print({**d1, **d2})  # 输出：{'b': 2, 1: 5, 'a': 4}
merged = {}
for d in [d1, d2]:
    for key in d:
        merged[key] = merged.get(key, 0) + d[key]
print(merged)  # 输出：{'b': 2, 1: 8, 'a': 4}
int_keys = sorted(k for k in merged if type(k) == int)
str_keys = sorted(k for k in merged if type(k) == str)
print(int_keys + str_keys)  # 输出：[1, 'a', 'b']
print(sorted(merged))  # 报错：TypeError: '<' not supported between instances of 'int' and 'str'
```

运行过程：

1. `{**d1, **d2}` 中键 1 的值是 5，3 被覆盖了，不是题目要的 8。
2. 两层循环把 d1、d2 的每个条目逐个加进 merged。键第一次出现时 `get` 返回 0，再次出现时把值加上去，键 1 得到 3 + 5 = 8。
3. 这个字典里既有整数键，又有字符串键。Python 不能比较整数和字符串的大小，直接 `sorted(merged)` 报 `TypeError`。
4. 所以先用 `type(k) == int` 和 `type(k) == str` 把两类键分开，各自排序，再把整数键放在前面。

常见错误：

- 以为 `1` 和 `'1'` 是同一个键。一个是整数，一个是字符串，在字典里是两个不同的键。
- 键里混有整数和字符串时直接排序。要分开排序后再拼起来。

### 常用字典方法

| 方法 | 作用 |
| --- | --- |
| `d.get(key)` | 取 key 对应的值，key 不存在时返回 `None` |
| `d.get(key, default)` | 取 key 对应的值，key 不存在时返回 default |
| `d.keys()` | 所有键 |
| `d.values()` | 所有值 |
| `d.items()` | 所有“(键, 值)”二元组 |
| `d.pop(key)` | 删除 key 并返回它的值 |
| `d.update(d2)` | 把 d2 的条目加入 d，相同的键用 d2 的值覆盖 |
| `d.clear()` | 清空字典 |

`get()` 和 `[]` 的区别只在键不存在的时候：`[]` 报 `KeyError`，`get()` 返回默认值。

```python
score = {'张三': 78, '李四': 92, '王五': 92}
print(score.get('张三', 0))  # 输出：78
print(score.get('赵六', 0))  # 输出：0
print(score.get('赵六'))  # 输出：None
print(list(score.keys()))  # 输出：['张三', '李四', '王五']
print(list(score.values()))  # 输出：[78, 92, 92]
print(list(score.items()))  # 输出：[('张三', 78), ('李四', 92), ('王五', 92)]
print(score.pop('李四'))  # 输出：92
print(score)  # 输出：{'张三': 78, '王五': 92}
```

`keys()`、`values()`、`items()` 返回的不是列表，而是一种跟随字典变化的“视图”。需要列表时用 `list()` 转换。键不会重复，值可能重复，例如上面两个 92。

遍历字典时最方便的是 `items()`，每次同时拿到键和值：

```python
score = {'张三': 78, '李四': 92}
for key, value in score.items():
    print(key + ':' + str(value))
```

输出：

```text
张三:78
李四:92
```

`items()` 的每个元素是 `('张三', 78)` 这样的二元组。`for key, value in ...` 把二元组拆成两个变量。

常见错误：遍历字典的同时删除或增加条目，会报 `RuntimeError`。需要删除时，先把要删的键收集到列表，循环结束后再删。

### 用字典计数

统计“每个东西出现几次”是字典最常见的用途，往届期末题“外卖搭配推荐”“选课推荐”考的都是它。键是被统计的东西，值是次数。

```python
s = 'banana'
count = {}
for c in s:
    count[c] = count.get(c, 0) + 1
print(count)  # 输出：{'b': 1, 'a': 3, 'n': 2}
```

用 `'banana'` 走一遍：

| 读到的字符 | `count.get(c, 0)` | 更新后的 count |
| --- | --- | --- |
| b | 0 | b:1 |
| a | 0 | b:1, a:1 |
| n | 0 | b:1, a:1, n:1 |
| a | 1 | b:1, a:2, n:1 |
| n | 1 | b:1, a:2, n:2 |
| a | 2 | b:1, a:3, n:2 |

关键是 `count.get(c, 0)`：字符第一次出现时字典里还没有它，`get` 返回 0，加 1 后存进去。

常见错误：写成 `count[c] = count[c] + 1`。第一次遇到某个字符时，`count[c]` 不存在，报 `KeyError`。

只统计一个指定字符时，不必建字典。字符串自带 `count` 方法，`s.count(c)` 直接返回 c 出现的次数。[作业 7-5](../assignments/homework-05.html#programming-5) 和[作业 7-12](../assignments/homework-05.html#programming-12) 用的都是它。

### 例：计数后按键排序输出

[作业 7-6](../assignments/homework-05.html#programming-6) 统计每个工龄有几名员工，要求按工龄从小到大输出。计数部分和上面一样，难点在输出顺序。

先看一个错误写法。输入切出来的工龄是字符串，直接拿来当键：

```python
ages = '3 12 3 0 12 3'.split()
count = {}
for age in ages:
    count[age] = count.get(age, 0) + 1
print(count)  # 输出：{'3': 3, '12': 2, '0': 1}
print(sorted(count))  # 输出：['0', '12', '3']
```

这里有两个问题：

1. 字典按插入顺序保存键。`'3'` 最先出现，就排在最前面。直接遍历 `count` 输出，顺序不是工龄大小的顺序。
2. `sorted(count)` 对键排序，但键是字符串。字符串按字符逐个比较，`'1'` 小于 `'3'`，所以 `'12'` 排在 `'3'` 前面。

改正的办法是先把工龄转成整数，再作键：

```python
ages = '3 12 3 0 12 3'.split()
count = {}
for age in ages:
    age = int(age)
    count[age] = count.get(age, 0) + 1
for age in sorted(count):
    print(f'{age}:{count[age]}')
```

输出：

```text
0:1
3:3
12:2
```

`sorted(count)` 得到按数值排好的键 0、3、12，再按这个顺序取出人数。没出现过的工龄不会成为键，所以人数为 0 的工龄自然不会输出。

常见错误：

- 以为字典会自动按键排序。字典只记插入顺序，要按键的大小输出必须用 `sorted`。
- 用字符串数字作键再排序，`'10'` 会排在 `'2'` 前面。要先用 `int()` 转换。

如果事先知道要统计哪几个字符，可以先把它们的次数都设成 0。课件用了前面讲过的字典推导式：

```python
count = {ch: 0 for ch in 'abc'}
for ch in 'abcabxa':
    if ch in count:
        count[ch] = count[ch] + 1
print(count)  # 输出：{'a': 3, 'b': 2, 'c': 1}
```

统计完以后，往往还要找次数最多的项。并列时要全部找出，再排序输出：

```python
count = {'可乐': 2, '炸鸡': 3, '汉堡': 3}
best = max(count.values())
names = sorted(name for name in count if count[name] == best)
print(' '.join(names))  # 输出：汉堡 炸鸡
```

`max(count.values())` 求最大次数 3。再找出次数等于 3 的所有键，用 `sorted()` 排序。中文字符串按字符编码排序，`'汉'` 排在 `'炸'` 前面。

### 例：用字典代替分支语句

输入 1 到 7，输出星期的英文缩写。用 `if-elif` 要写 7 个分支。用字典只要查一次表。

```python
days = {1: 'Mon', 2: 'Tue', 3: 'Wed', 4: 'Thu', 5: 'Fri', 6: 'Sat', 7: 'Sun'}
num = int(input())
print(days[num])
```

示例输入：

```text
3
```

输出：

```text
Wed
```

注意键是整数 3，所以要先用 `int()` 把输入转成整数。如果直接用 `input()` 得到的字符串 `'3'` 去查，会报 `KeyError`。课件中的“猜姓氏”程序也是这个思路，只是键用了 `'000001'` 这样的字符串，所以不用转换。这个程序就是[作业 7-1](../assignments/homework-05.html#programming-1) 的做法。

[作业 7-3](../assignments/homework-05.html#programming-3) 用字典做四则运算：键是运算符，值是运算结果。这里有一个陷阱。建字典时，花括号里的每个值都会先算出来，不管后面查的是哪个键。

```python
a, b = 5.0, 0.0
results = {'+': a + b, '-': a - b, '*': a * b, '/': a / b}  # 报错：ZeroDivisionError: float division by zero
```

用户要做的是加法 5 + 0，可是建字典时也算了 `5.0 / 0.0`，程序直接报错。

所以除数为 0 要先判断。除法不放进花括号里，b 不为 0 时再单独加入：

```python
a, b = 5.0, 0.0
results = {'+': a + b, '-': a - b, '*': a * b}
if b != 0:
    results['/'] = a / b
print(results['+'])  # 输出：5.0
print('/' in results)  # 输出：False
```

b 为 0 时字典里没有 `'/'` 这个键。作业中，运算符是 `'/'` 且 b 为 0 的情况在建字典之前就单独输出 `divided by zero`，不会去查这个键。

常见错误：

- 把 `a / b` 直接写进字典。即使运算符不是除法，只要 b 为 0，建字典时就会报 `ZeroDivisionError`。

### 例：两数之和

给定列表 nums 和目标值 target，找出两个数的下标，使它们的和等于 target。

```python
nums = [2, 6, 11, 15, 7, 8]
target = 9
hm = {}
for i in range(len(nums)):
    if nums[i] in hm:
        print(hm[nums[i]], i)
        break
    hm[target - nums[i]] = i
else:
    print('no answer')
```

输出：

```text
0 4
```

思路：字典 hm 记录“还需要哪个数 → 是谁在等它”。

| i | nums[i] | 在 hm 里吗 | 之后的 hm |
| --- | --- | --- | --- |
| 0 | 2 | 否 | 7:0 |
| 1 | 6 | 否 | 7:0, 3:1 |
| 2 | 11 | 否 | 7:0, 3:1, -2:2 |
| 3 | 15 | 否 | 7:0, 3:1, -2:2, -6:3 |
| 4 | 7 | 是，hm[7] 是 0 | 输出 0 4，结束 |

循环里的 `break` 执行了，所以 `for` 后面的 `else` 不执行。如果循环正常走完都没找到，才执行 `else`，输出 `no answer`。

这个方法只遍历列表一次。用两层循环逐对检查也能做，但要比较的次数多得多。

[作业 7-10](../assignments/homework-05.html#programming-10) 就是这道题，要求“一重循环加字典”。和这里的例子相比，作业要从输入读数据：一组数用逗号分隔，要写 `split(',')` 再逐个转成整数。

### 例：多项式相加

多项式可以用字典表示：键是指数，值是系数。例如 2x⁹⁸ − 4x⁵ + 3x² + 1 写成 `poly1 = {98: 2, 5: -4, 2: 3, 0: 1}`。

```python
poly1 = {98: 2, 5: -4, 2: 3, 0: 1}
poly2 = {90: 7, 5: 3, 2: -3, 1: 5}
poly3 = {}
for i in sorted(set(poly1) | set(poly2), reverse=True):
    coeff = poly1.get(i, 0) + poly2.get(i, 0)
    if coeff != 0:
        poly3[i] = coeff
print(poly3)  # 输出：{98: 2, 90: 7, 5: -1, 1: 5, 0: 1}
```

运行过程：

1. `set(poly1)` 把字典转成集合，得到的是所有键，也就是所有指数。
2. 两个指数集合求并集，得到结果中可能出现的指数。
3. 对每个指数，用 `get(i, 0)` 取两个多项式的系数。某个多项式没有这一项时，系数当作 0。
4. 和为 0 的项不保存。x² 的系数 3 + (−3) = 0，所以结果里没有指数 2。

课件原程序直接遍历集合，结果字典的顺序会随集合的遍历顺序变化。这里加了 `sorted(..., reverse=True)`，让指数从大到小排列，输出固定。

### 例：按成绩排名输出

课件用“成绩 → 姓名”的字典，假设成绩互不相同。先把键排序，再按排好的键依次取值。

```python
scores = {85: '李鸣', 74: '黄辉', 92: '张檬', 88: '于静颂', 63: '钱多多'}
L1 = list(scores.keys())
L1.sort(reverse=True)
L2 = [scores[k] for k in L1]
print(L1)  # 输出：[92, 88, 85, 74, 63]
print(L2)  # 输出：['张檬', '于静颂', '李鸣', '黄辉', '钱多多']
```

如果有两个人同分，后写的会覆盖先写的，因为键不能重复。这时应改用“姓名 → 成绩”的字典，或用 `(成绩, 姓名)` 元组组成的列表排序。

### 可变对象和不可变对象

这是 Python 的核心概念，常考判断题。

- 不可变对象：创建后，内容不能被修改。整数、浮点数、字符串、元组都是不可变对象。
- 可变对象：创建后，可以直接修改内容。列表、字典、集合都是可变对象。

“修改一个变量”有两种完全不同的情况。对不可变对象，Python 只能新建一个值，让变量改为指向新值，原来的值没有变。对可变对象，Python 直接在原处修改内容，变量指向的还是原来那个对象。

`id()` 返回对象的编号，可以用来看“是不是同一个对象”。

```python
x = 3
old = id(x)
x = x + 1
print(id(x) == old)  # 输出：False
lst = [1, 5, 8]
old = id(lst)
lst.append(9)
print(id(lst) == old)  # 输出：True
s = 'hello'
s[0] = 'H'  # 报错：TypeError: 'str' object does not support item assignment
```

运行过程：

1. `x = x + 1` 算出新值 4，x 改为指向 4。编号变了。
2. `lst.append(9)` 在原列表里加元素，lst 还是原来那个列表。编号没变。
3. 字符串不能修改其中某个字符，所以报错。元组同理，`t[0] = 1` 也会报错。

| 类型 | 是否可变 | 能否作字典的键、集合的元素 |
| --- | --- | --- |
| 整数、浮点数、布尔值 | 不可变 | 能 |
| 字符串 | 不可变 | 能 |
| 元组 | 不可变 | 元素都不可变时能 |
| 列表 | 可变 | 不能 |
| 字典 | 可变 | 不能 |
| 集合 | 可变 | 不能 |

元组本身不可变，但如果里面放了列表，例如 `(1, [2])`，它也不能作字典的键。

### 各种值的真假

`if`、`while` 的条件不一定是 `True` 或 `False`，任何值都可以当条件。规则是：`False`、数字 0、空容器和 `None` 当作假，其余当作真。

```python
print(bool(0), bool(''), bool([]), bool({}), bool(set()), bool(None))
print(bool(5), bool('0'), bool([0]), bool({'a': 1}))
```

输出：

```text
False False False False False False
True True True True
```

`'0'` 是一个非空字符串，所以是真。`[0]` 是含有一个元素的列表，也是真。

往届题目常用 `if not count:` 判断字典是否为空，就是利用了“空字典为假”。

## 5.3 嵌套结构

### 什么是嵌套

嵌套是指容器里面再装容器。例如字典的值是列表，或字典的值又是字典。它用来表示更复杂的数据，比如一张有列名的表格。

规则只有一条：字典的键必须是不可变的值；字典的值、列表的元素什么都可以放。

### 元组作为键

用两个乘数组成的元组当键，查表得到乘积：

```python
d1 = {(3, 1): 3, (3, 2): 6, (3, 3): 9}
print(d1[(3, 2)])  # 输出：6
print((3, 4) in d1)  # 输出：False
```

需要用“行号和列号”“横坐标和纵坐标”这样两个值一起定位时，就用元组当键或当集合元素。

### 列表里装字典：表格

列表的每个元素是一个字典，相当于表格的一行；字典的键相当于列名。

```python
books = [
    {'name': 'C#从入门到精通', 'price': 25.7, 'store': '卓越'},
    {'name': 'Python核心编程', 'price': 24.7, 'store': '当当'},
    {'name': '深入Python', 'price': 55.7, 'store': '新华书店'},
]
print(min([item['price'] for item in books]))  # 输出：24.7
print(books[1]['store'])  # 输出：当当
```

读 `books[1]['store']` 要从左往右一层一层看：

1. `books[1]` 取列表的第 2 个元素，是一个字典。
2. 再用 `['store']` 取这个字典中键为 `'store'` 的值。

这样的列表也可以用列表推导式生成，每次循环产生一个字典：

```python
rows = [{'name': n, 'len': len(n)} for n in ['Tom', 'Alice']]
print(rows)  # 输出：[{'name': 'Tom', 'len': 3}, {'name': 'Alice', 'len': 5}]
print(rows[1]['name'])  # 输出：Alice
```

最外面是方括号，所以 `rows` 是列表，不是字典。`rows[1]` 是下标 1 的第二个字典，再取键 `'name'` 的值。[作业 4-5](../assignments/homework-05.html#blank-5) 的结构和这里相同。

### 字典里装列表和字典

```python
pizza = {'crust': 'thick', 'toppings': ['mushrooms', 'extra cheese']}
for topping in pizza['toppings']:
    print(topping)
users = {
    'aeinstein': {'first': 'albert', 'location': 'princeton'},
    'mcurie': {'first': 'marie', 'location': 'paris'},
}
for username, info in users.items():
    print(username, info['first'].title(), info['location'])
```

输出：

```text
mushrooms
extra cheese
aeinstein Albert princeton
mcurie Marie paris
```

1. `pizza['toppings']` 是一个列表，可以直接用 `for` 遍历。
2. `users` 的每个值又是字典。遍历时 `info` 是内层字典，再用 `info['first']` 取值。
3. `title()` 把单词首字母变成大写。

### 例：求矩阵的鞍点

鞍点是指矩阵中的一个元素，它在所在行中最大，在所在列中最小。课件的做法是：把每行最大值的位置放进一个集合，把每列最小值的位置放进另一个集合，两个集合的交集就是鞍点位置。位置用元组 `(行号, 列号)` 表示。

```python
a = [[100, 300, 200], [3, 5, 10], [7, 9, 80], [7, 8, 70]]
m = len(a)
n = len(a[0])
rowset = set()
colset = set()
for i in range(m):
    maxa = max(a[i])
    rowset = rowset | {(i, j) for j in range(n) if a[i][j] == maxa}
for j in range(n):
    mina = min(a[k][j] for k in range(m))
    colset = colset | {(k, j) for k in range(m) if a[k][j] == mina}
dot = list(rowset & colset)
if dot:
    print(dot[0], a[dot[0][0]][dot[0][1]])
else:
    print('NONE')
```

输出：

```text
(1, 2) 10
```

运行过程：

1. 每行最大值的位置：第 0 行 300 在 (0, 1)，第 1 行 10 在 (1, 2)，第 2 行 80 在 (2, 2)，第 3 行 70 在 (3, 2)。
2. 每列最小值的位置：第 0 列 3 在 (1, 0)，第 1 列 5 在 (1, 1)，第 2 列 10 在 (1, 2)。
3. 两个集合的公共元素只有 (1, 2)，那里的值是 10。

[作业 7-9](../assignments/homework-05.html#programming-9) 用同样的集合做法，区别是它问的是鞍点的个数，输出 `len(rowset & colset)` 即可。作业的样例 3 中，一行的最大值出现了两次，所有等于最大值的位置都要放进集合，不能只记第一个。

`{(i, j) for j in range(n) if ...}` 是集合推导式，写法和列表推导式一样，结果是集合。课件还给了用字典 `rowdic`、`coldic` 记录位置的版本，思路相同：`set(字典)` 得到所有键，再求交集。

### 例：用字典表示图

“图”是由点和连接点的边组成的结构，比如城市和道路。可以用字典的字典表示：外层键是起点，内层键是终点，内层值是这条边的长度。

```python
d = {'s': {1: 1, 2: 2, 3: 4},
     1: {3: 5},
     2: {'t': 8, 3: 78},
     3: {2: 4, 't': 8},
     't': {}}
v = set()
e = set()
s = 0
for key, value in d.items():
    v.add(key)
    for key1, value1 in value.items():
        v.add(key1)
        e.add((key, key1))
        s = s + value1
print(len(v), len(e), s)  # 输出：5 8 110
```

v 收集所有出现过的点，共 5 个。e 收集所有边，每条边用 `(起点, 终点)` 元组表示，共 8 条。s 累加所有边的长度：1 + 2 + 4 + 5 + 8 + 78 + 4 + 8 = 110。

[作业 7-2](../assignments/homework-05.html#programming-2) 也是统计顶点数、边数和总长度。区别是图不直接写在程序里，而是一行输入一个顶点的字典字符串，要先用 `eval` 把每行变成字典，再按这里的方法逐行累加。

### 嵌套结构的复制

列表的 `copy()` 和字典的 `copy()` 只复制最外层，叫“浅拷贝”。里面的列表、字典仍是同一个对象，修改它会影响两边。

```python
import copy
a = {'name': 'Li', 'scores': [90, 85]}
b = a.copy()
c = copy.deepcopy(a)
b['scores'].append(70)
print(a['scores'])  # 输出：[90, 85, 70]
print(c['scores'])  # 输出：[90, 85]
```

b 是浅拷贝，`b['scores']` 和 `a['scores']` 是同一个列表，所以改 b 也改了 a。c 是用 `copy.deepcopy()` 得到的“深拷贝”，内外层全部重新复制，不受影响。

## 5.4 集合和字典的应用实例

课件这一节带星号，是选学的综合例子：读入学生信息和成绩，输出成绩表。重点是怎样为数据选择合适的容器。

| 数据 | 容器 | 键 | 值 |
| --- | --- | --- | --- |
| 学号和姓名 | 字典 `studentid` | 学号 | 姓名 |
| 每个学生的成绩 | 字典 `studentscore` | 学号 | 另一个字典：课程 → 成绩 |
| 出现过的课程 | 集合 `course` | 无 | 课程名，不重复 |

下面是简化后的完整程序。输入以 `END` 结束；最后一项是数字的行是成绩，否则是学号和姓名。

```python
studentid = {}
studentscore = {}
course = set()
while True:
    line = input()
    if line == 'END':
        break
    words = line.split()
    if words[-1].isnumeric():
        score = studentscore.get(words[0], {})
        score[words[1]] = int(words[2])
        studentscore[words[0]] = score
        course.add(words[1])
    else:
        studentid[words[0]] = words[1]
names = sorted(course)
print('学号,姓名,' + ','.join(names) + ',平均分')
for sid in studentid:
    score = studentscore.get(sid, {})
    row = [sid, studentid[sid]]
    for c in names:
        row.append(str(score.get(c, '')))
    if score:
        row.append(str(sum(score.values()) // len(score)))
    else:
        row.append('')
    print(','.join(row))
```

示例输入：

```text
3180102345 John
3180102346 张三
3180102346 Python 78
3180102346 OOP 80
3180102346 微积分 90
3180102345 Python 92
3180102345 OOP 82
END
```

输出：

```text
学号,姓名,OOP,Python,微积分,平均分
3180102345,John,82,92,,87
3180102346,张三,80,78,90,82
```

要点：

1. `words[-1].isnumeric()` 判断最后一项是不是全由数字组成，以此区分两种输入行。
2. `studentscore.get(words[0], {})`：这个学生第一次出现成绩时，还没有成绩字典，就先给一个空字典。
3. 课程放进集合，自动去重。输出表头前用 `sorted()` 排序，保证每次列的顺序相同。
4. 学生没有某门课的成绩时，`score.get(c, '')` 返回空字符串，表格里留空。
5. 平均分用 `//` 整除，和课件中 `int(sum / cnt)` 的效果一样（成绩为正数时）。

课件原程序中 `word[0]`、`studentis[id]` 是笔误，应为 `words[0]`、`studentid[id]`；它直接用 `list(course)` 决定列顺序，顺序不固定。这里都已改正。

## 本章小结

- 集合里的元素不重复、没有顺序，不能用下标访问；空集合要写 `set()`，`{}` 是空字典。
- 集合元素和字典的键都必须是不可变的值，例如数字、字符串、元组，列表和字典都不行。
- 集合运算 `|`、`&`、`-`、`^` 分别求并集、交集、差集、对称差，`<=`、`<` 判断子集和真子集。
- 题目中的“在 A 里但不在 B 里”可以用差集 `A - B` 求，注意两个集合的元素类型要一致。
- 字典按键存取值，`d[key] = value` 在键存在时修改、不存在时新增；删除条目用 `del d[key]`。
- 字典推导式写成“键: 值”加 `for`，外面用花括号；键重复时后放入的值覆盖先放入的值。
- 读取不存在的键，`d[key]` 报 `KeyError`，`d.get(key, default)` 返回默认值。
- `in` 和 `for` 作用在字典上时只针对键，要同时取键和值用 `items()`。
- 计数的标准写法是 `count[x] = count.get(x, 0) + 1`。字典只记插入顺序，要按键的大小输出就用 `sorted`，数字键要先转成整数。
- 用字典代替分支时，建字典会先算出所有值，可能出错的运算（如除以 0）要先判断。
- 用集合去重会丢失顺序，需要保持原顺序时用“集合查重、列表保存”的写法。
- 列表、字典、集合是可变对象，数字、字符串、元组是不可变对象。
- 嵌套结构要从外到内逐层取值，例如 `books[1]['store']`。

<div class="chapter-links"><a href="./chapter-04.html">← 第4章</a><a href="./chapter-06.html">第6章 →</a></div>
