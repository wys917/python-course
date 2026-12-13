---
title: 第6章 函数
eyebrow: CHAPTER 06
chapter: true
code: 第6章
---

<div class="chapter-source">依据第6章课件（82 页）整理，补充了初学者需要的解释和往届题目中的易错点。</div>

## 6.1 函数的定义和调用

### 函数是什么

函数是一段有名字的代码，用来完成一件特定的事。给代码起名字叫“定义函数”；在别处用这个名字让代码运行，叫“调用函数”。

`len()`、`print()` 是 Python 自带的函数，叫内置函数。自己写的函数叫自定义函数。

需要函数的原因有两个。一是同样的计算要做很多次时，只写一遍。二是把大问题拆成几个小问题，每个函数只管一件事，程序更容易看懂和检查。

### 定义和调用

定义函数的格式：

```text
def 函数名(参数表):
    函数体
```

`def` 是定义函数的关键字。圆括号里的参数是函数要接收的数据。冒号后面缩进的部分是函数体，也就是函数要执行的代码。

下面的函数计算 y = x² + 1：

```python
def f(x):
    value = x ** 2 + 1
    return value

n = int(input())
y = f(n)
print(y)
```

示例输入：

```text
3
```

输出：

```text
10
```

运行过程：

1. 执行 `def` 时，Python 只是记住“有一个叫 f 的函数”，函数体并不执行。
2. 读入 n，值为 3。
3. 执行 `f(n)`，这是调用。程序跳进函数体，此时 x 等于 3。
4. 算出 value = 3 ** 2 + 1 = 10。
5. `return value` 把 10 交回调用的地方，函数结束。
6. `y = f(n)` 中 y 得到 10，然后输出。

### 例：返回斐波那契数列的前 n 项

函数可以返回一个列表。

```python
def fibs(n):
    result = [0, 1]
    for i in range(n - 2):
        result.append(result[-2] + result[-1])
    return result

print(fibs(5))  # 输出：[0, 1, 1, 2, 3]
```

`result[-2]` 和 `result[-1]` 是列表最后两项。每轮把它们的和加到末尾。n = 5 时循环 3 次，依次加入 1、2、3。

### 函数要先定义，再调用

Python 从上往下执行。调用时如果还没执行到 `def`，这个函数名就还不存在。

```python
print(f(3))  # 报错：NameError: name 'f' is not defined

def f(x):
    return x ** 2 + 1
```

把 `def` 移到 `print(f(3))` 前面就正确了。

### 作业里的函数题怎么做

PTA 的函数题只要求写函数定义。读入数据和输出结果，由题目给出的“裁判测试程序”完成。提交时，你写的函数会放在裁判测试程序前面一起运行。

以作业 6-1为例，裁判测试程序是：

```text
a,b=input().split()
s=fn(int(a),int(b))
print(s)
```

裁判测试程序已经读入了 a 和 n，并转成整数传给 `fn`。它用 s 接住 `fn` 的返回值，再自己输出。所以 `fn` 只需要做两件事：用参数计算，用 `return` 交回结果。

下面用一个简单的函数说明。题目要求写 `double(n)`，返回 n 的 2 倍。

```python
def double(n):
    return n * 2

# 下面相当于裁判测试程序
n = int(input())
print(double(n))
```

示例输入：

```text
5
```

输出：

```text
10
```

如果在函数里用 `print` 代替 `return`：

```python
def double(n):
    print(n * 2)

# 下面相当于裁判测试程序
n = int(input())
print(double(n))
```

同样输入 5，输出：

```text
10
None
```

函数自己输出了 10，但没有返回值。裁判测试程序打印的是返回值 `None`，所以多了一行，判为错误。

常见错误：

- 在函数里写 `input()`。数据已经由裁判测试程序读入并作为参数传进来，函数再读就读不到数据。只有一行输入时，会报 `EOFError`。
- 在函数里写多余的 `print()`。输出由裁判测试程序负责，函数里多打印的内容会让输出和答案对不上。
- 函数名、参数个数和题目给的接口不一致。比如题目要求 `PrimeSum`，写成 `primesum` 会报 `NameError`。

### 匿名函数 lambda

`lambda` 是另一种定义函数的写法，适合只有一个表达式的简单函数。格式是：`lambda 参数: 表达式`。它的结果就是表达式的值，不用写 `return`。

这种函数没有名字，所以叫匿名函数。可以把它赋给一个变量，再通过变量调用。

```python
g = lambda x, y, z: x + y + z
print(g(1, 4, 5))  # 输出：10

def g2(x, y, z):
    return x + y + z
print(g2(1, 4, 5))  # 输出：10
```

两种写法效果相同。`lambda` 的冒号后面只能写一个表达式，不能写 `if` 语句块、`for` 循环等多行代码。它最常见的用途是作为 `sorted()`、`max()` 的 `key` 参数，见 6.6。

`lambda` 得到的是一个函数，不是表达式的值。作业 2-1问 `print(type(lambda:3))` 的输出：

```python
print(type(lambda: 3))  # 输出：<class 'function'>
print(type((lambda: 3)()))  # 输出：<class 'int'>
```

第一行没有调用函数，类型是 function。第二行在 lambda 外加括号再调用，得到返回值 3，类型才是 int。

作业 4-6定义了两个 lambda 函数，轮流作用在 x 上。做这类题时，每一步都用上一步的结果，列表格记下 x 的变化。

### 函数也是对象

Python 中的数据都是“对象”，每个对象有编号（`id`）、类型（`type`）和值。函数也是对象。

函数名就像一个变量，指向函数对象。`f` 是函数本身，`f(3)` 才是调用后的结果。

```python
def f(x):
    return x + 1

print(type(f))  # 输出：<class 'function'>
h = f
print(h(3))  # 输出：4
print(f(3) == 4)  # 输出：True
```

`h = f` 没有调用函数，只是让 h 也指向同一个函数，所以 `h(3)` 和 `f(3)` 一样。直接 `print(f)` 会显示 `<function f at 0x...>` 这样的内容，后面的地址每次运行都可能不同。

常见错误：调用时漏写括号。`y = f` 得到的是函数本身，不是计算结果。

作业 1-1中写的是 `print(id(func),type(func),func)`。三处都是 `func`，没有括号，函数没有被调用，所以函数体里的 `print("11",end=" ")` 不会执行。程序能正常运行，输出函数的编号、类型和函数本身。

函数是对象，所以也能像数字一样放进列表。

```python
def hello():
    print('hello')

def bye():
    print('bye')

actions = [hello, bye]
print(len(actions))
for act in actions:
    act()
```

输出：

```text
2
hello
bye
```

建立列表 actions 时，写的是 `hello` 而不是 `hello()`，这时什么都不输出。循环里每次让 act 指向一个函数，`act()` 才调用它。作业 4-5就是这种写法。

## 6.2 函数参数

### 形参和实参

参数是调用者交给函数的数据。

- 形参：定义函数时，写在圆括号里的名字。下面例子中的 x1、y1、x2、y2 是形参。
- 实参：调用函数时，实际传进去的值。下面例子中的 1、3、4、5 是实参。

调用时，Python 先把实参的值交给形参，再执行函数体。形参在函数体里像普通变量一样使用。

### 位置参数

最常用的传参方式是按位置：第 1 个实参给第 1 个形参，第 2 个给第 2 个，依次对应。

```python
from math import sqrt

def dis(x1, y1, x2, y2):
    print('x1={},y1={},x2={},y2={}'.format(x1, y1, x2, y2))
    return sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2)

print(dis(1, 3, 4, 5))
```

输出：

