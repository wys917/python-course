---
title: 第7章 文件和异常
eyebrow: CHAPTER 07
chapter: true
code: 第7章
---

<div class="chapter-source">依据第7章课件整理。理论考试只考 7.1、7.2，7.3、7.4 不考；本章不考编程题。</div>

## 7.1 文件读写

### 文件是什么

文件是保存在硬盘、U 盘等设备上的一段数据。

程序运行时，变量都放在内存里。程序一结束，或者一断电，内存里的数据就没了。文件不一样，存进去的内容可以长期保留，下次还能再读出来。所以要长期保存成绩、日志这类数据，就要写进文件。

课件把文件分成两种：

- **文本文件**：内容是文字，用记事本打开能直接看懂，例如 `.txt`、`.py`、`.csv`。
- **二进制文件**：内容是特殊格式的数据，用记事本打开是乱码，例如图片、Word 文档、可执行程序。

### 读写文件的三个步骤

操作文件总是三步：

1. 打开文件。
2. 读或写数据。
3. 关闭文件。

下面先写一个文件，再把它读出来：

```python
f = open("hello.txt", "w", encoding="utf-8")
f.write("你好\n")
f.write("Python\n")
f.close()

f = open("hello.txt", "r", encoding="utf-8")
text = f.read()
f.close()
print(repr(text))  # 输出：'你好\nPython\n'
```

逐行看它怎么运行：

1. `open("hello.txt", "w", encoding="utf-8")` 打开文件。`"w"` 表示要写入。文件不存在，就新建一个。
2. `open()` 返回一个**文件对象**，存进变量 `f`。文件对象可以理解成程序手里拿着的“文件把手”，之后的读写都通过它进行。
3. `f.write("你好\n")` 把字符串写进文件。`\n` 是换行符。
4. `f.close()` 关闭文件。关闭后，内容才保证真正存进了硬盘。
5. 再用 `"r"`（读取）模式打开同一个文件，`f.read()` 把全部内容读成一个字符串。
6. `repr(text)` 把字符串原样显示出来，换行符显示成 `\n`，方便看清文件里到底有什么。

### open 函数

格式是：

```python
fileobj = open(filename, mode, encoding=...)
```

- `filename`：文件名，也可以带路径。只写文件名时，Python 在“当前工作目录”里找。当前工作目录是运行程序时所在的文件夹，不一定是 `.py` 文件所在的文件夹。
- `mode`：**文件模式**，一个字符串，说明要怎样打开文件。
- `encoding`：编码，后面单独讲。

文件模式的第一个字母说明“做什么”，第二个字母说明“文件类型”：`t` 表示文本文件（可以省略），`b` 表示二进制文件。所以 `"r"` 和 `"rt"` 一样，`"rb"` 表示以二进制方式读。

| 模式 | 含义 | 文件不存在时 | 文件已存在时 |
| --- | --- | --- | --- |
| `r` | 读取（默认模式） | 报错 `FileNotFoundError` | 从头开始读 |
| `w` | 写入 | 新建文件 | **先清空原内容**，再写 |
| `a` | 追加 | 新建文件 | 保留原内容，写到末尾 |
| `x` | 新建并写入 | 新建文件 | 报错 `FileExistsError` |

下面三个字母不能单独使用，要加在上面四个字母后面：

| 附加字母 | 含义 | 例子 |
| --- | --- | --- |
| `b` | 二进制模式，读写的是字节，不是字符串 | `rb`、`wb` |
| `t` | 文本模式，默认就是文本，可以省略 | `rt` 等于 `r` |
| `+` | 既能读又能写，文件存不存在的规则同第一个字母 | `r+`、`w+` |

`w` 和 `a` 的区别最容易考。看这个例子：

```python
f = open("log.txt", "w", encoding="utf-8")
f.write("第一行\n")
f.close()

f = open("log.txt", "w", encoding="utf-8")
f.write("第二行\n")
f.close()

f = open("log.txt", "a", encoding="utf-8")
f.write("第三行\n")
f.close()

f = open("log.txt", "r", encoding="utf-8")
print(f.read(), end="")
f.close()
```

```text
第二行
第三行
```

运行过程：

1. 第一次用 `w` 打开，写入“第一行”。
2. 第二次又用 `w` 打开。`w` 会先把文件清空，所以“第一行”没了，文件里只剩“第二行”。
3. 第三次用 `a` 打开。`a` 保留原内容，把“第三行”接在后面。
4. 最后读出来，只有两行。

