---
title: 第3章 使用字符串、列表和元组
eyebrow: CHAPTER 03
chapter: true
code: 第3章
---

<div class="chapter-source">依据第3章课件（70 页）整理，按教材 3.1–3.4 组织，并结合第3章作业和第二次上机小测中的易错题补充讲解。</div>

## 3.1 序列的访问及运算符

### 什么是序列

序列就是“排好队的一串数据”。队伍里的每个数据叫一个**元素**。每个元素都有一个位置编号，这个编号叫**下标**，也叫**索引**。

为什么需要序列：一个班有 40 个人的成绩，不可能定义 40 个变量。把成绩放进一个序列，就能用一个名字管理全部数据，再用编号取出其中任意一个。

“序列”是一类数据的统称，不是某一种具体类型。本章学习三种序列：

| 类型 | 写法 | 例子 | 能否修改内容 |
| --- | --- | --- | --- |
| 字符串 str | 用引号括起来 | `"hello"` | 不能 |
| 列表 list | 用方括号括起来 | `[2, 3, 5]` | 能 |
| 元组 tuple | 用圆括号括起来 | `(2, 3, 5)` | 不能 |

内容创建后不能再改的，叫**不可变**类型，例如字符串和元组。内容可以随时改的，叫**可变**类型，例如列表。这一对术语考试常考。

`range()` 产生的结果也是序列。可以直接用 `for` 遍历它，不必先写成 `list(range(4))`。

```python
for i in range(4):
    print(i, end=" ")
```

输出：

```text
0 1 2 3
```

### 用下标取出一个元素

写法是 `序列[下标]`。下标从 0 开始数，不是从 1 开始。

```python
prompt = "hello"
print(prompt[0])   # 输出：h
print(prompt[4])   # 输出：o
print(prompt[-1])  # 输出：o
print(prompt[-4])  # 输出：e
```

下标也可以是负数。负数表示从末尾往前数，`-1` 是最后一个，`-2` 是倒数第二个。对照下表看每个字符的两种编号：

| 字符 | h | e | l | l | o |
| --- | --- | --- | --- | --- | --- |
| 正下标 | 0 | 1 | 2 | 3 | 4 |
| 负下标 | -5 | -4 | -3 | -2 | -1 |

如果序列有 n 个元素，正下标的范围是 0 到 n-1，负下标的范围是 -1 到 -n。超出这个范围就会报错，这叫**下标越界**。

```python
prompt = "hello"
print(prompt[5])  # 报错：IndexError: string index out of range
```

`"hello"` 有 5 个字符，最大下标是 4，所以 `prompt[5]` 越界。

常见错误：

- 把第 1 个元素写成 `s[1]`。第 1 个元素是 `s[0]`。
- 以为长度为 n 的序列可以用 `s[n]`。最后一个元素是 `s[n-1]` 或 `s[-1]`。

### 切片：取出一段

**切片**就是从序列里“切”出一段，得到一个新的序列。原序列不变。

写法是 `seq[start:stop:step]`：

- `start` 是起点下标，**包含**这个位置。
- `stop` 是终点下标，**不包含**这个位置。
- `step` 是步长，表示每次往后跳几格。不写时为 1。

“含头不含尾”有一个好处：`a[1:3]` 正好取 3 - 1 = 2 个元素。

```python
a = [2, 3, 5, 7, 11, 13]
print(a[1:3])   # 输出：[3, 5]
print(a[1:-3])  # 输出：[3, 5]
print(a[2:])    # 输出：[5, 7, 11, 13]
print(a[:3])    # 输出：[2, 3, 5]
print(a[:-2])   # 输出：[2, 3, 5, 7]
```

先写出每个元素的下标：

| 元素 | 2 | 3 | 5 | 7 | 11 | 13 |
| --- | --- | --- | --- | --- | --- | --- |
| 正下标 | 0 | 1 | 2 | 3 | 4 | 5 |
| 负下标 | -6 | -5 | -4 | -3 | -2 | -1 |

逐个解释：

- `a[1:3]`：从下标 1 开始取，取到下标 2。下标 3 是终点，不取。结果是 `[3, 5]`。
- `a[1:-3]`：`-3` 就是下标 3。所以它和 `a[1:3]` 一样。
- `a[2:]`：省略终点，表示一直取到最后。
- `a[:3]`：省略起点，表示从头开始。
- `a[:-2]`：从头取到下标 -2 之前，也就是去掉最后两个元素。

#### 步长

步长决定“隔几个取一个”。步长为负数时，方向变成从右往左。

```python
a = [2, 3, 5, 7, 11, 13]
print(a[0:5:2])    # 输出：[2, 5, 11]
print(a[-1:0:-1])  # 输出：[13, 11, 7, 5, 3]
print(a[::-1])     # 输出：[13, 11, 7, 5, 3, 2]
```

`a[0:5:2]` 的运行过程：

| 第几步 | 当前下标 | 是否小于终点 5 | 取到的元素 |
| --- | --- | --- | --- |
| 1 | 0 | 是 | 2 |
| 2 | 2 | 是 | 5 |
| 3 | 4 | 是 | 11 |
| 4 | 6 | 否，停止 | 无 |

`a[-1:0:-1]` 从最后一个元素出发，每次往左走 1 格，走到下标 0 之前停下。下标 0 不包含，所以没有 `2`。

`a[::-1]` 省略了起点和终点。步长为负时，省略起点表示从最后一个开始，省略终点表示一直走到最前面。结果是整个列表倒过来。

步长不能是 0，否则会报错 `ValueError: slice step cannot be zero`。

#### 作业里的切片题

作业和小测反复用到这个列表：

```python
lst = [12, -5, -22, -10, -26, 35, 0, 49, 3, -21]
print(lst[::])     # 输出：[12, -5, -22, -10, -26, 35, 0, 49, 3, -21]
print(lst[::-1])   # 输出：[-21, 3, 49, 0, 35, -26, -10, -22, -5, 12]
print(lst[::2])    # 输出：[12, -22, -26, 0, 3]
print(lst[1::2])   # 输出：[-5, -10, 35, 49, -21]
print(lst[3:8:2])  # 输出：[-10, 35, 49]
print(lst[0:100])  # 输出：[12, -5, -22, -10, -26, 35, 0, 49, 3, -21]
print(lst[100:])   # 输出：[]
```

| 下标 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 元素 | 12 | -5 | -22 | -10 | -26 | 35 | 0 | 49 | 3 | -21 |

- `lst[::2]` 取下标 0、2、4、6、8。
- `lst[1::2]` 从下标 1 开始，取下标 1、3、5、7、9。它和 `lst[::2]` 不一样，作业里有一题故意把两者写混。
- `lst[3:8:2]` 依次取下标 3、5、7。下一个是 9，已经不小于 8，停止。
- `lst[0:100]` 的终点超出了范围。切片不会报错，只取到最后一个元素为止。
- `lst[100:]` 的起点就已经超出范围，结果是空列表 `[]`。

切片越界会自动截断，单个下标越界才会报错：

```python
lst = [12, -5, -22, -10, -26, 35, 0, 49, 3, -21]
print(lst[100])  # 报错：IndexError: list index out of range
```

常见错误：

- 认为 `lst[0:100]` 会报错。切片不会报错。
- 认为 `list1[:-1]` 是整个列表。它去掉了最后一个元素。

### 赋值不会复制序列

变量可以看成贴在数据上的一张标签。`b = a` 只是在同一个列表上再贴一张标签 `b`，并没有复制出第二个列表。