```text
x1=1,y1=3,x2=4,y2=5
3.605551275463989
```

`from math import sqrt` 只导入 `sqrt`，所以函数里直接写 `sqrt(...)`。如果写成 `math.sqrt(...)` 会报错，因为没有导入 `math` 这个名字。

常见错误：实参个数和形参个数不一致。`dis(1, 3, 4)` 报 `TypeError`，提示缺少参数 y2。

把一个元组整个传进去，也只算一个实参。作业 2-6是这样的：

```python
def f1(a, b, c):
    print(a + b)

nums = (1, 2, 3)
f1(*nums)  # 输出：3
f1(nums)  # 报错：TypeError: f1() missing 2 required positional arguments: 'b' and 'c'
```

`f1(nums)` 把整个元组交给 a，b 和 c 没有值。这个错误发生在运行时，类型是 `TypeError`，不是语法错误。程序本身的写法合乎语法，执行到这一行才出错。作业题的选项把它称为“语法错”，选的是表示“出错”的那一项。

`f1(*nums)` 在实参前加 `*`，把元组拆成 3 个参数，等于 `f1(1, 2, 3)`。拆包见本节后面的“调用时的 * 和 **”。

### 关键字参数

调用时写成 `形参名=值` 的形式，叫关键字参数。这样不必记住参数的顺序，顺序也可以和定义不同。

```python
from math import sqrt

def dis(x1, y1, x2, y2):
    print('x1={},y1={},x2={},y2={}'.format(x1, y1, x2, y2))
    return sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2)

print(dis(x1=1, y2=5, y1=3, x2=4))
```

输出：

```text
x1=1,y1=3,x2=4,y2=5
3.605551275463989
```

虽然写的顺序打乱了，但每个值按名字送到了对应的形参，结果和位置参数一样。

作业 4-2中，`nprintf(n=5,message="good")` 把 `n=5` 写在前面。5 仍然交给 n，不会交给第一个形参 message。同一题的 `nprintf("a",3,)` 是位置参数，实参末尾多一个逗号是允许的。

`format()` 也支持关键字参数。花括号里写名字，`format()` 里用同样的名字给值：

```python
print('{name} : {temp:3d}'.format(name='IAD', temp=32))  # 输出：IAD :  32
```

`{temp:3d}` 表示整数占 3 格，所以 32 前面多了一个空格。

### 位置参数和关键字参数混用

可以混用，但有两条规则：

1. 位置参数必须全部写在关键字参数前面。
2. 同一个形参只能得到一个值。

```python
def dis(x1, y1, x2, y2):
    return (x1, y1, x2, y2)

print(dis(1, 3, y2=5, x2=4))  # 输出：(1, 3, 4, 5)
```

1 和 3 按位置给 x1、y1，x2、y2 按名字给。这是正确的写法。

下面两种写法都会出错：

```python
def dis(x1, y1, x2, y2):
    return (x1, y1, x2, y2)

print(dis(1, 3, x1=4, y2=5))  # 报错：TypeError: dis() got multiple values for argument 'x1'
```

1 已经按位置给了 x1，后面又用 `x1=4` 给 x1 一次，重复了。

`dis(1, y1=3, 4, 5)` 则是语法错误：关键字参数 `y1=3` 后面又出现了位置参数 4 和 5。程序在运行前就会报 `SyntaxError`。

### 默认值参数

定义函数时可以给形参一个默认值。调用时不给这个参数，就用默认值；给了，就用给的值。

```python
def dis(x1, y1, x2, y2=5):
    return (x1, y1, x2, y2)

print(dis(1, 3, 4))  # 输出：(1, 3, 4, 5)
print(dis(1, 3, 4, 10))  # 输出：(1, 3, 4, 10)
```

带默认值的形参必须放在没有默认值的形参后面。`def dis(x1, y1=5, x2, y2):` 是语法错误。原因是调用 `dis(1, 2, 3)` 时，Python 无法判断 2 是给 y1 还是给 x2。

`print()` 的 `sep` 和 `end` 就是默认值参数。`sep` 默认是一个空格，表示多个输出项之间用什么隔开；`end` 默认是换行，表示输出结束后加什么。

```python
print(1, 2, 3, sep='%')  # 输出：1%2%3
print(1, sep='%')  # 输出：1
print('a', end='')
print('b')  # 输出：ab
```

只有一个输出项时，没有地方插入分隔符，所以 `sep` 不起作用。最后两行共输出一行 `ab`，因为第一个 `print` 把结尾的换行换成了空字符串。

### 默认值只计算一次

默认值在执行 `def` 的时候计算，并且只计算一次。之后每次调用用的都是同一个默认值对象。

如果默认值是数字、字符串这样的不可变对象，没有问题。如果默认值是列表这样的可变对象，前一次调用对它的修改会留到下一次。

```python
def init(arg, result=[]):
    result.append(arg)
    print(result)

init('a')  # 输出：['a']
init('b')  # 输出：['a', 'b']
```

运行过程：

1. 执行 `def` 时，建立了一个空列表，作为 result 的默认值。
2. `init('a')`：result 指向这个列表，加入 `'a'`。
3. `init('b')`：result 指向的还是同一个列表，里面已经有 `'a'`，再加入 `'b'`。

很多人以为第二次会输出 `['b']`，这正是考点。想要每次调用都得到新的空列表，用 `None` 作默认值，在函数里再新建：

```python
def init(arg, result=None):
    if result is None:
        result = []
    result.append(arg)
    print(result)

init('a')  # 输出：['a']
init('b')  # 输出：['b']
```

### 不定长参数：*args

有时参数个数不确定。在形参前加一个星号 `*`，它会把多出来的位置参数收集成一个元组。

```python
def countnum(a, *b):
    print(b)
    print(len(b) + 1)

countnum(3, 7, 9)
countnum(5, 8, 1, 6, 89)
```

输出：

```text
(7, 9)
3
(8, 1, 6, 89)
5
```

第一次调用：3 给 a，剩下的 7、9 收进元组 b。共 3 个参数。第二次调用：5 给 a，其余 4 个收进 b。

`print()` 能接受任意多个输出项，就是因为它的第一个形参带星号。

### 不定长参数：**kwargs

在形参前加两个星号 `**`，它会把多出来的关键字参数收集成一个字典。键是参数名（字符串），值是参数值。

```python
def countnum(a, **d):
    print(d)
    print(len(d) + 1)

countnum(3, x1=9, x2=1, x3=6, x4=89)
```

输出：

```text
{'x1': 9, 'x2': 1, 'x3': 6, 'x4': 89}
5
```

常见错误：`countnum(3, {'x1': 9}, x2=1)`。这里 `{'x1': 9}` 是一个普通的位置参数，不会被收进 d。a 已经有值，函数又没有 `*` 形参接收多余的位置参数，所以报 `TypeError`。

`**` 形参只收集“没有对应普通形参”的关键字参数。即使实参的名字和 `**` 形参的名字相同，也会被装进字典：

```python
def show(a, **rest):
    print(a, rest)

show(a=1, rest=2)  # 输出：1 {'rest': 2}
show(1, b=2, c=3)  # 输出：1 {'b': 2, 'c': 3}
```

第一次调用中，`a=1` 交给形参 a。没有普通形参叫 rest，所以 `rest=2` 被收进字典 rest，变成 `{'rest': 2}`。作业 2-7考的就是这一点，那里的 `x4=4444` 同样变成了 `{'x4': 4444}`。

### 调用时的 * 和 **：拆包

星号写在形参前和写在实参前，意思不同：

