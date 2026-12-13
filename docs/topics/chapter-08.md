---
title: 第8章 类和对象
eyebrow: CHAPTER 08
chapter: true
code: 第8章
---

<div class="chapter-source">依据第8章课件整理。理论考试只考 8.1、8.2，8.3、8.4、8.5 不考；本章不考编程题。</div>

## 8.1 类和对象的概念

### 类和对象是什么

**类**是一种“模板”，规定了一类东西有哪些数据、能做哪些事。**对象**是按照这个模板造出来的一个具体的东西。

打个比方：“学生”是一个类，它规定每个学生都有姓名、学号。“学号 317000010 的王同学”是一个对象，他有自己具体的姓名和学号。一个类可以造出很多对象，它们结构相同，数据各不相同。

用类和对象来组织程序，叫作**面向对象程序设计**，英文缩写 OOP。它把数据和处理数据的操作放在一起，方便代码重复使用。课件还提到另外两种组织方式：面向过程程序设计和面向函数程序设计。Python、Java、C++ 都支持面向对象编程；C 语言通常归为面向过程的语言，这一点在作业里考过。

Python 完整支持面向对象的基本功能，包括封装、继承、多态（这些在 8.4、8.5 简单介绍）。

### 我们早就在用对象了

在 Python 中，**一切都是对象**：数字、字符串、列表、元组、字典、集合、range 对象都是对象，函数和类本身也是对象。

前面学过的 `int`、`float`、`bool`、`str`、`list`、`tuple`、`dict`、`set` 都是类，也叫**类型**。`3`、`[5.7, "a"]`、`{1: 4, 2: 5}` 都是对象。用 `type()` 可以查看一个对象属于哪个类：

```python
s1 = str(123)
s2 = "abc"
print(type(s1), type(s2))
print(s1.isnumeric(), s2.isnumeric())
print(type(3), type([5.7, "a"]), type({1: 4, 2: 5}))
```

```text
<class 'str'> <class 'str'>
True False
<class 'int'> <class 'list'> <class 'dict'>
```

`s1` 和 `s2` 都是 `str` 类的对象，内容不同。它们都能调用 `isnumeric()`，因为这个方法是 `str` 类提供的。

课件说对象有三个要素：

| 要素 | 含义 | 查看方法 |
| --- | --- | --- |
| id | 身份，对象在内存中的编号，区分“是不是同一个对象” | `id(x)` |
| type | 类型，对象属于哪个类 | `type(x)` |
| value | 值，对象里存的内容 | 直接打印 `x` |

### 属性和方法

类里面有两种东西：

- **属性**：对象带着的数据。例如一个学生的姓名。
- **方法**：对象能做的操作，写法就是定义在类里面的函数。例如列表的 `append()`、`sort()`。

属性和方法统称类的**成员**。访问成员用圆点 `.`：

```text
对象.属性
对象.方法(参数)
```

调用方法必须加圆括号。只写方法名、不加括号，得到的是方法本身，方法并没有执行。作业里考过这一点：

```python
c = "A"
m = c.lower
print(m == "a")   # 输出：False
print(c.lower())  # 输出：a
```

`c.lower` 只是拿到了 `lower` 这个方法，不是字符串 `"a"`，所以和 `"a"` 比较结果是 `False`。加上括号 `c.lower()`，方法才真正执行，得到 `"a"`。

### 对象调用方法，本质是类调用方法

方法定义在类里。对象调用方法时，Python 会去它的类里找这个方法，并把对象自己交给方法。

```python
lst = [4, 97, 7, 34, -1]
lst.sort()
print(lst)

lst2 = [3, 1, 2]
list.sort(lst2)
print(lst2)

d = {"a": 1}
print(d.keys(), dict.keys(d))
```

```text
[-1, 4, 7, 34, 97]
[1, 2, 3]
dict_keys(['a']) dict_keys(['a'])
```

`lst.sort()` 和 `list.sort(lst)` 效果完全相同。`d.keys()` 和 `dict.keys(d)` 也一样。一般规律是：

```text
对象.方法(其他参数)   相当于   类.方法(对象, 其他参数)
```