用 `r` 打开不存在的文件会报错：

```python
f = open("nofile.txt", "r", encoding="utf-8")
```

运行时报错，最后一行是：

```text
FileNotFoundError: [Errno 2] No such file or directory: 'nofile.txt'
```

在 `log.txt` 已经存在时用 `x` 打开，也会报错：

```python
f = open("log.txt", "x", encoding="utf-8")
```

报错的最后一行是：

```text
FileExistsError: [Errno 17] File exists: 'log.txt'
```

常见错误：

- 想在文件后面添加内容，却用了 `w`，结果原来的内容全被清空。添加内容要用 `a`。
- 以为 `r` 模式下文件不存在会自动新建。只有 `w`、`a`、`x` 会新建文件。

### 文本模式和二进制模式

同一个文件，用文本模式和二进制模式读，得到的东西不一样。下面先用 GBK 编码写入一个文件，再分别读出来：

```python
f = open("7-1.txt", "w", encoding="gbk")
f.write("欢迎学习Python")
f.close()

f = open("7-1.txt", "rt", encoding="gbk")
print(f.read())
f.close()

f = open("7-1.txt", "rb")
print(f.read())
f.close()
```

```text
欢迎学习Python
b'\xbb\xb6\xd3\xad\xd1\xa7\xcf\xb0Python'
```

- 文本模式 `rt` 读出来的是字符串，中文正常显示。
- 二进制模式 `rb` 读出来的是**字节串**，前面带 `b`。每个汉字在 GBK 编码下占 2 个字节，显示成 `\xbb\xb6` 这样的形式。英文字母仍然直接显示。

二进制模式读写的是原始字节，不做文字转换，所以不能传 `encoding` 参数。

### 读取文件的方法

先准备一个成绩文件 `score.txt`，内容有三行：

```text
姓名 笔试 平时 实验
张三 65 85 76
李四 86 95 85
```

文件对象有一个“读到哪里了”的位置，就像看书时夹的书签。每读一次，书签就往后移。下面的例子按顺序调用几种读取方法：

```python
f = open("score.txt", "r", encoding="utf-8")
print(repr(f.read(2)))
print(repr(f.readline()))
print(repr(f.readline()))
print(f.readlines())
print(repr(f.read()))
f.close()
```

```text
'姓名'
' 笔试 平时 实验\n'
'张三 65 85 76\n'
['李四 86 95 85\n']
''
```

逐行解释：

1. `f.read(2)`：最多读 2 个字符，得到 `'姓名'`。文本模式下按字符计数，二进制模式下按字节计数。
2. 第一次 `f.readline()`：从书签位置读到这一行结束，得到第一行剩下的部分。注意结果末尾**带着换行符** `\n`。
3. 第二次 `f.readline()`：读出第二行。
4. `f.readlines()`：把剩下的所有行读出来，放进一个列表，每一行是一个元素，每个元素也带 `\n`。
5. 最后 `f.read()`：书签已经到文件末尾，没东西可读，返回空字符串 `''`。

| 方法 | 读多少 | 返回什么 |
| --- | --- | --- |
| `read()` | 剩下的全部内容 | 一个字符串 |
| `read(n)` | 最多 n 个字符（二进制模式为字节） | 一个字符串 |
| `readline()` | 一行 | 一个字符串，通常末尾带 `\n` |
| `readlines()` | 剩下的所有行 | 字符串列表 |

还可以直接用 `for` 循环遍历文件对象，每次循环得到一行。这种写法一次只读一行，文件很大时也不占太多内存。

```python
f = open("score.txt", "r", encoding="utf-8")
for line in f:
    print(line)
f.close()
```

```text
姓名 笔试 平时 实验

张三 65 85 76

李四 86 95 85

```

输出每行之间多了一个空行。原因是：`line` 本身末尾已经有一个 `\n`，`print()` 输出完又自动加一个换行，于是换了两次行。课件里用 `readlines()` 逐行打印，也是同样的效果。

解决办法是先去掉行末的换行符：

```python
f = open("score.txt", "r", encoding="utf-8")
for line in f:
    print(line.rstrip("\n"))
f.close()
```

```text
姓名 笔试 平时 实验
张三 65 85 76
李四 86 95 85
```