- 写在形参前（定义时）：收集，把多个参数打包成元组或字典。
- 写在实参前（调用时）：拆包，把一个序列或字典拆成多个参数。

```python
lst = [2, 7, 5]
print(lst)  # 输出：[2, 7, 5]
print(*lst)  # 输出：2 7 5

def dis(x1, y1, x2, y2):
    return x1 + y1 + x2 + y2

point = {'x1': 1, 'y1': 3, 'x2': 4, 'y2': 5}
print(dis(**point))  # 输出：13
```

`print(*lst)` 等于 `print(2, 7, 5)`，三个数用空格隔开输出。期末真题中常用 `print(*结果列表)` 输出“用空格隔开的一行数”。

`dis(**point)` 等于 `dis(x1=1, y1=3, x2=4, y2=5)`。

### 函数修改形参，会影响实参吗

形参得到的是实参所指向的那个对象，不是一份复制品。所以结果取决于函数里做了什么。

- 给形参重新赋值，形参只是改为指向别的对象，实参不受影响。
- 实参是可变对象（列表、字典、集合），函数在原处修改它的内容，实参会跟着变。

```python
def change_num(n):
    n = n + 10

def change_list(lst):
    lst.append(4)

def rebind_list(lst):
    lst = [0]

a = 5
change_num(a)
print(a)  # 输出：5
b = [1, 2, 3]
change_list(b)
print(b)  # 输出：[1, 2, 3, 4]
rebind_list(b)
print(b)  # 输出：[1, 2, 3, 4]
```

逐个分析：

1. `change_num(a)`：n 和 a 一开始指向同一个 5。`n = n + 10` 让 n 指向新值 15，a 仍指向 5。
2. `change_list(b)`：lst 和 b 指向同一个列表。`append` 直接修改这个列表，b 看到了变化。
3. `rebind_list(b)`：`lst = [0]` 让 lst 指向一个新列表，原来的列表没动，b 不变。

记法：不可变对象作实参，函数里怎么改形参都不影响实参；可变对象作实参，原地修改会影响实参，重新赋值不会。

所以 int、float、字符串这些类型的实参，函数改变不了；列表可以被函数改变。作业 2-5的答案是 list，就是这个道理。

## 6.3 函数返回值

### return 做什么

`return` 有两个作用：结束函数，并把后面表达式的值交给调用者。这个值叫返回值。

两种情况返回 `None`：函数没有 `return` 语句；`return` 后面没有写表达式。`None` 是 Python 中表示“没有值”的特殊值。

```python
def no_return():
    x = 1

def empty_return():
    return

def check(n):
    if n > 0:
        return 'positive'
    return 'not positive'

print(no_return())  # 输出：None
print(empty_return())  # 输出：None
print(check(5))  # 输出：positive
print(check(-1))  # 输出：not positive
```

`check(5)` 执行到第一个 `return` 就结束了，后面的 `return 'not positive'` 不会执行。所以这里不需要写 `else`。

### print 和 return 的区别

`print()` 只是把内容显示在屏幕上。`return` 是把值交回给调用者，调用者可以继续计算。

```python
def add_print(a, b):
    print(a + b)

def add_return(a, b):
    return a + b

x = add_print(1, 2)
y = add_return(1, 2)
print(x, y)
```

输出：

```text
3
None 3
```

`add_print(1, 2)` 在屏幕上显示 3，但没有返回值，所以 x 是 `None`。`add_return` 返回 3，y 得到 3。

常见错误：

- 函数里用 `print` 输出结果，调用处又写 `print(函数(...))`，结果多打印一行 `None`。
- 把原地修改列表的方法的结果赋给变量。`append()`、`sort()`、`reverse()` 都返回 `None`，所以 `b = a.sort()` 得到的 b 是 `None`。小测中考过这一点。

### 返回多个值

`return` 后面用逗号隔开多个值，实际返回的是一个元组。调用处可以用多个变量接收。

```python
def bounds(items):
    return min(items), max(items)

r = bounds([3, 1, 8])
print(r)  # 输出：(1, 8)
low, high = bounds([3, 1, 8])
print(low, high)  # 输出：1 8
```

### 例：区间内素数的个数与和

判断素数的代码写成函数，主程序只需关心“哪些数是素数”。期末“矩阵中的素数”题也是这样做的。

```python
def isprime(i):
    if i < 2:
        return False
    for k in range(2, i):
        if i % k == 0:
            return False
    return True

m, n = input().split()
m, n = int(m), int(n)
p = [i for i in range(m, n + 1) if isprime(i)]
print(len(p), sum(p))
```

示例输入：

```text
10 30
```

输出：

```text
6 112
```

10 到 30 之间的素数是 11、13、17、19、23、29，共 6 个，和为 112。

isprime 中，只要找到一个因子就立刻 `return False`，函数结束。循环全部结束都没找到因子，才执行最后的 `return True`。开头的 `if i < 2` 处理 0 和 1，它们不是素数；课件原函数没有这一步，因为题目保证 M ≥ 2。

常见错误：把 `return True` 缩进到 `for` 里面。这样第一次循环没整除就直接返回 `True`，9 会被误判为素数。

### 返回值是函数

函数也是对象，所以函数可以返回另一个函数。课件例 6-14 把函数和字典结合起来：

```python
def test(par):
    print(par)

def test1():
    print(1000)

def test3(par):
    print(2000)

def f(x):
    return {'a': test, 'b': test1}.get(x, test3)

print(f('a')(100))
print(f('c')(100))
```

输出：

```text
100
None
2000
None
```

运行过程（第一行）：

1. `f('a')` 在字典中查到 `test`，返回函数 test 本身。
2. `f('a')(100)` 就是 `test(100)`，输出 100。
3. test 没有 `return`，返回 `None`。外层的 `print` 把这个 `None` 打印出来。

第二行：字典中没有 `'c'`，`get` 返回默认值 test3。`test3(100)` 输出 2000，返回 `None`，再被打印。

### 例：利用返回值 None 去重

集合的 `add()` 返回 `None`，`not None` 是 `True`。课件用这一点在列表推导式里一边判断一边记录：

```python
lst = [2, 3, 5, 8, 3, 6, 8]
seen = set()
lst1 = [i for i in lst if i not in seen and not seen.add(i)]
print(lst1)  # 输出：[2, 3, 5, 8, 6]
```

对每个 i：先判断 `i not in seen`。如果是新元素，再执行 `not seen.add(i)`，把 i 加入集合，结果为 `True`，所以 i 被保留。如果 i 已出现过，`and` 左边为假，右边不再执行。

把两个条件的顺序调换就错了：

```python
lst = [2, 3, 5, 8, 3, 6, 8]
seen = set()
lst1 = [i for i in lst if not seen.add(i) and i not in seen]
print(lst1)  # 输出：[]
```

这里先执行 `seen.add(i)`，i 已经在集合里了，接着判断 `i not in seen` 永远为假，所以结果是空列表。这种写法依赖细节，考试中能看懂即可，自己写程序时用 5.1 中的普通循环更清楚。

## 6.4 命名空间和作用域

### 先说清两个词

命名空间：一张“名字 → 对象”的对照表。Python 看到一个变量名时，就去这些表里查它对应哪个对象。

作用域：一个名字能在程序的哪些地方被使用。

Python 程序运行时有三类命名空间：

| 命名空间 | 里面有什么 | 什么时候存在 |
| --- | --- | --- |
| 内置命名空间 | `print`、`len`、`int` 等内置名字 | Python 启动时建立 |
| 全局命名空间 | 在所有函数外面赋值的变量、定义的函数 | 程序运行期间 |
| 局部命名空间 | 某个函数里面赋值的变量和它的形参 | 每次调用这个函数时建立，函数结束后消失 |