这里的“类”是这个对象所属的类。这条规律是理解 8.2 中 `self` 的关键。

### 名字空间

**名字空间**可以理解为一个“名字登记表”，记录着某个范围里有哪些名字。课件指出：

- 每个类有自己的名字空间，里面登记着类的成员。
- 每个对象也有自己的名字空间。

`dir()` 函数可以列出一个类或对象能访问的所有名字。列表对象能访问 `append` 等方法，因为这些方法来自 `list` 类：

```python
print("append" in dir(list))
print("append" in dir([1, 2]))
```

```text
True
True
```

同一个类的不同对象，方法一般相同（都来自类），属性的值可以不同（各自保存）。

### 术语对照

| 术语 | 含义 |
| --- | --- |
| 类（class） | 定义属性和方法的模板 |
| 对象（object） | 用类创建出来的具体个体 |
| 实例（instance） | 和“对象”基本同义，强调“它是某个类的实例” |
| 属性 | 对象中保存的数据，也叫数据成员、成员变量 |
| 方法 | 定义在类中的函数，也叫方法成员、成员方法 |

“s1 是 Student 类的实例”和“s1 是 Student 类的对象”说的是同一件事。用类创建对象的过程叫**实例化**。

## 8.2 类和对象的创建

内置的类不够用时，可以自己定义类。下面用一个“学生”类贯穿本节。

### 定义类

```python
class Student:
    def __init__(self, name, number):
        self.name = name
        self.number = number

    def getInfo(self):
        print(self.name, self.number)

s1 = Student("wang", "317000010")
s2 = Student("zhang", "317000011")
s1.getInfo()
s2.getInfo()
print(s1.name, s2.name)
```

```text
wang 317000010
zhang 317000011
wang zhang
```

定义类的格式：

- 以关键字 `class` 开头，后面是空格、类名、冒号。
- 换行后，类里面的内容要缩进，和函数体一样。
- 类里面用 `def` 定义方法。写法和普通函数一样，但第一个参数是 `self`。
- 类名习惯首字母大写，如 `Student`。

这个 `Student` 类有两个方法：`__init__` 和 `getInfo`。每个学生对象有两个属性：`name` 和 `number`。

### 创建对象

写成“类名(参数)”，就创建了一个对象：

```python
s1 = Student("wang", "317000010")
```

这一行执行时发生了三件事：

1. Python 先创建一个空的 `Student` 对象。
2. 自动调用 `__init__` 方法。这个新对象传给 `self`，`"wang"` 传给 `name`，`"317000010"` 传给 `number`。
3. `__init__` 中执行 `self.name = name`，给这个对象添加属性 `name`，值是 `"wang"`；`number` 同理。

最后，这个对象赋给变量 `s1`。

`s2 = Student("zhang", "317000011")` 再走一遍同样的过程，造出另一个对象。`s1` 和 `s2` 是两个独立的对象，各自保存自己的 `name` 和 `number`。所以 `s1.name` 是 `wang`，`s2.name` 是 `zhang`。

### 构造方法 `__init__`

`__init__` 叫**构造方法**。名字前后各有两个下划线。它的特点：

- 创建对象时**自动调用**，不需要手动写 `s1.__init__(...)`。
- 用来给新对象设置属性和初始值。
- 创建对象时括号里写的参数，会传给 `__init__` 中 `self` 后面的参数。
- **不能有返回值**。它的任务是把对象“装配”好，对象本身由“类名(参数)”这个表达式交给你。

可以加一句 `print` 观察它什么时候被调用：

```python
class Student:
    def __init__(self, name):
        print("__init__ 被调用了")
        self.name = name

s1 = Student("wang")
print(s1.name)
```

```text
__init__ 被调用了
wang
```

程序里没有直接写 `__init__(...)`，但创建对象时它自动执行了。

在 `__init__` 里写 `return` 返回一个值，会报错：

```python
class Student:
    def __init__(self, name):
        self.name = name
        return self
s1 = Student("wang")
```

报错的最后一行是：

```text
TypeError: __init__() should return None, not 'Student'
```