```python
a = [2, 3, 5, 7, 11, 13]
b = a
b[0] = 1
print(a)  # 输出：[1, 3, 5, 7, 11, 13]
```

运行过程：

1. 第 1 行创建一个列表，贴上标签 `a`。
2. 第 2 行给同一个列表再贴上标签 `b`。
3. 第 3 行通过 `b` 修改这个列表的第一个元素。
4. `a` 和 `b` 指的是同一个列表，所以打印 `a` 也能看到修改。

如果想要两个互不影响的列表，可以用切片 `a[:]`。它从头切到尾，得到一个新列表。

```python
a = [2, 3, 5, 7, 11, 13]
b = a[:]
b[0] = 1
print(a)  # 输出：[2, 3, 5, 7, 11, 13]
print(b)  # 输出：[1, 3, 5, 7, 11, 13]
```

3.3 节会继续讲列表的复制。

### 序列拆包

**拆包**就是把一个序列里的元素按顺序一次分给多个变量。它让你少写很多行 `x = info[0]` 这样的代码。

```python
info = ["章武", "male", 30, (70, 80, 65, 78)]
name, sex, age, grade = info
print(name)   # 输出：章武
print(grade)  # 输出：(70, 80, 65, 78)
```

`info` 有 4 个元素，等号左边有 4 个变量。Python 按位置一一对应：`name` 得到第 1 个，`sex` 得到第 2 个，依此类推。

只需要其中几个元素时，用下划线 `_` 占住不需要的位置。下划线也是一个普通变量名，习惯上表示“这个值我不用”。

```python
info = ["章武", "male", 30, (70, 80, 65, 78)]
name, _, _, grade = info
print(name, grade)  # 输出：章武 (70, 80, 65, 78)
```

字符串也是序列，也能拆包：

```python
c, d = "ab"
print(c)  # 输出：a
print(d)  # 输出：b
```

#### 带星号的变量

在一个变量前加 `*`，它会接收“其他变量分完后剩下的所有元素”。

```python
grade = (70, 80, 65, 78)
a, *b = grade
print(a, b)     # 输出：70 [80, 65, 78]
a, *b, c = grade
print(a, b, c)  # 输出：70 [80, 65] 78
c, *s1 = "fstring"
print(c, s1)    # 输出：f ['s', 't', 'r', 'i', 'n', 'g']
```

以 `a, *b, c = grade` 为例：

1. 没有星号的 `a` 先拿第一个元素 70。
2. 没有星号的 `c` 拿最后一个元素 78。
3. 中间剩下的 80 和 65 全部给 `*b`。

带星号的变量得到的**总是列表**，即使原来是元组或字符串。一次拆包里最多只能有一个带星号的变量。

#### 拆包的常见错误

没有星号时，左边变量的个数必须等于右边元素的个数。

```python
a, b = "34"
print(a, b)  # 输出：3 4
a, b = 34    # 报错：TypeError: cannot unpack non-iterable int object
```

`"34"` 是有两个字符的字符串，可以拆成 `"3"` 和 `"4"`。注意拆出来的是字符串，不是整数。`34` 是一个整数，不是序列，不能拆。

小测中有一题写成 `m, n = int(input().split(","))`。`input().split(",")` 得到一个列表，`int()` 不能把整个列表转成整数，所以会报错。正确写法是用 `map()` 把每一项分别转成整数：

```python
m, n = map(int, input().split(","))
print(m, n)
print(m + n)
```

示例输入：

```text
3,4
```

输出：

```text
3 4
7
```

`map(int, 列表)` 的意思是：对列表里的每一项都调用一次 `int()`。转换后得到两个整数，再拆给 `m` 和 `n`。

拆包时，Python **先算完等号右边的所有值，再统一赋给左边**。

```python
t = 1
t, a = 2, t + 1
print(t, a)  # 输出：2 2
```

| 步骤 | 做了什么 | t | a |
| --- | --- | --- | --- |
| 1 | `t = 1` | 1 | 未定义 |
| 2 | 先算右边：`2` 和 `t + 1`，此时 t 还是 1，得到 `2` 和 `2` | 1 | 未定义 |
| 3 | 再赋值：t 得到 2，a 得到 2 | 2 | 2 |

利用这个规则，`a, b = b, a` 可以交换两个变量的值。第4章的排序会用到它。

### 序列运算符：+、* 和 in

`+` 把两个同类序列首尾接起来。`*` 把一个序列重复若干次。

```python
a = [2, 3, 5]
b = [4, 6]
print(a + b)           # 输出：[2, 3, 5, 4, 6]
print([4, 0, 4] * 3)   # 输出：[4, 0, 4, 4, 0, 4, 4, 0, 4]
print("23" * 3)        # 输出：232323
```

作业里的易错点：

```python
print([1, 2, [3]] + [4, 5])  # 输出：[1, 2, [3], 4, 5]
print([4, 5] * 3)            # 输出：[4, 5, 4, 5, 4, 5]
print("age" + str(23))       # 输出：age23
print("age" + 23)            # 报错：TypeError: can only concatenate str (not "int") to str
```

- `+` 只是把两个列表接起来，不会把里面的 `[3]` 拆开。
- `[4, 5] * 3` 得到一个平的列表，不是 `[[4, 5], [4, 5], [4, 5]]`。
- 字符串和整数不能直接相加，要先用 `str()` 把数字变成字符串。

#### in：判断在不在序列里

`x in seq` 判断 `x` 是否在序列里，结果是 `True` 或 `False`。`x not in seq` 正好相反。

```python
a = [2, 3, 5, 7, 11, 13]
print(3 in a)                    # 输出：True
print([2, 3] in a)               # 输出：False
print([2, 3] in [[2, 3], 5, 7])  # 输出：True
print("e" in "hello")            # 输出：True
print("he" in "hello")           # 输出：True
print("hl" in "hello")           # 输出：False
```

列表和字符串的 `in` 规则不同：

- 对列表，`in` 检查“有没有**某一个元素**等于它”。`a` 里没有哪个元素等于 `[2, 3]`，所以是 `False`。第三行的列表里第一个元素就是 `[2, 3]`，所以是 `True`。
- 对字符串，`in` 检查“它是不是**连续的一段**”。`"he"` 是 `"hello"` 开头的一段。`"hl"` 在 `"hello"` 里不连续，所以是 `False`。

#### 易错题：in 和 == 连在一起

```python
print("34" in "1234" == True)    # 输出：False
print(("34" in "1234") == True)  # 输出：True
print("34" in "1234")            # 输出：True
```

`in` 和 `==` 都属于比较运算。几个比较运算连着写时，Python 会把它拆成两个比较再用 `and` 连接。所以第一行相当于：

```python
print(("34" in "1234") and ("1234" == True))  # 输出：False
```

`"34" in "1234"` 为 `True`，但 `"1234" == True` 为 `False`，合起来是 `False`。判断子串时直接写 `"34" in "1234"`，不要再加 `== True`。

### len、min、max 和 sum

- `len()` 返回序列里元素的个数。
- `min()` 和 `max()` 返回最小值和最大值。
- `sum()` 返回所有元素的和，元素必须是数字。

```python
print(len([2, 3, 5, 7]))     # 输出：4
print(len("hello world"))    # 输出：11
print(max((3, 5, 1, 7, 4)))  # 输出：7
print(min("好好学习天天向上"))  # 输出：上
print(ord("上"), ord("好"))   # 输出：19978 22909
print(sum((1, 3, 5, 7, 9)) / len((1, 3, 5, 7, 9)))  # 输出：5.0
```