`rstrip("\n")` 去掉字符串右边的换行符。也常用 `strip()`，它会去掉两边所有空白字符。

### 写入文件的方法

- `write(s)`：把字符串 `s` 写进文件。
- `writelines(lines)`：把一个字符串列表里的元素依次写进文件。

两者都**不会自动换行**。需要换行时，要自己在字符串里加 `\n`。

```python
f = open("out.txt", "w", encoding="utf-8")
f.write("a")
f.write("b")
f.writelines(["c", "d"])
f.writelines(["e\n", "f\n"])
f.close()

f = open("out.txt", "r", encoding="utf-8")
print(repr(f.read()))  # 输出：'abcde\nf\n'
f.close()
```

`a`、`b`、`c`、`d`、`e` 全挤在一行，因为前面都没有写 `\n`。`writelines` 的名字里虽然有 lines，也不会在元素之间加换行。

另外，`write()` 只接受字符串。要写数字，先用 `str()` 转换，例如 `f.write(str(90))`。

### 例子：复制文件

课件的例子：把 `score.txt` 的内容复制到 `scoreback.txt`。复制时不需要关心有几行，用 `read()` 一次读完再一次写入即可。

```python
source = open("score.txt", "r", encoding="utf-8")
back = open("scoreback.txt", "w", encoding="utf-8")
s = source.read()
back.write(s)
source.close()
back.close()

f = open("scoreback.txt", "r", encoding="utf-8")
print(f.read(), end="")
f.close()
```

```text
姓名 笔试 平时 实验
张三 65 85 76
李四 86 95 85
```

### 例子：计算总评成绩

课件例题：每行是一个学生的成绩，总评 = 笔试 × 50% + 平时 × 25% + 实验 × 25%。把每个学生的总评加在行末，写进新文件。下面是简化版：

```python
f = open("score.txt", "r", encoding="utf-8")
fw = open("result.txt", "w", encoding="utf-8")
head = f.readline()
fw.write(head.rstrip("\n") + " 总评\n")
for line in f:
    items = line.split()
    total = int(items[1]) * 0.5 + int(items[2]) * 0.25 + int(items[3]) * 0.25
    fw.write(line.rstrip("\n") + " " + str(total) + "\n")
f.close()
fw.close()

f = open("result.txt", "r", encoding="utf-8")
print(f.read(), end="")
f.close()
```

```text
姓名 笔试 平时 实验 总评
张三 65 85 76 72.75
李四 86 95 85 88.0
```

运行过程：

1. `f.readline()` 先读走表头行。之后的 `for` 循环从第二行开始，不会再读到表头。
2. 给表头去掉换行符，加上“ 总评”，再补一个 `\n`，写进新文件。
3. 每一行用 `split()` 按空白切开，例如 `"张三 65 85 76\n"` 变成 `['张三', '65', '85', '76']`。
4. 切出来的都是字符串，要用 `int()` 转成整数才能计算。
5. 算出总评，用 `str()` 转回字符串，拼在原行后面，末尾加 `\n` 写入。

常见错误：

- 写入时忘记加 `\n`，所有学生挤在同一行。课件代码里专门注释了“要加换行 \n 否则内容均在同一行”。
- 直接拿 `items[1] * 0.5` 计算。`items[1]` 是字符串，字符串乘小数会报 `TypeError`。

### 用 with 自动关闭文件

忘记调用 `close()` 是常见问题。写入的内容可能还留在缓冲区里，没有真正存进文件。Python 提供 `with` 语句，代码块结束时自动关闭文件：

```python
with open("note.txt", "w", encoding="utf-8") as f:
    f.write("第一行\n")
    f.write("第二行\n")

with open("note.txt", "r", encoding="utf-8") as f:
    for line in f:
        print(line.strip())
```

```text
第一行
第二行
```

`with open(...) as f:` 的意思是：打开文件，把文件对象叫作 `f`，然后执行下面缩进的代码。缩进的代码执行完，文件自动关闭；即使中途出错，文件也会关闭。

可以验证文件确实关了：

```python
with open("score.txt", "r", encoding="utf-8") as f:
    first = f.readline()
print(first, end="")
print(f.closed)
```

```text
姓名 笔试 平时 实验
True
```

`f.closed` 为 `True`，说明离开 `with` 代码块后文件已经关闭。这之后再调用 `f.read()` 会报错。所以读写操作都要写在 `with` 的缩进里面。