创建对象时，参数个数要和 `__init__` 中除 `self` 以外的参数个数一致。少传参数会报错：

```python
class Student:
    def __init__(self, name):
        self.name = name

s1 = Student()
```

报错的最后一行是：

```text
TypeError: Student.__init__() missing 1 required positional argument: 'name'
```

### self 参数

`self` 代表**当前正在操作的那个对象**。

前面讲过，`对象.方法(参数)` 相当于 `类.方法(对象, 参数)`。所以执行 `s1.getInfo()` 时，Python 实际执行的是 `Student.getInfo(s1)`，把 `s1` 交给了第一个参数 `self`。

```python
class Student:
    def __init__(self, name, number):
        self.name = name
        self.number = number

    def getInfo(self):
        print(self.name, self.number)

s1 = Student("wang", "317000010")
s1.getInfo()
Student.getInfo(s1)
```

```text
wang 317000010
wang 317000010
```

两种调用结果相同。在 `getInfo` 内部，`self` 就是 `s1`，所以 `self.name` 就是 `s1.name`。调用 `s2.getInfo()` 时，`self` 就是 `s2`。同一个方法，靠 `self` 区分是在处理哪个对象。

关于 `self` 的规则：

- 实例方法的第一个参数必须留给对象，按惯例命名为 `self`。`self` 不是关键字，换成别的名字也能运行，但大家都写 `self`。
- 在方法内部访问对象的属性，要写 `self.属性名`。
- 通过对象调用方法时，**不用**给 `self` 传值，Python 自动传。
- 通过类调用方法时，要手动把对象传给 `self`，如 `Student.getInfo(s1)`。

### 属性和方法一起用

给 `Student` 加上成绩，以及两个方法：判断是否及格、加分。

```python
class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    def passed(self):
        return self.score >= 60

    def addScore(self, n):
        self.score = self.score + n

s1 = Student("wang", 55)
s2 = Student("zhang", 80)
print(s1.passed(), s2.passed())
s1.addScore(10)
print(s1.score, s2.score)
print(s1.passed())
```

```text
False True
65 80
True
```

运行过程：

1. 创建两个对象，`s1` 的成绩是 55，`s2` 的成绩是 80。
2. `s1.passed()` 中 `self` 是 `s1`，`55 >= 60` 为 `False`。`s2.passed()` 中 `self` 是 `s2`，结果为 `True`。
3. `s1.addScore(10)`：`self` 是 `s1`，`n` 是 10。`self.score` 从 55 变成 65。
4. 只改了 `s1` 的成绩，`s2` 仍是 80。每个对象的属性是各自独立的。
5. `s1` 的成绩已经是 65，再判断就及格了。

调用 `s1.addScore(10)` 时只写了一个参数 `10`，但方法定义中有两个参数 `self, n`。`self` 由 Python 自动传入，`10` 传给 `n`。

### 判断对象属于哪个类

`isinstance(对象, 类)` 判断一个对象是不是某个类的实例：

```python
class Student:
    def __init__(self, name):
        self.name = name

s1 = Student("wang")
print(isinstance(s1, Student))  # 输出：True
print(isinstance(s1, str))      # 输出：False
```

### 常见错误

忘记写 `self.`。下面的 `__init__` 中写的是 `name = name`，这只是给方法内部的一个临时变量赋值，方法结束就没了，对象并没有得到 `name` 属性：

```python
class Student:
    def __init__(self, name):
        name = name

s1 = Student("wang")
print(s1.name)
```

报错的最后一行是：

```text
AttributeError: 'Student' object has no attribute 'name'
```

在其他方法里直接写属性名，也会出错。属性属于对象，要通过 `self` 访问：

```python
class Student:
    def __init__(self, name):
        self.name = name

    def getInfo(self):
        print(name)

s1 = Student("wang")
s1.getInfo()
```

报错的最后一行是：

```text
NameError: name 'name' is not defined. Did you mean: 'self.name'?
```

定义方法时漏写 `self` 参数。调用 `s1.getInfo()` 时 Python 仍会自动把 `s1` 传进去，可方法不接收参数，于是报错：