- `"hello world"` 中间的空格也是一个字符，所以长度是 11。
- 字符串比大小，比的是字符的 Unicode 编码。`ord()` 可以查看一个字符的编码。“上”的编码最小，所以 `min()` 得到“上”。
- `sum(...) / len(...)` 用 `/` 做除法，结果一定是浮点数，所以是 `5.0` 而不是 `5`。

### index：查找元素的位置

`seq.index(x)` 返回 `x` **第一次出现**的下标。找不到就报错。

```python
lst = [1, 6, 78, 4, 5, 6, 2, 1, 13, 1, 45]
print(lst.index(6))  # 输出：1
print(lst.index(9))  # 报错：ValueError: 9 is not in list
```

`6` 出现了两次，下标分别是 1 和 5。`index()` 只返回第一次的 1。

课件用下面的写法说明这一点。方括号里的写法叫列表推导式（第2章学过），意思是“对 `lst` 中的每个 `i` 求 `lst.index(i)`，把结果组成新列表”。

```python
lst = [1, 6, 78, 4, 5, 6, 2, 1, 13, 1, 45]
print([lst.index(i) for i in lst])  # 输出：[0, 1, 2, 3, 4, 1, 6, 0, 8, 0, 10]
```

结果中下标 5 的位置是 1，不是 5。这说明下标 5 的那个 6 不是第一次出现。重复的 1 也是同样的情况。

## 3.2 字符串使用

### 字符串的写法

字符串是一串字符，用英文单引号或英文双引号括起来。引号必须成对出现。

如果字符串里本身含有单引号，就用双引号括起来，反过来也一样。

```python
print('Python is the best.')          # 输出：Python is the best.
print("It's amazing!")                # 输出：It's amazing!
print('He said, "You are so cool!"')  # 输出：He said, "You are so cool!"
```

常见错误：代码里用了中文引号 `‘’` 或 `“”`。Python 只认英文引号，中文引号会导致语法错误。从课件或网页复制代码时尤其要检查。

### 多行字符串和续行

用三个引号（`'''` 或 `"""`）括起来的字符串可以跨多行。换行的地方会被保存为换行符 `\n`。

```python
s = '''This is a test
for multiple lines
of text.'''
print(s)
print(repr(s))
```

输出：

```text
This is a test
for multiple lines
of text.
'This is a test\nfor multiple lines\nof text.'
```

`repr()` 会按代码里的写法显示字符串，能看到平时看不见的换行符。可以看到，这个字符串里有 2 个换行符。

如果只是代码太长想分两行写，而字符串本身不需要换行，可以在行尾写一个反斜杠 `\`：

```python
s = 'hello \
world'
print(s)  # 输出：hello world
```

### 转义字符和原始字符串

**转义字符**是“反斜杠加一个字符”，用来表示不好直接输入的字符。常用的有：

| 写法 | 含义 |
| --- | --- |
| `\n` | 换行 |
| `\t` | 制表符（跳到下一个对齐位置） |
| `\\` | 一个真正的反斜杠 |
| `\'`、`\"` | 引号本身 |

在字符串前加字母 `r`，得到**原始字符串**。原始字符串里的反斜杠不再有转义作用，写什么就是什么。

```python
print("hello\nworld")
print(r"hello\nworld")
print("smith\\exam1\\test.txt")
print(r"smith\exam1\test.txt")
```

输出：

```text
hello
world
hello\nworld
smith\exam1\test.txt
smith\exam1\test.txt
```

作业和小测有一道选择题：哪句能打印出 `smith\exam1\test.txt`。答案是写成 `"smith\\exam1\\test.txt"` 的那句。如果直接写 `"smith\exam1\test.txt"`，其中的 `\t` 会变成制表符，输出就不对了。

### 字符串不能修改

字符串是不可变类型。创建以后，不能改其中某个字符。

```python
s = "hello"
t = "k" + s[1:]
print(t)    # 输出：kello
print(s)    # 输出：hello
s[0] = "k"  # 报错：TypeError: 'str' object does not support item assignment
```

想得到改过的字符串，只能用旧字符串拼出一个新字符串，例如 `"k" + s[1:]`。

注意区分两件事。`s = "bye"` 是让变量 `s` 改指另一个字符串，这是允许的。`s[0] = "k"` 是想改字符串内部的字符，这是不允许的。

```python
s = "hello"
s = "bye"
print(s)  # 输出：bye
```

### 字符串方法都返回新字符串

**方法**是“属于某种数据的函数”，写法是 `数据.方法名(参数)`。

字符串不能修改，所以 `upper()`、`replace()` 这些方法都不会改动原字符串，而是返回一个新字符串。想保留结果，要把它赋给变量。

```python
s = "Python"
s.upper()
print(s)  # 输出：Python
s = s.upper()
print(s)  # 输出：PYTHON
```

第 2 行算出了 `"PYTHON"`，但没有保存，结果直接丢掉了，所以 `s` 还是 `"Python"`。第 4 行把结果赋回 `s`，才真正得到大写。

调用方法必须写括号。作业里有一题：

```python
c = "A"
print(c.lower())       # 输出：a
print(c.lower == "a")  # 输出：False
```

`c.lower` 没有括号，并没有调用方法，得到的是方法本身，不是字符串 `"a"`。直接 `print(c.lower)` 会打印出这个方法的描述。下面是某次运行的输出，`0x` 后面的地址每次运行都不同：

```text
<built-in method lower of str object at 0x105379fa8>
```

所以“`print(c.lower)` 输出 `a`”是错的。

下面列出常用的字符串方法，后面逐个举例。

| 方法 | 作用 | 要点 |
| --- | --- | --- |
| `find(sub, start, end)` | 找子串第一次出现的位置 | 找不到返回 -1 |
| `index(sub)` | 找子串第一次出现的位置 | 找不到会报错 |
| `count(sub)` | 统计子串出现的次数 | 不重叠地数 |
| `title()` / `upper()` / `lower()` | 改大小写 | 返回新字符串 |
| `strip()` / `lstrip()` / `rstrip()` | 去掉两端 / 左端 / 右端的空白 | 不影响中间的空白 |
| `replace(old, new)` | 把所有 old 换成 new | 返回新字符串 |
| `isdigit()` / `isalpha()` / `isalnum()` | 判断是否全是数字 / 字母 / 字母或数字 | 空字符串返回 False |
| `split(sep)` | 把字符串拆成列表 | 见 3.3 节 |
| `sep.join(items)` | 把列表连成字符串 | 见 3.3 节 |

### 查找和计数：find、index、count

`find(sub)` 在字符串里找子串 `sub`，返回它第一次出现的下标。找不到时返回 -1。

```python
s = "This is a test."
print(s.find("is"))        # 输出：2
print(s.index("is"))       # 输出：2
print(s.find("is", 3))     # 输出：5
print(s.find("is", 3, 6))  # 输出：-1
print(s.find("ok"))        # 输出：-1
print(s.count("is"))       # 输出：2
```

先写出前几个字符的下标（`␣` 表示空格）：

| 下标 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 字符 | T | h | i | s | ␣ | i | s | ␣ |

- `s.find("is")`：`This` 里的 `is` 从下标 2 开始，返回 2。
- `s.find("is", 3)`：第二个参数是开始查找的位置。从下标 3 往后找，下一个 `is` 从下标 5 开始，返回 5。
- `s.find("is", 3, 6)`：只在下标 3 到 5 之间找（不含 6）。下标 5 的 `i` 后面那个 `s` 在下标 6，不在范围内，所以找不到，返回 -1。
- `s.count("is")`：`This` 里一个，`is` 一个，共 2 个。