课件中的例子都用 `open()` 加 `close()` 的写法，两种写法效果相同，`with` 更不容易忘记关闭。

### 文件编码

计算机里只存数字。**编码**是一套“文字和数字之间怎么对应”的规则。同一个汉字，在不同编码下存成的数字不同。

常见编码：

- **UTF-8**：国际通用编码，能表示世界上几乎所有文字。一个汉字通常占 3 个字节。
- **GBK、GB2312**：中文编码。GB2312 是国家标准，GBK 是它的扩展。一个汉字占 2 个字节。Windows 中文系统里常见的 CP936 与 GBK 基本相同。
- **ANSI**：Windows 记事本里的说法，指当前操作系统使用的编码。在中文 Windows 上一般就是 GBK。可以在命令提示符里用 `chcp` 命令查看。

读文件时用的编码必须和写文件时用的编码一致，否则会出错或乱码。打开 GBK 编码的文件要写：

```python
f = open("7-1.txt", "r", encoding="gbk")
```

前面的 `7-1.txt` 是用 GBK 写的。如果用 UTF-8 去读：

```python
f = open("7-1.txt", "r", encoding="utf-8")
print(f.read())
f.close()
```

运行时报错，最后一行是：

```text
UnicodeDecodeError: 'utf-8' codec can't decode byte 0xbb in position 0: invalid start byte
```

`UnicodeDecodeError` 意思是“按这套编码规则没法把字节还原成文字”。遇到这个错误，先考虑是不是编码写错了。

不写 `encoding` 时，Python 使用操作系统的默认编码。这个默认值在不同电脑上可能不同，例如 macOS 上通常是 UTF-8，较早版本的 Python 在中文 Windows 上通常是 GBK。为了在任何电脑上结果都一样，建议总是写明 `encoding`。

### 标准输入输出与重定向

程序平时从键盘读入，往屏幕输出。Python 的 `sys` 模块把这三个通道当作文件对象：

| 名称 | 含义 | 默认对应 |
| --- | --- | --- |
| `sys.stdin` | 标准输入 | 键盘 |
| `sys.stdout` | 标准输出 | 屏幕 |
| `sys.stderr` | 标准错误输出 | 屏幕 |

既然 `sys.stdin` 是文件对象，就可以对它用 `read()`、`readlines()`，像读文件一样读键盘输入。**重定向**是把输入或输出换个来源或去处，例如让程序从一个文件读入，而不是从键盘读入。在线评测系统（如 PTA）就是用重定向把测试数据交给程序的。

```python
import sys
lines = sys.stdin.readlines()
print(lines)
print("共", len(lines), "行")
```

把输入文件 `input.txt`（内容为两行：`3 5` 和 `hello`）重定向给这个程序：

```text
python3 demo.py < input.txt
```

输出：

```text
['3 5\n', 'hello\n']
共 2 行
```

`sys.stdin.readlines()` 会一直读到输入结束，而不是只读一行。从键盘输入时，要按 Ctrl+D（Windows 上按 Ctrl+Z 再回车）表示输入结束。

课件的词频统计例题用 `sys.stdin.read()` 读入全部文本，再截取到 `#` 为止：

```python
import sys
s = sys.stdin.read()
strs = s[:s.find("#")]
print(repr(strs))
print(strs.lower().split())
```

输入内容为：

```text
Hello hello
Python #这里不要
```

输出：

```text
'Hello hello\nPython '
['hello', 'hello', 'python']
```

`s.find("#")` 找到 `#` 的位置，切片 `s[:位置]` 取出它前面的内容。`lower()` 转成小写，`split()` 按空白切成单词列表。之后再用字典统计每个单词出现的次数，这部分属于第 6 章的内容。

## 7.2 异常处理

### 异常是什么

**异常**就是程序运行时出现的错误，例如除数为 0、下标越界、文件不存在。

发生异常时，如果程序没有处理它，Python 会打印错误信息，然后立刻停止运行。例如：

```python
short_list = [1, 72, 3]
print(short_list[6])
```

运行结果中的最后一行是：

```text
IndexError: list index out of range
```

最后一行冒号前面的 `IndexError` 是**异常类型**，说明出了哪一类错误。冒号后面是具体说明。完整的错误信息叫 Traceback，前面几行会指出错误发生在第几行。