```python
class Student:
    def getInfo():
        print("hello")

s1 = Student()
s1.getInfo()
```

报错的最后一行是：

```text
TypeError: Student.getInfo() takes 0 positional arguments but 1 was given
```

错误信息说“方法接收 0 个参数，却收到了 1 个”，多出来的那个就是自动传入的对象。

其他容易记错的地方：

- 通过对象调用方法时，自己又给 `self` 传了一个值，导致参数多了一个。
- 把 `__init__` 写成 `_init_` 或 `__int__`。名字写错，它就不会在创建对象时自动执行。
- 以为 `__init__` 可以返回值。

## 8.3 使用对象编写程序

本节不在考试范围内，只做简单介绍。

课件用两个例子说明如何用类组织程序：先想清楚对象要保存哪些数据（写成属性），再想清楚要对这些数据做什么（写成方法）。

第一个例子是计算身体质量指数 BMI：体重（千克）除以身高（米）的平方。下面是简化版，课件版本还有年龄、判断胖瘦的 `getStatus()` 方法和一组读取属性的方法：

```python
class BMI:
    def __init__(self, name, weight, height):
        self.name = name
        self.weight = weight
        self.height = height

    def getBMI(self):
        return round(self.weight / (self.height * self.height), 2)

b = BMI("赵四", 70, 1.75)
print(b.name, b.getBMI())  # 输出：赵四 22.86
```

第二个例子是三维向量类。类中定义了 `__add__`、`__sub__`、`__mul__` 等特殊方法后，向量对象就可以直接用 `+`、`-`、`*` 计算：

```python
class Vector3:
    def __init__(self, x=0, y=0, z=0):
        self.X = x
        self.Y = y
        self.Z = z

    def __add__(self, n):
        return Vector3(self.X + n.X, self.Y + n.Y, self.Z + n.Z)

    def show(self):
        print((self.X, self.Y, self.Z))

v1 = Vector3(1, 2, 3)
v2 = Vector3(4, 5, 6)
(v1 + v2).show()  # 输出：(5, 7, 9)
```

`v1 + v2` 会自动调用 `v1.__add__(v2)`，返回一个新的向量。课件中还有一个 `add3()` 方法，它直接修改对象自己的坐标，不返回新对象。这是两种不同的设计：一种产生新对象，一种修改原对象。课件代码中类名拼作 `Vecter3`，这里写作 `Vector3`。

## 8.4 封装

本节不在考试范围内，只做简单介绍。

**封装**是把数据和操作数据的方法组合成一个类，对外只提供必要的使用方式，尽量隐藏内部细节。

### 类属性和实例属性

- **实例属性**：属于某一个对象，一般在 `__init__` 中用 `self.属性名` 定义。每个对象各有一份。
- **类属性**：属于整个类，写在类中、所有方法之外。所有对象共用一份。

课件的例子：

```python
class Car:
    price = 100000

    def __init__(self, c):
        self.color = c

car1 = Car("Red")
car2 = Car("Blue")
print(car1.color, Car.price)
Car.price = 110000
car1.color = "Yellow"
print(car2.color, Car.price, car2.price)
print(car1.color, Car.price, car1.price)
```

```text
Red 100000
Blue 110000 110000
Yellow 110000 110000
```

`price` 是类属性，通过 `Car.price` 修改后，两个对象读到的都是新值。`color` 是实例属性，修改 `car1.color` 不影响 `car2`。

通过对象读属性时，Python 先在对象自己身上找，找不到再去类里找。但通过对象**赋值**时，是给这个对象新建一个实例属性，不会改动类属性：

```python
class Car:
    price = 100000

car1 = Car()
car2 = Car()
car1.price = 90000
print(car1.price, car2.price, Car.price)  # 输出：90000 100000 100000
```

### 以下划线开头的名字

| 写法 | 含义 |
| --- | --- |
| `_xxx` | 约定为内部使用，外部不应该直接用，但并不禁止访问 |
| `__xxx` | Python 会在内部把名字改掉，所以不能在类的外部用 `对象.__xxx` 直接访问到它 |
| `__xxx__` | 系统定义的特殊成员，如 `__init__`，自己不要随意创建这种名字 |