查找名字的顺序是：先局部，再全局，最后内置。找到就停；都找不到就报 `NameError`。

### 局部变量和全局变量

Python 规定“赋值即定义”：给一个名字赋值，就定义了这个变量。在哪里赋值，决定了它是什么变量。

- 全局变量：在函数外面赋值的变量。整个程序都能读取它。
- 局部变量：在函数里面赋值的变量，以及函数的形参。只能在这个函数内部使用。

两个函数里各有一个 x，它们在不同的命名空间里，是两个互不相干的变量。

### 对照例子：同名变量

下面两个程序只差一行 `global var1`，结果不同。

不加 `global`：

```python
def scope():
    var1 = 1
    print(var1, var2)

var1 = 10
var2 = 20
scope()
print(var1, var2)
```

输出：

```text
1 20
10 20
```

加了 `global`：

```python
def scope():
    global var1
    var1 = 1
    print(var1, var2)

var1 = 10
var2 = 20
scope()
print(var1, var2)
```

输出：

```text
1 20
1 20
```

分析第一个程序：

1. 函数里有 `var1 = 1`，所以 var1 是 scope 的局部变量，和外面的 var1 无关。
2. 函数里没有给 var2 赋值，所以查 var2 时，局部找不到，去全局找到 20。
3. 函数结束后，局部的 var1 消失。外面的 var1 一直是 10。

分析第二个程序：

1. `global var1` 声明：这个函数里的 var1 就是全局变量 var1。
2. `var1 = 1` 修改的是全局变量，所以函数外面打印出 1。

结论：函数里只读取全局变量，不用声明；要在函数里给全局变量重新赋值，必须先用 `global` 声明。

### 常见错误：先读后赋值

```python
x = 100

def f():
    y = x
    x = 0
    print(x, y)

f()  # 报错：UnboundLocalError: cannot access local variable 'x' where it is not associated with a value
```

很多人以为 `y = x` 会读到全局的 100。实际情况是：

1. Python 在运行函数之前，先检查整个函数体。它发现函数里有 `x = 0`，就认定 x 是局部变量。
2. 这个判断对整个函数都有效，包括 `x = 0` 之前的 `y = x`。
3. 执行 `y = x` 时，局部变量 x 还没有赋值，所以报 `UnboundLocalError`。

课件给出的几种改法：

- 在函数第一行加 `global x`，x 就是全局变量。函数会把全局 x 改为 0。
- 删掉 `x = 0`，x 不再是局部变量，`y = x` 读到全局的 100。
- 删掉 `y = x`，或者把两行交换，先给局部变量 x 赋值再读。

加 `global x` 后：

```python
x = 100

def f():
    global x
    y = x
    x = 0
    print(x, y)

f()  # 输出：0 100
print(x)  # 输出：0
```

### 作业练习：变量在函数内外的变化

下面用作业 4-10逐步看变量的变化：

```python
b, c = 2, 4
def g_func(d):
    global a
    a = d * c
g_func(b)
print(a)  # 输出：8
```

| 步骤 | 执行的语句 | 全局变量 | g_func 的局部变量 |
| --- | --- | --- | --- |
| 1 | `b, c = 2, 4` | b = 2，c = 4 | 还没有 |
| 2 | `g_func(b)` | 不变 | d = 2 |
| 3 | `a = d * c` | 新增 a = 8 | d = 2 |
| 4 | 函数结束 | a = 8，b = 2，c = 4 | 消失 |
| 5 | `print(a)` | 输出 8 | |

要点有三个：

1. 函数里只读取 c，没有给 c 赋值，所以不用声明，读到的是全局的 4。
2. 有了 `global a`，`a = d * c` 给全局变量 a 赋值。调用前全局还没有 a，这次赋值创建了它。
3. 如果去掉 `global a`，a 是局部变量，函数结束就消失，最后一行报 `NameError`。

其余几道作业题可以用同样的方法列表格：

- 作业 4-1：函数里给 n 赋值，n 是局部变量，函数外打印的仍是全局的 n。和上面“对照例子”的第一个程序是同一类题。
- 作业 4-8：函数里只调用 `l.append(6)`，没有给 l 赋值，所以 l 就是全局列表，不需要 `global`。`append` 是原地修改，全局列表跟着变。
- 作业 4-9：有 `global a`，函数里的 `a=20` 改的是全局变量，函数内外打印的都是 20。

常见错误：

- 以为调用 `append` 等方法修改全局列表也要写 `global`。只有给名字重新赋值才需要 `global`。
- 以为函数里给同名变量赋值会改掉全局变量。没有 `global` 时，函数里的赋值只建立局部变量。

### 嵌套函数和 nonlocal

函数里面还可以再定义函数。内层函数要给外层函数的变量重新赋值时，用 `nonlocal` 声明。这一点课件没有展开，了解即可。

```python
def outer():
    n = 0
    def inner():
        nonlocal n
        n = n + 1
    inner()
    inner()
    return n

print(outer())  # 输出：2
```

有了嵌套函数，查找顺序变成：局部、外层函数、全局、内置。

### 少用全局变量

`global` 让函数可以悄悄修改外面的数据，程序出错时很难查。更好的做法是通过参数把数据传进函数，通过 `return` 把结果传出来。

```python
count = 10

def next_count(value):
    return value + 1

count = next_count(count)
print(count)  # 输出：11
```

## 6.5 递归

### 递归是什么

递归是指函数调用它自己。它把一个大问题变成一个“同类但规模更小”的问题，一直缩小到能直接得出答案为止。

一个递归函数要有两部分：

- 终止条件：问题小到可以直接给出答案时，直接 `return`，不再调用自己。
- 递归条件：把问题缩小一点，调用自己去解决小问题，再用小问题的答案算出大问题的答案。

缺少终止条件，或者每次调用问题并没有变小，函数会无限调用下去。Python 默认大约调用 1000 层后报 `RecursionError`。

### 例：求 n 的阶乘

阶乘的定义本身就是递归的：n! = n × (n−1)!，并且 1! = 1。

```python
def fac(n):
    if n == 1:
        return 1
    else:
        return n * fac(n - 1)

print(fac(4))  # 输出：24
```

`n == 1` 是终止条件，`n * fac(n - 1)` 是递归条件。

调用 `fac(4)` 的过程分两个阶段。先是“递推”：一层层往下调用，每层都停在乘法那里等下一层的结果。

```text
fac(4)  要算 4 * fac(3)，等待
  fac(3)  要算 3 * fac(2)，等待
    fac(2)  要算 2 * fac(1)，等待
      fac(1)  满足 n == 1，返回 1
```

然后是“回归”：从最底层开始，把结果一层层交回去。

| 层 | 收到下一层的结果 | 计算 | 返回 |
| --- | --- | --- | --- |
| fac(1) | 无 | 终止条件 | 1 |
| fac(2) | fac(1) = 1 | 2 × 1 | 2 |
| fac(3) | fac(2) = 2 | 3 × 2 | 6 |
| fac(4) | fac(3) = 6 | 4 × 6 | 24 |

同样的计算也能用循环完成：

```python
def fac(n):
    m = 1
    for i in range(1, n + 1):
        m = m * i
    return m

print(fac(4))  # 输出：24
```

常见错误：

- 忘记写 `return`，写成 `n * fac(n - 1)`。这样算出结果却没有交回去，函数返回 `None`，上一层会报 `TypeError`。
- 终止条件写不全。上面的 fac 只处理 `n == 1`，调用 `fac(0)` 时 n 会变成 −1、−2……永远不等于 1，最后报 `RecursionError`。如果需要支持 0，终止条件可以写成 `n <= 1`。