`find()` 和 `index()` 的区别只在找不到的时候：

```python
s = "This is a test."
print(s.find("ok"))   # 输出：-1
print(s.index("ok"))  # 报错：ValueError: substring not found
```

`count()` 数的时候不会重叠。数完一个，就从它后面接着数：

```python
print("banana".count("an"))  # 输出：2
print("aaaa".count("aa"))    # 输出：2
```

`"aaaa"` 里先数下标 0、1 这一对，再数下标 2、3 这一对，共 2 个。下标 1、2 那一对不会再算一次。

作业题 `"programming".find("r", 2)`：

```python
print("programming".find("r", 2))  # 输出：4
print("programming".find("x"))     # 输出：-1
```

`programming` 的下标 1 和 4 各有一个 `r`。从下标 2 开始找，跳过了下标 1 的那个，所以返回 4。

常见错误：

- 用 `if s.find(x):` 判断是否找到。子串在开头时 `find()` 返回 0，0 在 `if` 里被当作假。找不到时返回 -1，-1 反而被当作真。下面用 `bool()` 显示一个值在 `if` 里被当作真还是假：

```python
s = "hello"
print(bool(s.find("h")))  # 输出：False
print(bool(s.find("z")))  # 输出：True
print("h" in s)           # 输出：True
```

只想知道在不在，直接用 `in`。

- 对列表用 `find()`。`find()` 只有字符串才有，列表没有这个方法：

```python
lst = [1, 2, 3]
print(lst.index(2))  # 输出：1
print(lst.find(2))   # 报错：AttributeError: 'list' object has no attribute 'find'
```

### 修改大小写

```python
name = "john johnson"
print(name.title())      # 输出：John Johnson
print(name.upper())      # 输出：JOHN JOHNSON
print("PyThon".lower())  # 输出：python
```

- `title()` 把每个单词的首字母变成大写。
- `upper()` 把所有字母变成大写。
- `lower()` 把所有字母变成小写。

比较时不区分大小写，常见做法是先都转成小写再比较。

### 去掉两端的空白：strip

用户输入时，常常不小心在前后多打了空格。`strip()` 去掉字符串两端的空白，`lstrip()` 只去左端，`rstrip()` 只去右端。中间的空白不受影响。

下面用 `repr()` 显示结果，这样能看清空格还在不在。

```python
s = "   xyz  "
print(repr(s.strip()))          # 输出：'xyz'
print(repr(s.rstrip()))         # 输出：'   xyz'
print(repr(s.lstrip()))         # 输出：'xyz  '
print(repr(" a  b ".strip()))   # 输出：'a  b'
```

小测有一题是 `print(s.strip(), s.rstrip(), s.lstrip())`，其中 `s` 前面 3 个空格、后面 2 个空格。`print` 在多个值之间各加一个空格。用 `□` 表示空格，输出是 `xyz□□□□xyz□xyz□□`：

| 部分 | 内容 |
| --- | --- |
| `s.strip()` | `xyz` |
| `print` 加的分隔空格 | `□` |
| `s.rstrip()` | `□□□xyz` |
| `print` 加的分隔空格 | `□` |
| `s.lstrip()` | `xyz□□` |

作业里“计算最长字符串长度”一题要求前导空格不计入，读入时写 `input().lstrip()` 即可。

### 替换：replace

`replace(old, new)` 把字符串里**所有**的 `old` 都换成 `new`，返回新字符串。

```python
s = "This is a test."
t = s.replace("is", "eez")
print(t)  # 输出：Theez eez a test.
print(s)  # 输出：This is a test.
```

`This` 里的 `is` 和单独的 `is` 都被替换了。原字符串 `s` 没有变。

把 `new` 写成空字符串 `""`，就能删除字符。作业“删除字符”一题要求不区分大小写，可以把大写和小写各删一次：

```python
s = "Bee"
c = "E"
print(s.replace(c.lower(), "").replace(c.upper(), ""))  # 输出：B
```

`s.replace("e", "")` 先得到 `"B"`，再对 `"B"` 执行 `replace("E", "")`，结果仍是 `"B"`。

### 判断字符类型：isdigit、isalpha、isalnum

这几个方法检查字符串里的**每一个字符**，全部符合才返回 `True`。

```python
print("123".isdigit())   # 输出：True
print("a123".isdigit())  # 输出：False
print("-5".isdigit())    # 输出：False
print("aABC".isalpha())  # 输出：True
print("a1".isalnum())    # 输出：True
print("".isdigit())      # 输出：False
print("中文".isalpha())   # 输出：True
```

- `"a123"` 里有一个字母，所以不是全数字。
- `"-5"` 里的负号不是数字字符，所以返回 `False`。用它判断输入是不是整数时要注意负数。
- 空字符串一律返回 `False`。
- 汉字也算“字母”。题目只要英文字母时，可以改用 `"a" <= ch <= "z" or "A" <= ch <= "Z"` 判断。

### 把数字转成字符串：str

字符串只能和字符串相加。要把数字拼进字符串，先用 `str()` 转换。

```python
age = 23
print("Happy Birthday " + str(age) + "!")  # 输出：Happy Birthday 23!
```

写成 `"Happy Birthday " + age + "!"` 会报 `TypeError`。

### format：按模板生成字符串

`format()` 的思路是先写一个带空位的模板，再把数据填进空位。模板里的一对花括号 `{}` 就是一个空位，也叫**占位符**。

#### 按顺序填、按编号填、按名字填

```python
age = 23
print("My age is {}".format(age))                    # 输出：My age is 23
print("my name is {} ,age {}".format("Mary", 18))    # 输出：my name is Mary ,age 18
print("my name is {1} ,age {0}".format(10, "Mary"))  # 输出：my name is Mary ,age 10
print("{1}+{0}={2}".format(2, 3, 2 + 3))             # 输出：3+2=5
```

- 花括号里不写数字时，按顺序填入。
- 花括号里写数字时，数字是 `format()` 参数的编号，从 0 开始。

以 `"{1}+{0}={2}".format(2, 3, 2 + 3)` 为例。三个参数的编号是：0 号是 2，1 号是 3，2 号是 5。模板里先放 1 号，再放 0 号，最后放 2 号，得到 `3+2=5`。

花括号里也可以写名字，再在 `format()` 里用 `名字=值` 给出：

```python
a = 34
b = 23
print("{first}-{second}={0}".format(34 - 23, first=a, second=b))  # 输出：34-23=11
```

`{0}` 是第一个参数 `34 - 23`，即 11。`{first}` 是 34，`{second}` 是 23。

#### 控制宽度、对齐和小数位数

在花括号里加冒号，冒号后面写格式要求。完整格式是：

```text
{<编号>:<填充字符><对齐方式><宽度>.<精度><类型>}
```

| 部分 | 含义 | 例子 |
| --- | --- | --- |
| 填充字符 | 宽度不够时用什么补，默认空格 | `*`、`0` |
| 对齐方式 | `<` 左对齐，`>` 右对齐，`^` 居中 | `>` |
| 宽度 | 至少占几个字符 | `10` |
| 精度 | 保留几位小数 | `.2` |
| 类型 | `f` 小数，`d` 整数，`s` 字符串，`b` 二进制，`o` 八进制，`x` 十六进制 | `f` |

```python
print("{0:*>10}".format(10))       # 输出：********10
print("{0:*<10}".format(10))       # 输出：10********
print("{0:*^10}".format(10))       # 输出：****10****
print("{0:6.2f}".format(1/3))      # 输出：  0.33
print("{0:b}".format(10))          # 输出：1010
print("{0:o}".format(10))          # 输出：12
print("{0:x}".format(10))          # 输出：a
print("{:,}".format(12345678901))  # 输出：12,345,678,901
```