课件的例子：

```python
class A:
    def __init__(self):
        self.__y = 1

    def getY(self):
        return self.__y

a = A()
a.__y = 45
print(a.getY(), a.__y)  # 输出：1 45
```

类内部的 `self.__y` 已经被 Python 改名。在外部写 `a.__y = 45`，只是新建了一个真的叫 `__y` 的属性，类内部的那个仍然是 1。

### 类方法和静态方法

- **类方法**：前面加 `@classmethod`，第一个参数习惯写 `cls`，代表类本身。适合处理和整个类有关的数据。
- **静态方法**：前面加 `@staticmethod`，不自动接收对象或类。和类关系不大，只是放在类里方便管理。

```python
class A:
    count = 0

    def __init__(self):
        A.count += 1

    @classmethod
    def kids(cls):
        print("A有", cls.count, "个对象")

class Advise:
    @staticmethod
    def commercial():
        print("这是广告")

one = A()
two = A()
A.kids()
Advise.commercial()
```

```text
A有 2 个对象
这是广告
```

课件还提到 `pass` 语句。它什么都不做，用来“占位”。例如暂时还没想好怎么写类、函数或 `if` 分支，可以先写 `pass`，保证语法正确。另外，在 IDLE 里输入对象名后加一个圆点，稍等会自动列出它的公开成员。

## 8.5 继承和多态

本节不在考试范围内，只做简单介绍。

**继承**是在已有的类的基础上定义新类。原来的类叫父类，新类叫子类。子类自动拥有父类的属性和方法，还可以添加新的内容。定义时把父类名写在子类名后的括号里。

子类的 `__init__` 中可以用 `super().__init__(...)` 调用父类的构造方法，让父类先把它负责的属性设置好：

```python
class Car:
    def __init__(self, name):
        self.name = name

class ECar(Car):
    def __init__(self, name):
        super().__init__(name)
        self.battery_size = 300

car = ECar("曹操专车")
print(car.name, car.battery_size)  # 输出：曹操专车 300
```

`ECar` 继承了 `Car`。`name` 由父类的 `__init__` 设置，`battery_size` 是子类新加的。课件中还有一个例子：继承内置的 `list` 类，增加一个随机选取元素的方法。

**多态**是指同一个符号或同一个方法名，用在不同类型的对象上，可以完成不同的功能。例如 `+`：

```python
print(12 + 6, "12" + "6")  # 输出：18 126
print(int.__add__(3, 2))   # 输出：5
```

对整数，`+` 是加法；对字符串，`+` 是拼接。运算符背后其实是方法：`3 + 2` 会调用 `int` 类的 `__add__` 方法。一个类自己定义 `__add__` 等方法，让运算符对自己的对象生效，叫作**运算符重载**，8.3 的向量类就是这样做的。

## 本章小结

- 类是定义属性和方法的模板，对象是用类创建出来的具体个体，“对象”和“实例”基本同义。
- Python 中一切都是对象，`int`、`str`、`list`、`dict` 等内置类型都是类，用 `type()` 查看对象的类。
- 对象有三个要素：id（身份）、type（类型）、value（值）。
- 用圆点访问成员：`对象.属性`、`对象.方法()`；调用方法必须加括号。
- `对象.方法(参数)` 相当于 `类.方法(对象, 参数)`。
- 用 `class 类名:` 定义类，用“类名(参数)”创建对象。
- 构造方法 `__init__` 在创建对象时自动调用，用来设置属性，不能有返回值。
- `self` 代表当前对象，是实例方法的第一个参数；通过对象调用方法时由 Python 自动传入。
- 在方法中访问属性要写 `self.属性名`，漏写 `self.` 是最常见的错误。
- 同一个类的不同对象共用方法，但属性各自独立；`isinstance()` 可以判断对象是否属于某个类。

<div class="chapter-links"><a href="./chapter-07.html">← 第7章</a><a href="./">全部章节 →</a></div>