课件中把这两个函数写成 `def: fac(n)`，多了一个冒号，是笔误；正确写法是 `def fac(n):`。

作业 4-7也是递归求阶乘，只是分支换了一种课上没讲的写法。它的终止条件是“n 等于 0 或 1 时返回 1”，递归条件是 `n * factorial(n - 1)`，和上面的 fac 相同。按上面的方法展开，factorial(5) = 5 × 4 × 3 × 2 × 1 = 120。

### 例：斐波那契数列

课件采用的定义是：fib(0) = 1，fib(1) = 1，n ≥ 2 时 fib(n) = fib(n−1) + fib(n−2)。前两条是终止条件，第三条是递归条件。

```python
def fib(n):
    if n == 0 or n == 1:
        return 1
    else:
        return fib(n - 1) + fib(n - 2)

print(fib(4))  # 输出：5
```

和阶乘不同，每次调用会分出两个调用。`fib(4)` 的调用过程如下，箭头后是该次调用的返回值：

```text
fib(4) = fib(3) + fib(2)                    → 3 + 2 = 5
  fib(3) = fib(2) + fib(1)                  → 2 + 1 = 3
    fib(2) = fib(1) + fib(0)                → 1 + 1 = 2
      fib(1)                                → 1
      fib(0)                                → 1
    fib(1)                                  → 1
  fib(2) = fib(1) + fib(0)                  → 1 + 1 = 2
    fib(1)                                  → 1
    fib(0)                                  → 1
```

可以看到 fib(2) 被算了两次。n 越大，重复越多，调用次数大约按指数增长。`fib(100)` 用这种写法算不完。

注意这个定义和 6.1 中 fibs 函数的数列不同：fibs 从 0 开始，这里的 fib 从 1 开始。做题时以题目给出的定义为准。

### 改进：用字典记住算过的结果

课件例 6-18 用一个字典 pre 保存已经算过的值。再次需要时直接查表，不再重复计算。

```python
pre = {0: 1, 1: 1}

def fib(n):
    if n in pre:
        return pre[n]
    else:
        newvalue = fib(n - 1) + fib(n - 2)
        pre[n] = newvalue
        return newvalue

print(fib(4))  # 输出：5
print(fib(100))  # 输出：573147844013817084101
```

计算 fib(4) 时：

1. fib(4) 不在 pre 中，去算 fib(3) + fib(2)。
2. fib(3) 不在 pre 中，去算 fib(2) + fib(1)。
3. fib(2) 不在 pre 中，算 fib(1) + fib(0)。两者都在 pre 中，得 2，存入 `pre[2]`。
4. 回到 fib(3)：fib(1) 查表得 1，fib(3) = 3，存入 `pre[3]`。
5. 回到 fib(4)：第二项 fib(2) 直接查表得 2，不再展开。fib(4) = 5。

每个 n 只算一次，所以 fib(100) 也能很快得出结果。这种“记住小问题的答案”的方法，课件称为动态规划。

### 例：汉诺塔（选学）

有 A、B、C 三根柱子，A 上有 n 个从下到上由大到小的圆盘。要把它们全部移到 C 上。规则：一次只能移动一个盘；任何时候大盘都不能压在小盘上。

把 n 个盘从 A 移到 C，可以分三步：

1. 把上面 n−1 个盘从 A 移到 B（借助 C）。
2. 把 A 上剩下的最大的盘移到 C。
3. 把 B 上的 n−1 个盘移到 C（借助 A）。

第 1、3 步是规模为 n−1 的同类问题，可以递归。只有 1 个盘时直接移动，这是终止条件。

```python
def moves(a, c):
    print('From', a, 'To', c)

def hanoi(n, a, b, c):
    if n == 1:
        moves(a, c)
    else:
        hanoi(n - 1, a, c, b)
        moves(a, c)
        hanoi(n - 1, b, a, c)

hanoi(3, 'A', 'B', 'C')
```

输出：

```text
From A To C
From A To B
From C To B
From A To C
From B To A
From B To C
From A To C
```

`hanoi(3, 'A', 'B', 'C')` 的展开过程：

```text
hanoi(3, A, B, C)
  hanoi(2, A, C, B)      把上面 2 个盘从 A 移到 B
    hanoi(1, A, B, C)    → From A To C
    moves(A, B)          → From A To B
    hanoi(1, C, A, B)    → From C To B
  moves(A, C)            → From A To C    最大的盘到 C
  hanoi(2, B, A, C)      把 B 上的 2 个盘移到 C
    hanoi(1, B, C, A)    → From B To A
    moves(B, C)          → From B To C
    hanoi(1, A, B, C)    → From A To C
```

n 个盘需要移动 2ⁿ − 1 次。3 个盘移动 7 次。64 个盘要移动约 1.8 × 10¹⁹ 次，每秒移动一次也需要约 5800 亿年。

课件中写成 `def: hanoi(...)` 和 `if n = = 1:` 是笔误，正确写法如上。

### 例：字符串的全排列（选学）

"abc" 的全排列有 6 个：abc、acb、bac、bca、cab、cba。思路是：先从可选字母中选一个放在第一位，再对剩下的字母求全排列。可选字母为空时，说明一个排列已经选完，输出它。

```python
def perm(choice, selected=[]):
    if len(choice) == 0:
        print(''.join(selected), end=' ')
    else:
        for i in range(len(choice)):
            perm(choice[:i] + choice[i + 1:], selected.copy() + [choice[i]])

perm(list('abc'))
print()
```

输出：

```text
abc acb bac bca cab cba 
```

（每个排列后面有一个空格。）

前几层调用如下，左边是可选字母，右边是已选字母：

```text
perm([a, b, c], [])
  perm([b, c], [a])
    perm([c], [a, b])
      perm([], [a, b, c])  → 输出 abc
    perm([b], [a, c])
      perm([], [a, c, b])  → 输出 acb
  perm([a, c], [b])
    ……                     → 输出 bac、bca
  perm([a, b], [c])
    ……                     → 输出 cab、cba
```

`choice[:i] + choice[i + 1:]` 得到去掉第 i 个字母后的新列表。`selected.copy() + [choice[i]]` 生成新列表传下去。这里用 `+` 拼出新列表，没有修改默认值 `[]`，所以 6.2 中提到的默认值陷阱不会出现。

因为每次都按可选字母的先后顺序去选，排列是按从小到大的顺序输出的。对 `['1', '2', '3']` 调用：

```python
def perm(choice, selected=[]):
    if len(choice) == 0:
        print(''.join(selected), end=' ')
    else:
        for i in range(len(choice)):
            perm(choice[:i] + choice[i + 1:], selected.copy() + [choice[i]])

perm(list('123'))
print()
```

输出：

```text
123 132 213 231 312 321 
```

作业 4-4的写法不同：它直接修改 choice 和 selected，递归回来后再用 `insert` 和 `pop` 恢复原样，并且每个排列单独输出一行。但选字母的顺序一样，所以输出顺序也一样。问第几行时，按上面的顺序数即可。

### 例：求嵌套列表中所有数字的和（选学）

列表里可能套着列表或元组，层数不定。遇到列表或元组就递归展开，遇到数字就收集。

```python
def flatten(items):
    lst = []
    for x in items:
        if isinstance(x, (list, tuple)):
            for element in flatten(x):
                lst.append(element)
        elif type(x) != str:
            lst.append(x)
    return lst

items = eval(input())
print(flatten(items))
print(sum(flatten(items)))
```

示例输入：