以 `{0:6.2f}` 为例：1/3 保留两位小数得到 `0.33`，共 4 个字符。宽度要求 6，数字默认右对齐，所以左边补 2 个空格。

`{:,}` 表示每三位加一个逗号，叫千分位格式。

#### 默认对齐方式

不写对齐方式时，**字符串默认左对齐，数字默认右对齐**。下面用方括号标出边界，方便看清空格。

```python
print("[{:8s}]".format("this"))  # 输出：[this    ]
print("[{:8d}]".format(1234))    # 输出：[    1234]
```

作业里有两道判断题故意把这两个方向写反了。`{:8s}` 的空格补在右边，`{:8d}` 的空格补在左边。

#### 补零

填充字符写 `0`，就在左边补零：

```python
print("{:08.2f}".format(3.14159))         # 输出：00003.14
print("{:>08s}".format(bin(31)[2:]))      # 输出：00011111
```

第二行的计算过程：

1. `bin(31)` 得到 `"0b11111"`。`0b` 是二进制的前缀。
2. `[2:]` 去掉前两个字符，得到 `"11111"`，共 5 个字符。
3. `>08s` 表示右对齐、宽度 8、用 0 补。左边补 3 个 0，得到 `00011111`。

#### 用宽度对齐成表格

每个数都占相同的宽度，打印出来就能上下对齐。

```python
print("{0:10.2f}{1:10.2f}".format(135.877, 3672.148))
print("{0:10.2f}{1:10.2f}".format(6.345, 375.872))
print("{0:10.2f}{1:10.2f}".format(77.8, 577.888))
```

输出：

```text
    135.88   3672.15
      6.34    375.87
     77.80    577.89
```

`6.345` 保留两位得到 `6.34` 而不是 `6.35`。原因是小数在计算机里不能精确保存，`6.345` 实际存的是 `6.34499999...`，所以舍去了。

```python
print("{:.20f}".format(6.345))  # 输出：6.34499999999999975131
```

#### f 字符串（补充）

f 字符串是 `format()` 的简写。在字符串前加 `f`，花括号里直接写变量或表达式，冒号后的格式要求和 `format()` 一样。

```python
name, score = "Li", 92.5
print(f"{name}: {score:.1f}")  # 输出：Li: 92.5
print(f"{31:08b}")             # 输出：00011111
```

要输出花括号本身，在模板里连写两个：

```python
print("{{{}}}".format(5))  # 输出：{5}
print(f"{{x}}")            # 输出：{x}
```

### 例：求 4 个字符串的最大长度

```python
length = 0
for i in range(4):
    a = len(input())
    if a > length:
        length = a
print(length)
```

示例输入：

```text
blue
yellow
red
green
```

输出：

```text
6
```

`length` 记录“到目前为止见过的最大长度”。每读一行就比较一次：

| 第几轮 | 读入 | a | a > length 吗 | 本轮结束时 length |
| --- | --- | --- | --- | --- |
| 开始前 |  |  |  | 0 |
| 1 | blue | 4 | 是 | 4 |
| 2 | yellow | 6 | 是 | 6 |
| 3 | red | 3 | 否 | 6 |
| 4 | green | 5 | 否 | 6 |

## 3.3 列表和元组使用

### 列表是什么

列表是可以修改的序列。用方括号把元素括起来，元素之间用逗号分隔。同一个列表里的元素可以是不同类型。

前面讲的下标、切片、`+`、`*`、`in`、`len()` 等序列操作，列表都能用。此外，列表还可以增加、删除、修改元素。

```python
a = []
print(a)                      # 输出：[]
print(list("hello"))          # 输出：['h', 'e', 'l', 'l', 'o']
print(list(range(1, 10, 2)))  # 输出：[1, 3, 5, 7, 9]
L = [123, "abc", True]
print(L)                      # 输出：[123, 'abc', True]
```

- `[]` 是空列表，里面一个元素也没有。
- `list()` 把别的序列转换成列表。字符串会被拆成一个个字符。
- `L = [123, "abc", True]` 是正确的语句，列表里可以混放整数、字符串和布尔值。

判断列表是否为空，可以写 `len(lst) == 0`，也可以写 `not lst`：

```python
lst = []
print(len(lst) == 0)  # 输出：True
print(not lst)        # 输出：True
```

空列表在条件里被当作假，所以 `not lst` 为真。

列表的元素也可以是列表，这样就构成了二维列表，像一张表格。`matrix[0][0]` 表示第 0 行第 0 列的元素。4.5 节会详细讲。

### 修改元素：赋值、del 和切片赋值

和字符串不同，列表的元素可以直接修改。

```python
a = [1, 3, 5, 7, 11]
a[0] = 2
print(a)     # 输出：[2, 3, 5, 7, 11]
name = ["Alice", "Kim", "Karl", "John"]
del name[2]
print(name)  # 输出：['Alice', 'Kim', 'John']
```

- `a[0] = 2` 把下标 0 的元素改成 2。
- `del name[2]` 删除下标 2 的元素 `"Karl"`。后面的元素自动往前补位。

**切片赋值**是给一段切片赋一个新列表，用新列表替换掉这一段。新旧两段的长度可以不同。

```python
name = list("Perl")
name[2:] = list("ar")
print(name)  # 输出：['P', 'e', 'a', 'r']
a = [1, 2, 3, 4, 5]
a[1:3] = [8, 9, 10]
print(a)     # 输出：[1, 8, 9, 10, 4, 5]
del a[1:3]
print(a)     # 输出：[1, 10, 4, 5]
```

逐步看 `a` 的变化：

| 语句 | 做了什么 | a 的值 |
| --- | --- | --- |
| `a = [1, 2, 3, 4, 5]` | 创建列表 | `[1, 2, 3, 4, 5]` |
| `a[1:3] = [8, 9, 10]` | 下标 1、2 的两个元素换成三个新元素 | `[1, 8, 9, 10, 4, 5]` |
| `del a[1:3]` | 删除下标 1、2 的元素 8 和 9 | `[1, 10, 4, 5]` |

### 列表的常用方法

列表的很多方法会**原地修改**列表。“原地修改”的意思是直接改动原来那个列表，不产生新列表。这类方法的返回值是 `None`。`None` 是 Python 里表示“什么都没有”的特殊值。

| 方法 | 作用 | 返回值 |
| --- | --- | --- |
| `append(x)` | 在末尾加一个元素 x | None |
| `extend(seq)` | 把 seq 里的元素逐个加到末尾 | None |
| `insert(i, x)` | 在下标 i 处插入 x | None |
| `remove(x)` | 删除第一个等于 x 的元素 | None |
| `pop(i)` | 删除下标 i 的元素，不写 i 就删最后一个 | 被删除的元素 |
| `reverse()` | 把列表倒过来 | None |
| `sort()` | 把列表从小到大排好 | None |
| `index(x)` | 找 x 第一次出现的下标 | 下标 |
| `count(x)` | 数 x 出现了几次 | 次数 |
| `copy()` | 复制出一个新列表 | 新列表 |

#### append 和 extend

```python
a = [2, 3, 5]
a.append([13, 17])
print(a)  # 输出：[2, 3, 5, [13, 17]]
b = [2, 3, 5]
b.extend([13, 17])
print(b)  # 输出：[2, 3, 5, 13, 17]
```

