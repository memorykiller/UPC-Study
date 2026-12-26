[课程目录](../README.md) · [仓库首页](../../README.md) · [教师课件](教师课件/README.md)

# C++

## [期末机考复习](期末复习/README.md)

从基础输入输出到结构体与类，按 10 类机考题型整理。每道例题配有完整程序、样例推演和边界测试。

[下载 PDF](https://github.com/memorykiller/UPC-Study/raw/refs/heads/main/%E5%AD%A6%E6%A0%A1%E8%AF%BE%E7%A8%8B%E5%A4%8D%E4%B9%A0%E8%B5%84%E6%96%99/C%2B%2B/%E6%9C%9F%E6%9C%AB%E5%A4%8D%E4%B9%A0/CPP-Review.pdf) · [下载离线网页](https://github.com/memorykiller/UPC-Study/raw/refs/heads/main/%E5%AD%A6%E6%A0%A1%E8%AF%BE%E7%A8%8B%E5%A4%8D%E4%B9%A0%E8%B5%84%E6%96%99/C%2B%2B/%E6%9C%9F%E6%9C%AB%E5%A4%8D%E4%B9%A0/CPP-Review.html) · [下载源码包](https://github.com/memorykiller/UPC-Study/raw/refs/heads/main/%E5%AD%A6%E6%A0%A1%E8%AF%BE%E7%A8%8B%E5%A4%8D%E4%B9%A0%E8%B5%84%E6%96%99/C%2B%2B/%E6%9C%9F%E6%9C%AB%E5%A4%8D%E4%B9%A0/CPP-Examples.zip)

## 为什么 getline 读到的是空行？

假设第一行输入数字 3，第二行输入 `Hello World`。用 `std::cin >> n` 读完数字后，第一行的换行符还在输入流里。紧接着调用 `std::getline` 就会读到这个换行符，返回空字符串。

如果数字单独占一行，可以先跳过这一行剩余的内容，再读取下一行。

```cpp
#include <iostream>
#include <limits>
#include <string>

int main() {
    int n;
    std::string line;
    if (!(std::cin >> n)) return 1;
    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
    if (!std::getline(std::cin, line)) return 1;
    std::cout << n << " [" << line << "]\n";
}
```

**动手试试**　把代码保存为 `input.cpp`，编译运行，分两行输入 3 和 Hello World。预期输出为 `3 [Hello World]`。删去 ignore 那行再试，观察输出有什么变化。

如果数字和文字在同一行，ignore 会连文字一起丢掉。这种情况下可以直接用 getline 读取该行剩余内容，注意开头可能有空格。