一个程序要面对用户输入、文件等外部情况，难免出错。我们不希望一个错误就让整个程序崩溃，而是希望捕获错误，给出提示，然后继续运行。这就是**异常处理**。

### try-except：捕获异常

```python
short_list = [1, 72, 3]
position = 6
try:
    print(short_list[position])
    print("这一行不会执行")
except IndexError:
    print("索引应该在 0 和", len(short_list) - 1, "之间，但却是", position)
print("程序继续运行")
```

```text
索引应该在 0 和 2 之间，但却是 6
程序继续运行
```

运行过程：

1. 进入 `try` 块，执行 `short_list[6]`，下标越界，产生 `IndexError`。
2. `try` 块里出错位置**之后**的语句不再执行，所以“这一行不会执行”没有打印。
3. Python 去找能处理 `IndexError` 的 `except`，找到了，执行它下面的语句。
4. 异常被处理掉，程序接着执行 `try` 语句后面的代码，打印“程序继续运行”。

`try` 块里放可能出错的代码，`except` 块里放出错后要做的事。

### 完整格式：try、except、else、finally

```python
try:
    语句块1
except 异常类型1:
    语句块2
except 异常类型2:
    语句块3
except:
    语句块4
else:
    语句块5
finally:
    语句块6
```

各部分什么时候执行：

| 部分 | 什么时候执行 |
| --- | --- |
| `try` | 总是先执行。一旦某句出错，这一句后面的语句全部跳过 |
| `except 异常类型` | `try` 出错，且错误类型与它匹配时执行 |
| `except`（不写类型） | `try` 出错，且前面的 `except` 都不匹配时执行，相当于“其他所有错误” |
| `else` | `try` 块**没有出错**、完整执行完之后执行 |
| `finally` | **无论是否出错都执行**，放在最后 |

按情况对照：

| 情况 | `try` | 匹配的 `except` | `else` | `finally` | `try` 语句之后的代码 |
| --- | --- | --- | --- | --- | --- |
| 没有出错 | 全部执行 | 不执行 | 执行 | 执行 | 继续执行 |
| 出错，有匹配的 `except` | 执行到出错处为止 | 执行 | 不执行 | 执行 | 继续执行 |
| 出错，没有匹配的 `except` | 执行到出错处为止 | 无 | 不执行 | 执行 | 不执行，程序报错停止 |

几条规则：

- 多个 `except` 中**最多只执行一个**，即从上往下第一个匹配的。
- `except` 至少要有一个，或者有 `finally`。`else` 和 `finally` 可以不写。
- 顺序固定：`try` → `except` → `else` → `finally`。
- `finally` 常用来做“收尾”工作，例如关闭文件。

课件例 7-5，除数为 0 的异常处理，这里改写成函数，方便一次演示两种输入：

```python
def divide(x, y):
    try:
        result = x / y
    except ZeroDivisionError:
        print("division by zero!")
    else:
        print("result is", result)
    finally:
        print("executing finally clause")

divide(6, 4)
divide(5, 0)
```

```text
result is 1.5
executing finally clause
division by zero!
executing finally clause
```

- `divide(6, 4)`：`6 / 4` 没出错，跳过 `except`，执行 `else` 打印结果，再执行 `finally`。
- `divide(5, 0)`：`5 / 0` 产生 `ZeroDivisionError`，执行对应的 `except`，跳过 `else`，再执行 `finally`。

两种情况 `finally` 都执行了。

再看一个转换输入的例子，注意 `try` 中出错后的语句被跳过：

```python
def convert(text):
    try:
        n = int(text)
        print("转换成功")
    except ValueError:
        print("不是整数：", text)
    else:
        print("结果是", n)
    finally:
        print("--- 结束 ---")

convert("12")
convert("3.5")
```

```text
转换成功
结果是 12
--- 结束 ---
不是整数： 3.5
--- 结束 ---
```

`int("3.5")` 会出错。作业里考过：`int()` 只能转换形如 `"12"` 的整数字符串，遇到 `"3.5"` 这样带小数点的字符串会报 `ValueError`，不会先转小数再取整。出错后，“转换成功”这一句被跳过。

没有匹配的 `except` 时，`finally` 仍然执行，但异常没被处理，程序随后报错停止：

```python
try:
    print(10 / 0)
except ValueError:
    print("值错误")
finally:
    print("finally 执行了")
print("这一行不会执行")
```

输出先是：