`append()` 把参数**整体**当成一个元素加到末尾，所以 `[13, 17]` 成了 `a` 的一个元素。`extend()` 把参数里的元素**逐个**加到末尾。

把 5 加到列表末尾，用的是 `lst.append(5)`。列表没有 `add()`、`addLast()` 之类的方法。

#### insert

```python
a = [2, 3, 5, 6, 11]
a.insert(2, 4)
print(a)  # 输出：[2, 3, 4, 5, 6, 11]
a.insert(12, 13)
print(a)  # 输出：[2, 3, 4, 5, 6, 11, 13]
```

`insert(2, 4)` 把 4 放到下标 2 的位置，原来下标 2 及后面的元素都往后挪一格。指定的位置 12 超出了列表长度，就加到最后，不会报错。

#### remove

```python
lst = [3, 4, 5, 6, 5, 4, 3]
lst.remove(3)
print(lst)     # 输出：[4, 5, 6, 5, 4, 3]
print(lst[0])  # 输出：4
lst.remove(9)  # 报错：ValueError: list.remove(x): x not in list
```

`remove(3)` 只删除**第一个** 3，末尾那个 3 还在。要删除的值不在列表里时会报错。

注意区分：`remove(x)` 按**值**删除，`del lst[i]` 和 `pop(i)` 按**下标**删除。

#### pop

```python
a = [2, 3, 5, 7, 11]
print(a.pop())   # 输出：11
print(a.pop(2))  # 输出：5
print(a)         # 输出：[2, 3, 7]
```

| 语句 | 删除的元素 | 删除后的 a |
| --- | --- | --- |
| 开始 |  | `[2, 3, 5, 7, 11]` |
| `a.pop()` | 最后一个，11 | `[2, 3, 5, 7]` |
| `a.pop(2)` | 下标 2，5 | `[2, 3, 7]` |

作业题 `list(range(2, 12, 2))[:-2].pop()` 可以一步步拆开算：

```python
a = list(range(2, 12, 2))
print(a)        # 输出：[2, 4, 6, 8, 10]
b = a[:-2]
print(b)        # 输出：[2, 4, 6]
print(b.pop())  # 输出：6
```

#### reverse 和切片 [::-1]

两者都能得到倒序，但做法不同：

```python
a = [1, 2, 3]
b = a[::-1]
print(a, b)  # 输出：[1, 2, 3] [3, 2, 1]
r = a.reverse()
print(a, r)  # 输出：[3, 2, 1] None
```

- `a[::-1]` 生成一个新列表，原列表 `a` 不变。
- `a.reverse()` 直接把 `a` 倒过来，返回 `None`。

所以小测里“`a[::-1]` 和 `a.reverse()` 是一样的”这一说法是错误的。

#### sort 和 sorted

```python
a = [3, 1, 2]
b = sorted(a)
print(a, b)  # 输出：[3, 1, 2] [1, 2, 3]
r = a.sort()
print(a, r)  # 输出：[1, 2, 3] None
a.sort(reverse=True)
print(a)     # 输出：[3, 2, 1]
```

- `sorted(a)` 是函数，返回排好序的新列表，`a` 不变。
- `a.sort()` 是方法，直接把 `a` 排好序，返回 `None`。
- 加上 `reverse=True` 就是从大到小排。

作业里有一题这样写：

```python
a = "c d e a".split(" ")
for i in a.sort():  # 报错：TypeError: 'NoneType' object is not iterable
    print(i, end=" ")
```

`a.sort()` 的返回值是 `None`，`for` 无法遍历 `None`，所以程序报错，什么也不会输出。正确写法是先排序，再遍历列表本身：

```python
a = "c d e a".split(" ")
a.sort()
for i in a:
    print(i, end=" ")
```

输出：

```text
a c d e
```

也可以直接写 `for i in sorted(a):`。同样的道理，`a = a.sort()` 会让 `a` 变成 `None`，不要这样写。

### 列表的复制

`id()` 返回一个数据的身份编号。两个变量的 `id()` 相同，说明它们指向同一个数据。`a is b` 和 `id(a) == id(b)` 的意思一样。

```python
a = [1, 2, 3, 4]
b = a
print(id(a) == id(b))  # 输出：True
c = a.copy()
print(id(a) == id(c))  # 输出：False
d = a[:]
print(id(a) == id(d))  # 输出：False
b[2] = 5
c[2] = 6
d[2] = 7
print(a, b, c, d)      # 输出：[1, 2, 5, 4] [1, 2, 5, 4] [1, 2, 6, 4] [1, 2, 7, 4]
```

- `b = a` 没有复制，`b` 和 `a` 是同一个列表。改 `b` 就是改 `a`。
- `a.copy()` 和 `a[:]` 都复制出一个新列表。改 `c` 或 `d` 不影响 `a`。

#### 浅拷贝

`copy()` 和 `[:]` 只复制最外面一层，这叫**浅拷贝**。如果列表里的元素本身也是列表，新旧两个外层列表会共用这些内层列表。

```python
a = [[1], [2]]
c = a.copy()
a[0].append(3)
print(c)     # 输出：[[1, 3], [2]]
a[1] = [9]
print(a, c)  # 输出：[[1, 3], [9]] [[1, 3], [2]]
```

运行过程：

1. `c = a.copy()` 复制出一个新的外层列表 `c`。但 `c[0]` 和 `a[0]` 仍是同一个内层列表 `[1]`。
2. `a[0].append(3)` 修改的是这个共用的内层列表，所以 `c` 里也能看到 3。
3. `a[1] = [9]` 是让 `a` 的第 2 个位置换成一个全新的列表，这只改了 `a` 的外层，`c[1]` 仍是 `[2]`。

`[[0] * 3] * 2` 也有类似问题，4.5 节会讲。

### 字符串和列表互相转换：split 和 join

#### split：把字符串拆成列表

`split(sep)` 在每个分隔符 `sep` 处把字符串切开，得到一个字符串列表。不写参数时，按空白切开，并且连续的多个空格只算一个。

```python
date = "3/11/2018"
print(date.split("/"))                 # 输出：['3', '11', '2018']
print("John Johnson".split())          # 输出：['John', 'Johnson']
print("This    is a  pen   ".split())  # 输出：['This', 'is', 'a', 'pen']
print("3//11//2018".split("/"))        # 输出：['3', '', '11', '', '2018']
print(len("3//11//2018".split("/")))   # 输出：5
print("a  b".split(" "))               # 输出：['a', '', 'b']
```

`"3//11//2018".split("/")` 的过程：每遇到一个 `/` 就切一刀。两个 `/` 紧挨着，中间什么也没有，切出来就是空字符串 `''`。4 个 `/` 切出 5 段，所以长度是 5。

| 段 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| 内容 | `'3'` | `''` | `'11'` | `''` | `'2018'` |

对比最后一行：`split(" ")` 指定了一个空格做分隔符，连续两个空格之间也会切出空字符串。`split()` 不写参数则不会。读入一行用空格分隔的数据时，一般用不带参数的 `split()`。

例 3-2 统计英文句子的单词数，就是利用这一点：

```python
sentence = "This    is a  pen   "
words = sentence.split()
print(len(words))  # 输出：4
```

#### join：把列表连成字符串

`分隔符.join(列表)` 把列表里的字符串连起来，相邻两个元素之间插入分隔符。

```python
a = ["hello", "good", "boy", "wii"]
print(" ".join(a))               # 输出：hello good boy wii
print(":".join(a))               # 输出：hello:good:boy:wii
print("".join(["a", "1", "B"]))  # 输出：a1B
```