```text
[11, 2, [3, 7], (68, -1), "123", 9]
```

输出：

```text
[11, 2, 3, 7, 68, -1, 9]
99
```

`isinstance(x, (list, tuple))` 判断 x 是不是列表或元组。是的话调用 `flatten(x)` 把它展平，再把结果逐个加进 lst。字符串 `"123"` 被跳过。这里的终止条件不是一条 `if`：当列表里没有更深的嵌套时，循环自然结束，函数返回。

`eval(input())` 把输入的列表字面量直接变成列表，期末真题中二维列表的输入都用这种写法。

作业 7-4就是这道题。也可以不先展平，在遍历时遇到子列表就把递归算出的和直接加上。

### 例：按层数处理嵌套列表

作业 7-5、7-6、7-7 都要知道每个数字在第几层。最外层的列表是第 1 层，它里面的子列表是第 2 层，依次类推。在 `[1, [2, [3, 4]], 5]` 中，1 和 5 在第 1 层，2 在第 2 层，3 和 4 在第 3 层。

这几道题共用一个套路：

1. 递归函数多带一个参数 level，表示当前处理的列表在第几层。
2. 遍历列表的每个元素。用 `isinstance(x, list)` 判断 x 是不是列表。
3. x 是列表，就调用自己处理它，层数加 1，写成 `函数(x, level + 1)`。
4. x 是数字，就按题目要求处理，此时 level 就是它所在的层数。
5. 主程序从第 1 层开始调用，写成 `函数(列表, 1)`。

下面的程序输出每个数字所在的层数：

```python
def show(items, level):
    for x in items:
        if isinstance(x, list):
            show(x, level + 1)
        else:
            print(x, '在第', level, '层')

show([1, [2, [3, 4]], 5], 1)
```

输出：

```text
1 在第 1 层
2 在第 2 层
3 在第 3 层
4 在第 3 层
5 在第 1 层
```

调用过程如下：

```text
show([1, [2, [3, 4]], 5], 1)
  x = 1          数字 → 输出“1 在第 1 层”
  x = [2, [3, 4]]  列表 → 调用 show([2, [3, 4]], 2)
    x = 2        数字 → 输出“2 在第 2 层”
    x = [3, 4]   列表 → 调用 show([3, 4], 3)
      x = 3      数字 → 输出“3 在第 3 层”
      x = 4      数字 → 输出“4 在第 3 层”
    show([3, 4], 3) 结束，回到第 2 层，这一层也没有元素了
  show([2, [3, 4]], 2) 结束，回到第 1 层
  x = 5          数字 → 输出“5 在第 1 层”
```

注意最后的 5。从内层返回后，第 1 层的 level 仍是 1。每一次调用都有自己的局部变量 level，内层的 `level + 1` 不会改动外层的 level。所以层数要作为参数传下去，不要用全局变量计数。

几道作业题只是把“输出”换成不同的处理：

| 作业 | 遇到数字 x 时做什么 | 函数返回什么 |
| --- | --- | --- |
| 作业 7-5 | 加上 x × level | 加权和 |
| 作业 7-6 | 加上 level | 加权个数 |
| 作业 7-7 | level 等于指定层数时加 1 | 指定层的数字个数 |

需要求和或计数时，函数里设一个变量 s 从 0 开始。遇到子列表时，把递归调用的返回值加到 s 上；最后 `return s`。

常见错误：

- 遇到子列表时调用了 `函数(x, level)`，忘了加 1。所有数字都会被当成第 1 层。
- 主程序从 `函数(列表, 0)` 开始。这样最外层被当成第 0 层，按层数加权时第一层的数字全部变成 0。
- 遇到子列表时只调用递归函数，没有把返回值加到 s 上。内层算出的结果就丢掉了。
- 7-7 的层数是从第二行读入的字符串，要用 `int()` 转换。否则 level 和它比较永远不相等。

### 例：return 写在循环里

`return` 一执行，函数立刻结束，循环也就停了。如果把 `return` 写在循环体里、和 `if` 对齐，循环只执行一次就返回。

下面的函数想判断列表里有没有偶数：

```python
def has_even(nums):
    for x in nums:
        if x % 2 == 0:
            return True
        return False

print(has_even([1, 2, 3]))  # 输出：False
```

x = 1 时不是偶数，接着执行 `return False`，函数结束。2 根本没有被检查。正确写法是把 `return False` 移到循环外面，和 `for` 对齐：

```python
def has_even(nums):
    for x in nums:
        if x % 2 == 0:
            return True
    return False

print(has_even([1, 2, 3]))  # 输出：True
```

这样只有整个循环都没找到偶数，才返回 `False`。

作业 4-11中的递归函数也有这个问题：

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

输出：

```text
19 
```

`return` 在 `for` 循环体里，所以每次调用循环只走一轮，i 只取 2：

1. `factors(38)`：38 能被 2 整除，调用 `factors(19)`。
2. `factors(19)`：19 不能被 2 整除，走 `else`，输出 `19 `，然后执行 `return`。3、4 都没试。
3. 回到 `factors(38)`：执行 `break`，循环结束，没有别的输出。

程序里没有输出 i 的语句，所以 2 不会出现在结果里，答案只有 19。

常见错误：

- 看缩进时只看 `return` 在不在函数里，不看它在不在循环里。读程序时要先确认每个 `return` 属于哪一层。

## 6.6 内置函数

### sorted

`sorted()` 对字符串、列表、元组、字典等进行排序，返回一个新列表，原数据不变。列表的 `sort()` 方法则直接修改原列表，返回 `None`。

格式是 `sorted(数据, key=..., reverse=...)`：

- key：一个函数。排序时先对每个元素调用它，按调用结果比较大小。
- reverse：`True` 表示从大到小，默认 `False` 表示从小到大。

```python
a = [3, 1, 2]
b = sorted(a)
print(a, b)  # 输出：[3, 1, 2] [1, 2, 3]
print(sorted('bca'))  # 输出：['a', 'b', 'c']
print(sorted({'b': 1, 'a': 2}))  # 输出：['a', 'b']
print(sorted(['aaa', 'b', 'cc'], key=len))  # 输出：['b', 'cc', 'aaa']
```

对字符串排序得到的是字符列表。对字典排序得到的是排好序的键。

用 `key` 给表格排序：

```python
students = [('江幸', 89, 15), ('方鹏', 80, 14), ('陈可', 85, 14)]
print(sorted(students, key=lambda s: s[2]))
print(sorted(students, key=lambda s: s[1], reverse=True))
```

输出：

```text
[('方鹏', 80, 14), ('陈可', 85, 14), ('江幸', 89, 15)]
[('江幸', 89, 15), ('陈可', 85, 14), ('方鹏', 80, 14)]
```

第一行按年龄（下标 2）从小到大排序。方鹏和陈可都是 14 岁，排序会保持它们原来的先后顺序。第二行按成绩（下标 1）从大到小排序。

按多个条件排序时，可以让 key 返回元组。元组先比第一项，相同再比第二项。期末“早餐卡路里”题要求“按卡路里升序，相同时按序号升序”，就是这样排序的：

```python
result = [(210, 1), (110, 2), (110, 5)]
print(sorted(result))  # 输出：[(110, 2), (110, 5), (210, 1)]
records = [('Li', 85), ('Wang', 92), ('Zhao', 85)]
print(sorted(records, key=lambda r: (-r[1], r[0])))  # 输出：[('Wang', 92), ('Li', 85), ('Zhao', 85)]
```

第二个例子要求成绩从高到低、同分按姓名升序。`-r[1]` 让成绩越高的值越小，排在前面。