```text
finally 执行了
```

然后打印错误信息，最后一行是：

```text
ZeroDivisionError: division by zero
```

除数为 0 产生的是 `ZeroDivisionError`，不是 `ValueError`，所以 `except ValueError` 不匹配。`finally` 照常执行，之后程序停止，最后一句 `print` 没有执行。

`finally` 的“一定执行”很强。即使 `try` 块里执行了 `return`，`finally` 也会在函数返回前执行：

```python
def f():
    try:
        return "try 里的 return"
    finally:
        print("finally 仍然执行")

print(f())
```

```text
finally 仍然执行
try 里的 return
```

### 多个 except 的匹配顺序

```python
def test(value):
    try:
        print(10 / int(value))
    except ValueError:
        print("ValueError：不是整数")
    except ZeroDivisionError:
        print("ZeroDivisionError：除数为零")
    except:
        print("其他错误")

test("2")
test("abc")
test("0")
test(None)
```

```text
5.0
ValueError：不是整数
ZeroDivisionError：除数为零
其他错误
```

- `"2"`：没出错，打印 `10 / 2` 的结果 `5.0`。
- `"abc"`：`int("abc")` 出错，匹配第一个 `except`。
- `"0"`：`10 / 0` 出错，匹配第二个 `except`。
- `None`：`int(None)` 产生 `TypeError`，前两个都不匹配，进入不写类型的 `except`。

异常类型之间有“大类包含小类”的关系。`Exception` 是几乎所有常见异常的大类，`ZeroDivisionError`、`ValueError` 都属于它。`except` 写大类时，属于这个大类的小类异常都能匹配。

因此 `except` 要**先写具体的小类，后写宽泛的大类**。如果顺序反了，小类的分支永远轮不到：

```python
try:
    print(10 / 0)
except Exception:
    print("Exception 分支")
except ZeroDivisionError:
    print("ZeroDivisionError 分支")
```

```text
Exception 分支
```

同理，不写类型的 `except:` 能匹配所有异常，只能放在所有 `except` 的最后。

### 常见的标准异常

标准异常是 Python 预先定义好的异常类型。

| 异常 | 常见原因 | 例子 |
| --- | --- | --- |
| `ValueError` | 类型对，但值不合法 | `int("3.5")`、`int("abc")` |
| `TypeError` | 类型不适合这个操作 | `"age" + 23` |
| `IndexError` | 序列下标越界 | `[1, 2, 3][5]` |
| `KeyError` | 字典里没有这个键 | `d["b"]`，而 `d` 中没有键 `"b"` |
| `NameError` | 使用了没有定义的变量名 | 变量名拼错 |
| `AttributeError` | 对象没有这个属性或方法 | `"abc".push(1)` |
| `ZeroDivisionError` | 除数为 0 | `1 / 0` |
| `FileNotFoundError` | 要读的文件不存在 | `open("nofile.txt")` |
| `OSError` | 操作系统相关的错误，包括文件找不到 | `FileNotFoundError` 是它的一种 |
| `AssertionError` | `assert` 的条件为假 | 见下文 |

`ValueError` 和 `TypeError` 容易混淆。`int("abc")` 的参数类型是字符串，`int()` 本来就接受字符串，只是这个字符串的内容不像整数，所以是 `ValueError`。`"age" + 23` 是字符串和整数相加，两种类型根本不能相加，所以是 `TypeError`。

课件例 7-6 用 `except OSError` 处理文件不存在的情况。因为 `FileNotFoundError` 属于 `OSError` 这个大类，所以能被匹配。下面把课件中“反复输入文件名”改成依次尝试列表中的文件名：

```python
def open_file(names):
    for filename in names:
        try:
            textfile = open(filename, "r", encoding="utf-8")
            return textfile
        except OSError:
            print("没有这个文件：", filename)

f = open_file(["abc.txt", "data.txt"])
print(f.readline(), end="")
f.close()
```

`data.txt` 存在，第一行是“第一行内容”；`abc.txt` 不存在。输出：

```text
没有这个文件： abc.txt
第一行内容
```

### 用 as 获取异常的详细信息

写成 `except 异常类型 as 变量名`，可以把异常对象存进变量。打印这个变量，就能看到错误的具体说明。