`join()` 只在**相邻元素之间**加分隔符，开头和结尾都不加。这和用循环拼接不一样：

```python
lst = ["1", "2", "3"]
s1 = ""
for c in lst:
    s1 = s1 + c + " "
s2 = " ".join(lst)
print(repr(s1))  # 输出：'1 2 3 '
print(repr(s2))  # 输出：'1 2 3'
print(s1 == s2)  # 输出：False
print("12 " * 3 == " ".join(["12", "12", "12"]))  # 输出：False
```

- 循环每次都在后面加一个空格，所以 `s1` 末尾多了一个空格。
- `"12 " * 3` 得到 `"12 12 12 "`，末尾也有空格。`join()` 得到的 `"12 12 12"` 没有，两者不相等。

`join()` 要求列表里的元素**全部是字符串**。数字列表要先用 `map(str, ...)` 转换：

```python
nums = [1, 2, 3]
print(" ".join(map(str, nums)))  # 输出：1 2 3
print(" ".join(nums))            # 报错：TypeError: sequence item 0: expected str instance, int found
```

#### 例：读入一行整数并排序

例 3-3：在一行中输入若干个整数，用空格分隔，从小到大排序后输出。

```python
nums = input()
numl = [int(n) for n in nums.split()]
numl.sort()
print(numl)
```

示例输入：

```text
5 -76 8 345 67
```

输出：

```text
[-76, 5, 8, 67, 345]
```

1. `input()` 读入的是字符串 `"5 -76 8 345 67"`。
2. `nums.split()` 拆成字符串列表 `['5', '-76', '8', '345', '67']`。
3. 列表推导式对每一项调用 `int()`，得到整数列表。
4. `sort()` 把整数从小到大排好。

常见错误：忘了转成整数就排序。字符串是逐个字符比较的，`"345"` 的第一个字符 `"3"` 比 `"5"` 小，所以排在前面：

```python
print(sorted("5 -76 8 345 67".split()))  # 输出：['-76', '345', '5', '67', '8']
```

#### 例：逐个读入，组成列表

先建一个空列表，每读一个就用 `append()` 加进去：

```python
lst = []
for i in range(3):
    lst.append(input())
print(lst)
```

示例输入：

```text
a
b
c
```

输出：

```text
['a', 'b', 'c']
```

用列表推导式可以写成一行，效果相同：

```python
lst = [input() for i in range(3)]
print(lst)
```

示例输入：

```text
a
b
c
```

输出：

```text
['a', 'b', 'c']
```

#### 例：过滤出十六进制字符

小测原题：输入一行字符串，去掉不是十六进制数字的字符（十六进制数字是 0–9、a–f、A–F），把剩下的字符串转换成十进制数输出。

```python
s = input()
lst = [t for t in s if "0" <= t <= "9" or "a" <= t <= "f" or "A" <= t <= "F"]
news = "".join(lst)
print(news)
print(int(news, 16))
```

示例输入：

```text
_ahg1*B
```

输出：

```text
a1B
2587
```

逐个字符检查：

| 字符 | _ | a | h | g | 1 | * | B |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 是否保留 | 否 | 是 | 否 | 否 | 是 | 否 | 是 |

保留下来的字符组成列表 `['a', '1', 'B']`，再用 `"".join()` 连成 `"a1B"`。`int(news, 16)` 把它当作十六进制数转成整数：a 是 10，B 是 11，所以结果是 10×256 + 1×16 + 11 = 2587。

字符之间直接比大小，比的就是它们的 Unicode 编码。课件里用 `ord(t)` 比较，效果一样。

#### 把列表切成等长的几段

```python
lst = [1, 2, 3, 4, 5, 6, 7]
n = 3
print([lst[i:i + n] for i in range(0, len(lst), n)])  # 输出：[[1, 2, 3], [4, 5, 6], [7]]
```

`range(0, 7, 3)` 依次给出 0、3、6，于是分别切出 `lst[0:3]`、`lst[3:6]`、`lst[6:9]`。最后一段越界会自动截断，只剩 `[7]`。

#### 按条件筛选列表

要删除列表中所有出现了不止一次的元素，不要一边遍历一边删除（原因见 4.3 节），而是用列表推导式生成一个新列表：

```python
seq = [1, 2, 7, 3, 4, 3, 2, 7, 4, 5, 6, 5, 4, 3]
seq = [x for x in seq if seq.count(x) < 2]
print(seq)  # 输出：[1, 6]
```

`seq.count(x) < 2` 表示 `x` 只出现了一次。只有 1 和 6 满足条件。

### 元组

**元组**是不能修改的序列。它像列表一样能装任意类型、任意数量的数据，但创建后不能增加、删除、修改元素，也不能排序。

为什么需要元组：有些数据不应该被改动，例如一个点的坐标、一个学生的学号和姓名。用元组存放，可以防止程序不小心改掉它们。

元组用圆括号表示，元素之间用逗号分隔。

```python
d = (100, 20)
print(d)                          # 输出：(100, 20)
a = tuple([2, 3, 5, 7, 11])
print(a)                          # 输出：(2, 3, 5, 7, 11)
single = (3,)
not_tuple = (3)
print(type(single), type(not_tuple))  # 输出：<class 'tuple'> <class 'int'>
p = 3, 4
print(p)                          # 输出：(3, 4)
```

- `tuple()` 把其他序列转换成元组。
- 只有一个元素的元组必须在元素后面加逗号，写成 `(3,)`。不加逗号的 `(3)` 只是带括号的整数 3。`type()` 可以查看一个值的类型。
- 真正决定元组的是逗号。`3, 4` 不写括号也是元组。前面的拆包 `a, b = b, a`，右边就是一个元组。

元组可以使用所有不修改内容的序列操作，例如下标、切片、`in`、`len()`、`count()`、`index()`。修改它就会报错：

```python
t = (1, 2, 3)
print(t[1:])                   # 输出：(2, 3)
print(t.count(2), t.index(3))  # 输出：1 2
t[0] = 9                       # 报错：TypeError: 'tuple' object does not support item assignment
```

`append()`、`insert()`、`remove()`、`sort()` 和 `del` 语句都不能用于元组。

元组里如果放了一个列表，元组不能换掉这个列表，但列表自身仍然可以修改：

```python
t = (1, [2, 3])
t[1].append(4)
print(t)  # 输出：(1, [2, 3, 4])
```

元组的第 2 个位置始终是同一个列表。改变的是这个列表的内容，元组本身没有变。

#### 例：字符和位置一起排序

输入一个字符串，把每个字符和它的下标组成元组，排序后输出。

```python
s = input()
lst = [(s[index], index) for index in range(len(s))]
lst.sort()
print(lst)
```

示例输入：

```text
hello
```

输出：

```text
[('e', 1), ('h', 0), ('l', 2), ('l', 3), ('o', 4)]
```

1. 列表推导式生成 `[('h', 0), ('e', 1), ('l', 2), ('l', 3), ('o', 4)]`。
2. 元组比大小时，先比第一个元素。第一个元素相同，再比第二个元素。
3. 所以按字母顺序排好，两个 `'l'` 再按下标 2、3 排。

作业里“输出最大字符及其索引”一题也用这个办法：排好序后，最后一个元组就是最大字符，且相同字符中下标最大的那个。

#### 例：用列表加元组表示二维表

列表的每个元素是一个元组，每个元组是表格的一行。

```python
students = [(3180102988, "褚好"),
            (3170102465, "王凯亮"),
            (3160104456, "李永")]
for row in students:              # 按行取
    print(row[0], row[1])
for id, name in students:         # 按行拆包
    print(id, name)
for index in range(len(students)):  # 按下标取
    print(students[index][0], students[index][1])
```