列表的 `sort()` 方法也有 key 参数，用法相同。key 返回字符串时，按字母顺序比较，先比首字母，相同再比第二个字母：

```python
words = [(1, 'one'), (2, 'two'), (3, 'three')]
words.sort(key=lambda w: w[1])
print(words)  # 输出：[(1, 'one'), (3, 'three'), (2, 'two')]
```

排序依据是单词，不是前面的数字。'three' 和 'two' 首字母都是 t，第二个字母 h 小于 w，所以 'three' 在前。作业 4-3就是这样排序后再取下标。

作业中还有几道排序算法题：作业 4-12的插入排序、作业 4-14的冒泡排序、作业 4-15的选择排序。它们属于第4章的内容，这里只是写成了函数。其中 4-12 用递归实现，并且直接修改传入的列表，所以函数外的列表也变成有序的。

### map

`map(函数, 序列)` 对序列中的每个元素调用函数，得到每次调用的结果。在 Python 3 中，它返回的是一个“迭代器”，可以理解为“按需逐个给出结果的东西”。要看到全部结果，用 `list()` 转换，或者直接拆包赋给变量。

```python
print(list(map(lambda x: x ** 2, [1, 2, 3, 4, 5])))
print(list(map(lambda x, y: x + y, [1, 3, 5], [2, 4, 6])))
a, b, c = map(int, input().split())
print(a + b + c)
```

示例输入：

```text
3 4 5
```

输出：

```text
[1, 4, 9, 16, 25]
[3, 7, 11]
12
```

`map(int, input().split())` 是读入一行多个整数的标准写法：`split()` 把一行拆成字符串列表，`map(int, ...)` 把每个字符串转成整数。

常见错误：直接 `print(map(int, ['3', '4']))`，看到的是 `<map object at 0x...>`，不是结果。

### zip  （去年考过这个知识点（26年春夏））

`zip()` 把几个序列中位置相同的元素配成元组。几个序列长度不同时，以最短的为准。它也返回迭代器。

```python
a = [1, 2, 3]
b = [4, 5, 6]
c = [4, 5, 6, 7, 8]
print(list(zip(a, b)))  # 输出：[(1, 4), (2, 5), (3, 6)]
print(list(zip(a, c)))  # 输出：[(1, 4), (2, 5), (3, 6)]
d = {'blue': 500, 'red': 100, 'white': 300}
print(dict(zip(d.values(), d.keys())))  # 输出：{500: 'blue', 100: 'red', 300: 'white'}
```

最后一行把字典的值和键配对，再转回字典，实现了键值互换。如果原字典中有重复的值，互换后后面的会覆盖前面的。

### eval 和 exec

- `eval(字符串)`：把字符串当作一个表达式计算，返回它的值。
- `exec(字符串)`：把字符串当作 Python 语句执行，返回值是 `None`。

```python
x, y = 3, 7
print(eval('x + 3 * y - 4'))  # 输出：20
print(eval('[1, 2, 3]')[1])  # 输出：2
exec('print("hello world")')  # 输出：hello world
r = exec('z = 5')
print(r, z)  # 输出：None 5
```

`eval` 在真题中最常见的用法是 `eval(input())`，把输入的列表字面量直接变成列表。

常见错误：

- 用 `eval` 处理普通整数输入。读一个整数应该用 `int(input())`。
- `eval` 会执行任何传入的代码，不要用它处理来历不明的输入。考试中只要输入格式是题目规定的就可以用。

### all 和 any

- `all(序列)`：所有元素都为真才返回 `True`。
- `any(序列)`：只要有一个元素为真就返回 `True`。

元素是否为真，按 5.2 中的规则判断：0、空容器、`None`、`False` 为假。

```python
n = 47
print(all([n % k != 0 for k in range(2, n)]))  # 输出：True
n = 15
print(all([n % k != 0 for k in range(2, n)]))  # 输出：False
print(any([n % k == 0 for k in range(2, n)]))  # 输出：True
print(any([[], False, 0]))  # 输出：False
print(all([]), any([]))  # 输出：True False
```

1. n = 47：2 到 46 都不能整除 47，列表全是 `True`，`all` 为 `True`，说明 47 是素数。
2. n = 15：15 能被 3 整除，列表中有 `False`，`all` 为 `False`。
3. `any([[], False, 0])`：三个元素都是假，结果为 `False`。
4. 空序列：`all([])` 是 `True`，`any([])` 是 `False`。这一点容易判断错。

### 内置函数速查

| 函数 | 作用 | 例子 | 结果 |
| --- | --- | --- | --- |
| `sorted()` | 排序，返回新列表 | `sorted([3, 1, 2])` | `[1, 2, 3]` |
| `map()` | 对每个元素调用函数 | `list(map(int, ['3', '4']))` | `[3, 4]` |
| `zip()` | 按位置配对 | `list(zip([1, 2], 'ab'))` | `[(1, 'a'), (2, 'b')]` |
| `eval()` | 计算表达式 | `eval('3 + 4')` | `7` |
| `exec()` | 执行语句 | `exec('a = 1')` | 返回 `None` |
| `all()` | 全为真 | `all([1, 0])` | `False` |
| `any()` | 至少一个为真 | `any([1, 0])` | `True` |

## 6.7 程序结构

### 模块

模块就是一个 `.py` 文件，里面放着一组相关的函数和变量。Python 自带的标准库也拆成了很多模块，比如 `math`、`random`、`sys`。程序很大时，可以分成多个文件，每个文件是一个模块。

用 `import` 引入模块。模块名就是文件名去掉 `.py`。

| 写法 | 调用方式 |
| --- | --- |
| `import math` | `math.sqrt(4)` |
| `import math as m` | `m.sqrt(4)`，m 是别名 |
| `from math import sqrt` | `sqrt(4)`，只导入这一个函数 |
| `from math import *` | `sqrt(4)`，导入全部函数 |

`del 模块名` 可以删除已经引入的模块名。

```python
import math
import math as m
from math import sqrt
print(math.sqrt(16), m.sqrt(16), sqrt(16))  # 输出：4.0 4.0 4.0
```

常见错误：写了 `from math import sqrt`，却调用 `math.sqrt()`。这种导入方式没有引入 `math` 这个名字，会报 `NameError`。反过来，只写了 `import math` 就直接调用 `sqrt()`，同样报错。

自己写的模块也一样。作业 2-4中，area 是 tri 模块里的函数。执行 `from tri import area` 之后，应该直接写 `area()`。写 `tri.area()` 会报 `NameError: name 'tri' is not defined`，因为这种导入方式只引入了 area，没有引入 tri。`tri.area()` 是 `import tri` 之后的写法。

### 自己写模块

把下面两个文件放在同一个文件夹里。

```text
# 文件 triangle.py
import math

def area(a, b, c):
    s = (a + b + c) / 2
    return math.sqrt(s * (s - a) * (s - b) * (s - c))
```

```text
# 文件 area.py
import triangle

print(triangle.area(3, 4, 5))
```

运行 `area.py`，输出：

```text
6.0
```

`import triangle` 会执行 triangle.py 中的代码，于是得到函数 area。调用时要写 `模块名.函数名`。`dir(triangle)` 可以列出模块中有哪些名字。

如果两个文件不在同一个文件夹，Python 会找不到模块。Python 查找模块的文件夹列表保存在 `sys.path` 中，可以把模块所在的文件夹加进去。

### __name__ 和 "__main__"

每个模块都有一个变量 `__name__`（前后各两个下划线）：

- 文件被直接运行时，`__name__` 的值是 `"__main__"`。
- 文件被别的程序 `import` 时，`__name__` 的值是模块名。