```python
short_list = [1, 2, 3]
for value in ["1", "5", "abc"]:
    try:
        position = int(value)
        print(short_list[position])
    except IndexError as err:
        print("Bad index:", position, "|", err)
    except Exception as other:
        print("Something else broke:", other)
```

```text
2
Bad index: 5 | list index out of range
Something else broke: invalid literal for int() with base 10: 'abc'
```

- `"1"`：正常，打印 `short_list[1]`，即 `2`。
- `"5"`：下标越界，`err` 里保存的说明是 `list index out of range`。
- `"abc"`：`int("abc")` 产生 `ValueError`，不是 `IndexError`，由 `except Exception` 接住，`other` 里是具体说明。

### raise：主动抛出异常

前面的异常都是 Python 自己发现的。有时候代码在语法上没错，但数据不符合我们的要求，例如半径是负数。这时可以用 `raise` 语句主动抛出一个异常：

```python
raise 异常类型("说明文字")
```

课件例子：

```python
def area(r):
    if r >= 0:
        return 3.14159 * r * r
    else:
        raise ValueError("参数错误，半径小于0")

for r in [2, -1]:
    try:
        print(area(r))
    except ValueError as msg:
        print(msg)
```

```text
12.56636
参数错误，半径小于0
```

运行过程：

1. `r = 2` 时，正常计算并返回面积。
2. `r = -1` 时，执行 `raise ValueError(...)`。函数立刻停止，不再往下执行，异常交给调用它的地方。
3. 调用处的 `try` 捕获到 `ValueError`，`msg` 中保存着 `raise` 时写的说明文字，打印出来。

`raise` 适合在函数里发现“不该出现的数据”时使用，让调用者决定怎么处理。

### assert：断言

`assert` 是**断言语句**。“断言”就是“我断定这个条件一定成立”。条件成立，什么都不做；条件不成立，就抛出 `AssertionError`。

```python
assert 表达式
```

等价于：

```python
if not 表达式:
    raise AssertionError
```

带说明文字的写法：

```python
assert 表达式1, 表达式2
```

等价于：

```python
if not 表达式1:
    raise AssertionError(表达式2)
```

课件例 7-8：

```python
def area(r):
    assert r > 0, "参数错误，半径小于0"
    return 3.14159 * r * r

for r in [2, -1]:
    try:
        print(area(r))
    except AssertionError as msg:
        print(msg)
```

```text
12.56636
参数错误，半径小于0
```

`r = -1` 时，条件 `r > 0` 为假，抛出 `AssertionError`，说明文字是逗号后面的字符串。

课件指出，`assert` 只在系统变量 `__debug__` 为 `True` 时有效。平时运行程序，`__debug__` 都是 `True`。如果用 `python -O` 这种“优化模式”运行，`__debug__` 为 `False`，所有 `assert` 语句都会被跳过。上面的程序在优化模式下，`r = -1` 不会报错，而是算出 `3.14159`。所以 `assert` 适合在开发时检查“自己的代码有没有写错”；检查用户输入这类必须做的判断，应该用 `if` 加 `raise`。

### 常见错误

- 以为 `try` 中出错后，后面的语句还会接着执行。实际上出错那一句之后的语句全部跳过。
- 把 `else` 和 `finally` 搞混。`else` 只在没出错时执行；`finally` 不管出没出错都执行。
- 以为有了 `try`，所有错误都能被处理。只有匹配的 `except` 才能处理；不匹配时程序照样停止。
- 把 `except Exception` 或不写类型的 `except:` 放在前面，导致后面具体的分支永远不执行。
- 用一个空的 `except:` 把所有错误都吞掉，又不打印任何提示。程序出了问题也看不出来，很难排查。

## 7.3 Pandas读写常见格式文件

本节不在考试范围内，只做简单介绍。

### 三类函数和第三方模块

课件把 Python 的函数分为三个层次：

- **内置函数**：不用 `import`，直接调用，如 `print()`、`len()`。
- **标准模块函数**：Python 自带，用 `import` 引入后调用，不用安装，如 `math` 模块。
- **第三方模块函数**：别人开发的模块，要先安装，再 `import`，如 Pandas。

第三方模块可以在 PyPI 网站（pypi.org）上查找，用 `pip` 命令安装：

```text
pip install pandas
pip install pandas -i https://pypi.tuna.tsinghua.edu.cn/simple
```