输出：

```text
3180102988 褚好
3170102465 王凯亮
3160104456 李永
3180102988 褚好
3170102465 王凯亮
3160104456 李永
3180102988 褚好
3170102465 王凯亮
3160104456 李永
```

三种写法输出完全一样：

- 第一种：`row` 依次是每个元组，`row[0]` 是学号，`row[1]` 是姓名。
- 第二种：每次取出一个元组后，直接拆包给 `id` 和 `name`。
- 第三种：`index` 依次是 0、1、2。`students[index]` 取出第 `index` 行，再用 `[0]`、`[1]` 取字段。

作业和小测的填空题，答案分别是 `id,name` 和 `students[index][0],students[index][1]`。

## 3.4 随机函数库 random

### 什么是伪随机数

计算机按照固定的算法生成“看起来随机”的数。只要算法的起点相同，生成的数也完全相同，所以叫**伪随机数**。这个起点叫**种子**。

Python 的 `random` 模块用来生成伪随机数。使用前要先写 `import random`。

| 函数 | 作用 | 范围 |
| --- | --- | --- |
| `random.random()` | 随机小数 | 大于等于 0，小于 1 |
| `random.uniform(a, b)` | a 和 b 之间的随机小数 | a 到 b |
| `random.randint(a, b)` | a 和 b 之间的随机整数 | **包含** a 和 b |
| `random.randrange(a, b, step)` | 从 `range(a, b, step)` 里随机取一个 | 不含 b |
| `random.choice(seq)` | 从序列里随机取一个元素 | |
| `random.shuffle(lst)` | 把列表顺序随机打乱 | 原地修改，返回 None |
| `random.sample(seq, k)` | 从序列里随机取 k 个不同位置的元素 | 返回新列表 |
| `random.seed(n)` | 设定种子 | |

### 固定种子，结果就能重复

不设种子时，每次运行的结果都不同。设定相同的种子后，后面产生的随机数序列完全相同。

```python
import random
random.seed(2)
print(random.random())        # 输出：0.9560342718892494
print(random.randint(1, 10))  # 输出：1
random.seed(2)
print(random.random())        # 输出：0.9560342718892494
print(random.randint(1, 10))  # 输出：1
```

第二次 `random.seed(2)` 把起点拨回原处，所以又得到了同样的两个数。调试程序时，固定种子能让每次运行的结果一样。

### 各函数举例

下面的程序固定了种子 10，所以每次运行输出相同。去掉 `random.seed(10)` 后，每次运行结果都会不同。

```python
import random
random.seed(10)
print(random.uniform(1, 10))
print(random.randint(20, 30))
print(random.randrange(10, 30, 2))
print(random.choice([3, 78, 43, 7]))
l = ["A", 1, 78, "b"]
print(random.shuffle(l))
print(l)
print(random.sample([1, 4, 5, 89, 7], 3))
print(random.sample("This is a sample", 5))
```

输出：

```text
6.142623352209221
26
24
3
None
['A', 78, 'b', 1]
[5, 4, 1]
['e', 'i', 'h', 's', 'a']
```

- `randrange(10, 30, 2)` 只会从 10、12、14、……、28 里取。
- `print(random.shuffle(l))` 打印出 `None`，因为 `shuffle()` 原地打乱列表，没有返回值。要看打乱的结果，应该打印 `l`。
- `sample()` 每次从不同位置取，不会把同一个位置取两次。所以 `sample([1, 4, 5, 89, 7], 3)` 的三个数互不相同。

### 常见错误

**randint 两端都包含。** 要得到 0 到 100（含 100）的随机整数，写 `random.randint(0, 100)`。而 `randrange(0, 100)` 取不到 100。

**用 random() 凑整数。** 小测有一题：`int(random.random() * 90) + 10` 能否产生两位正整数。逐步看范围：

| 表达式 | 最小可能值 | 最大可能值 |
| --- | --- | --- |
| `random.random()` | 0 | 比 1 小一点 |
| `random.random() * 90` | 0 | 比 90 小一点 |
| `int(random.random() * 90)` | 0 | 89 |
| `int(random.random() * 90) + 10` | 10 | 99 |

范围是 10 到 99，正好是所有两位正整数，所以说法正确。实际写程序时，直接用 `random.randint(10, 99)` 更清楚。

**shuffle 没有返回值。** 写 `l = random.shuffle(l)` 会让 `l` 变成 `None`。

### 例 3-4：掷硬币

掷 10000 次硬币，用 1 表示正面，0 表示反面，统计正面的比例。

```python
import random
random.seed(1)
test = [random.randint(0, 1) for i in range(10000)]
print(sum(test) / len(test))  # 输出：0.4945
```

1. 列表推导式调用 10000 次 `randint(0, 1)`，得到 10000 个 0 或 1。
2. `sum(test)` 就是 1 的个数，即正面次数。
3. 除以总次数 `len(test)`，得到正面的比例，接近 0.5。

这里固定了种子，所以输出总是这个值。不设种子时，每次结果略有不同。

### 例 3-5：随机生成 8 位密码

密码由数字和字母组成。

```python
import random
random.seed(5)
digits = [chr(i) for i in range(48, 58)]
ascii_letters = [chr(i) for i in range(65, 91)] + [chr(i) for i in range(97, 123)]
num_of_numeric = random.randint(1, 7)
num_of_letter = 8 - num_of_numeric
numerics = [random.choice(digits) for i in range(num_of_numeric)]
letters = [random.choice(ascii_letters) for i in range(num_of_letter)]
all_chars = numerics + letters
random.shuffle(all_chars)
print("".join(all_chars))  # 输出：7Px08p54
```

1. `chr()` 把编码转成字符。编码 48 到 57 是 `'0'` 到 `'9'`，65 到 90 是大写字母，97 到 122 是小写字母。
2. 随机决定数字的个数（1 到 7 个），剩下的位数给字母。
3. 用 `choice()` 分别挑出数字和字母，再用 `+` 合并成一个列表。
4. `shuffle()` 打乱顺序，否则数字总在前面。
5. `"".join()` 把字符列表连成字符串。

固定种子 5 时输出如上。不设种子时，每次生成的密码都不同。

## 本章小结

- 字符串、列表、元组都是序列，下标从 0 开始，负下标从末尾往前数，单个下标越界会报 `IndexError`。
- 切片 `seq[start:stop:step]` 含起点、不含终点，越界时自动截断而不报错，`[::-1]` 得到倒序的新序列。
- 字符串和元组是不可变类型，列表是可变类型。
- 字符串方法不会改动原字符串，结果要赋给变量才能保留，调用方法必须写括号。
- `find()` 找不到返回 -1，`index()` 找不到会报错，判断“在不在”用 `in` 最直接。
- `split()` 把字符串拆成列表，`join()` 只在相邻元素之间加分隔符，且要求元素都是字符串。
- `append()`、`sort()`、`reverse()` 等方法原地修改列表并返回 `None`，`sorted()` 和切片则返回新列表。
- `b = a` 不复制列表，`a.copy()` 和 `a[:]` 只复制最外层。
- 拆包先算完右边再赋值，带星号的变量总是得到列表。
- `random.randint(a, b)` 两端都包含，`random.seed()` 固定种子后随机结果可以重复。

<div class="chapter-links"><a href="../assignments/homework-03.html">第3章作业 →</a><a href="../quizzes/quiz-02.html">第二次上机小测 →</a><a href="./chapter-04.html">第4章 →</a></div>