利用这一点，可以让一段代码“直接运行时执行，被导入时不执行”。

```text
# 文件 factorial.py
def fac(n):
    f = 1
    for i in range(1, n + 1):
        f = f * i
    return f

print(__name__)
if __name__ == "__main__":
    print(fac(5))
```

```text
# 文件 main.py
from factorial import fac

if __name__ == "__main__":
    print(fac(6))
```

直接运行 factorial.py，输出：

```text
__main__
120
```

运行 main.py，输出：

```text
factorial
720
```

运行 main.py 时，导入 factorial 会执行它的代码。`print(__name__)` 输出 `factorial`。factorial.py 中的 `if` 条件不成立，`print(fac(5))` 不执行。回到 main.py，它自己是直接运行的，条件成立，输出 720。

### 包

包是一个文件夹，里面放着多个模块，用来组织更大的项目。模块把相关的函数组织到一个文件里，包把相关的模块组织到一个文件夹里。

传统的包文件夹里要有一个 `__init__.py` 文件，可以是空文件。第一次导入包时，Python 会执行它。导入包里的模块写成 `import 包名.模块名`，调用函数写成 `包名.模块名.函数名()`。

### sys 模块和命令行参数

`sys` 模块提供和 Python 运行环境有关的功能。常用的有：

| 名字 | 作用 |
| --- | --- |
| `sys.argv` | 命令行参数列表 |
| `sys.path` | 查找模块的文件夹列表 |
| `sys.stdin`、`sys.stdout` | 标准输入、标准输出 |
| `sys.exit()` | 结束程序 |

命令行参数是运行程序时写在文件名后面的值。它是不用 `input()` 给程序传数据的另一种方法。`sys.argv[0]` 是程序文件名，`sys.argv[1]` 是第一个参数，依次类推。参数都是字符串。

```text
# 文件 mul.py
import sys
print(sys.argv[0])
print(sys.argv[1])
print(sys.argv[2])
print(int(sys.argv[1]) * int(sys.argv[2]))
```

在命令行执行 `python mul.py 2 6`，输出：

```text
mul.py
2
6
12
```

参数是字符串，所以相乘前要用 `int()` 转换。不转换的话，`'2' * '6'` 会报 `TypeError`。

## 课件补充：回调函数

### 回调函数是什么

回调函数是作为实参交给另一个函数的函数。接收它的函数在需要的时候调用它。

关键在于“谁来调用”：回调函数是你写的，但不由你调用，而是由接收它的函数调用。

最常见的例子是 `sorted()` 的 `key`：

```python
students = [('江幸', 89, 15), ('方鹏', 80, 14), ('陈可', 85, 14)]
print(sorted(students, key=lambda s: s[2]))
```

输出：

```text
[('方鹏', 80, 14), ('陈可', 85, 14), ('江幸', 89, 15)]
```

这里 `lambda s: s[2]` 是回调函数。我们只是把它交给 sorted。sorted 排序时，会对每个学生调用它一次，取出年龄作为比较依据。

### 自己写一个接收回调函数的函数

```python
def apply_twice(func, value):
    return func(func(value))

def add_one(x):
    return x + 1

print(apply_twice(add_one, 3))  # 输出：5
print(apply_twice(lambda x: x * 2, 3))  # 输出：12
```

1. 第一次调用把 add_one 传给形参 func。注意传的是 `add_one`，没有括号。
2. apply_twice 内部先算 `func(3)`，即 add_one(3) = 4。
3. 再算 `func(4)`，得 5。
4. 第二次传入的是 lambda 函数，3 先变成 6，再变成 12。

常见错误：写成 `apply_twice(add_one(), 3)`。加了括号就是先调用 add_one，而它缺少参数，会报 `TypeError`。

### 例：寻找最常被一起购买的两种商品

下面每一行是一个顾客的购买记录：1 表示买了这种商品，0 表示没买。要找出被同时购买次数最多的两种商品。

```python
buyrecord = [['商品0', '商品1', '商品2', '商品3'],
             [0, 1, 1, 0], [0, 0, 0, 1], [1, 1, 0, 0], [0, 1, 1, 1],
             [1, 1, 1, 0], [0, 1, 1, 0], [1, 1, 0, 1], [1, 1, 1, 1]]
lst = [(i, j) for i in range(4) for j in range(i + 1, 4)]
total = []
for k in lst:
    num = 0
    for row in buyrecord[1:]:
        if row[k[0]] + row[k[1]] == 2:
            num = num + 1
    total.append((k[0], k[1], num))
print(lst)
print(total)
goods = max(total, key=lambda x: x[2])
print('商品{}和商品{}同时购买的次数最多，是{}次'.format(*goods))
```

输出：

```text
[(0, 1), (0, 2), (0, 3), (1, 2), (1, 3), (2, 3)]
[(0, 1, 4), (0, 2, 2), (0, 3, 2), (1, 2, 5), (1, 3, 3), (2, 3, 2)]
商品1和商品2同时购买的次数最多，是5次
```

运行过程：

1. lst 列出所有商品对。j 从 i + 1 开始，所以不会出现 (1, 0) 这样的重复，也不会出现 (1, 1)。
2. 对每一对商品，逐行检查。两种都买了，两个数之和才等于 2，计数加 1。`buyrecord[1:]` 跳过第一行的商品名。
3. total 中每个元组是 (商品甲, 商品乙, 次数)。
4. `max(total, key=lambda x: x[2])` 中的 lambda 是回调函数。max 用它取出每个元组的次数来比较，返回次数最大的元组 (1, 2, 5)。
5. `format(*goods)` 把元组拆成 3 个参数，依次填入 3 个花括号。

课件用一行嵌套的列表推导式算出 total，这里拆成了两层循环，结果相同。

## 本章小结

- 用 `def` 定义函数，定义时不执行函数体，调用时才执行；函数必须先定义再调用。
- 形参是定义时括号里的名字，实参是调用时传入的值；传参可以按位置，也可以按名字（关键字参数），位置参数必须写在关键字参数前面。
- 带默认值的形参要放在后面；默认值只在定义时计算一次，用列表作默认值会在多次调用间累积。
- `*args` 把多余的位置参数收集成元组，`**kwargs` 把多余的关键字参数收集成字典；调用时的 `*`、`**` 则是拆包。
- 函数原地修改可变实参（如列表的 `append`）会影响调用者，给形参重新赋值则不会。
- 没有 `return` 或 `return` 后不写值时，函数返回 `None`；`print` 只是输出，不能代替 `return`。
- 函数内赋值的变量是局部变量，函数外赋值的是全局变量；在函数里给全局变量重新赋值必须先写 `global`。
- 递归函数必须有终止条件，并且每次调用都让问题变小；可以用字典记住算过的结果，避免重复计算。
- 处理层数不定的嵌套列表时，递归函数多带一个层数参数，遇到子列表就层数加 1 再递归；`return` 写在循环体里时，循环只执行一次函数就结束。
- PTA 函数题只写函数定义，读入和输出由裁判测试程序完成；函数里不要写 `input()` 和多余的 `print()`，要用 `return` 返回结果。
- `sorted()` 返回新列表，`key` 指定按什么排序，`reverse=True` 表示降序；`map()`、`zip()` 的结果要用 `list()` 转换才能直接看到。
- 回调函数是作为实参传给另一个函数、由对方调用的函数，`sorted`、`max` 的 `key` 就是典型例子。

<div class="chapter-links"><a href="./chapter-05.html">← 第5章</a><a href="./chapter-07.html">第7章 →</a></div>