第二行用 `-i` 指定清华大学的镜像源，国内下载更快。没有权限修改系统 Python 时，可以加 `--user` 把模块装到自己的用户目录。在 Thonny 中，也可以通过菜单 Tools → Manage packages 搜索安装。

### DataFrame

Pandas 是一个数据分析模块。它的核心数据类型是 **DataFrame**，可以理解成一张有行标签和列名的表格，和 Excel 表格很像。DataFrame 可以由列表、元组、字典等创建。

Pandas 提供成对的读写函数：

| 读 | 写 | 文件类型 |
| --- | --- | --- |
| `read_csv` | `to_csv` | CSV 文件（逗号分隔的文本表格） |
| `read_excel` | `to_excel` | Excel 文件，需要另外安装 openpyxl 等模块 |
| `read_json` | `to_json` | JSON 文件 |

下面创建一张表，计算总评，写成 CSV 文件后再读回来：

```python
import pandas as pd

data = pd.DataFrame({"姓名": ["张三", "李四"], "笔试": [65, 86], "平时": [85, 95]})
data["总评"] = data["笔试"] * 0.5 + data["平时"] * 0.5
data.to_csv("score.csv", index=False, encoding="utf-8")

again = pd.read_csv("score.csv", encoding="utf-8")
print(again)
```

```text
   姓名  笔试  平时    总评
0  张三  65  85  75.0
1  李四  86  95  90.5
```

`data["总评"] = ...` 给表格新增一列，整列一起计算，不用写循环。`index=False` 表示不把最左边的行号写进文件。读取 GBK 编码的 CSV 文件时，要写 `encoding="GBK"`。

JSON 是一种常见的数据格式，有两种结构：“键/值”对的集合，对应 Python 的字典；值的有序列表，对应 Python 的列表。用 `to_json` 写含中文的 JSON 文件时，课件建议加 `force_ascii=False`，让中文原样保存。

## 7.4 交互式数据可视化

本节不在考试范围内，只做简单介绍。

**数据可视化**就是把数据画成图表。**交互式**指图表可以用鼠标操作，例如鼠标放上去显示数值、拖动缩放。

课件使用 Plotly 模块。Plotly 生成的图表默认是一个 HTML 网页文件，用浏览器打开就能查看和操作。它有 `plotly.graph_objs`、`plotly.figure_factory`、`plotly.express` 三个子模块用于创建图形，可以画折线图、柱状图、地图等。课件还提到可以把 Pandas 的绘图功能设置为使用 Plotly。

下面用 `plotly.express` 画一个柱状图，保存成网页：

```python
import plotly.express as px

fig = px.bar(x=["张三", "李四"], y=[72.75, 88.0], labels={"x": "姓名", "y": "总评"})
fig.write_html("score.html", include_plotlyjs=True)
print("已生成 score.html")
```

```text
已生成 score.html
```

`px.bar` 创建柱状图，`x` 是横轴的类别，`y` 是柱子高度，`labels` 设置坐标轴的名字。`write_html` 保存为网页文件，`include_plotlyjs=True` 把绘图需要的脚本一起写进文件，不联网也能打开。

## 本章小结

- 文件读写分三步：打开、读写、关闭；用 `with` 打开的文件会在代码块结束时自动关闭。
- `open()` 的文件模式中，`r` 读、`w` 写（会清空原内容）、`a` 追加、`x` 新建，加 `b` 表示二进制，加 `+` 表示可读可写。
- `r` 模式打开不存在的文件会报 `FileNotFoundError`；`w`、`a` 会自动新建文件。
- `read()` 读全部，`readline()` 读一行，`readlines()` 读成列表，读出的行末通常带 `\n`。
- `write()` 和 `writelines()` 都不会自动换行，需要自己加 `\n`。
- 读文件的编码要和写文件的编码一致，中文文件常见 UTF-8 和 GBK 两种。
- `sys.stdin` 是标准输入，可以像文件一样用 `read()`、`readlines()` 读取。
- `try` 中出错后，后面的语句跳过，转到第一个匹配的 `except`；`else` 只在没出错时执行；`finally` 无论如何都执行。
- `except` 要先写具体的异常类型，后写宽泛的类型；`except 类型 as 变量` 可以拿到错误说明。
- `raise` 主动抛出异常；`assert` 在条件为假时抛出 `AssertionError`。

<div class="chapter-links"><a href="./chapter-06.html">← 第6章</a><a href="./chapter-08.html">第8章 →</a></div>
