[返回首页](../README.md)

# 软件工程学习指南

## C++ 从安装到第一次调试

Windows 10/11 x64。五页讲清 Dev-C++、VS Code 和机房常用的 Code::Blocks 怎么安装、配置、运行和打断点。最后一页列出 Git、CMake、Python、IntelliJ IDEA 等常用工具。

- [下载互动网页版](https://github.com/memorykiller/UPC-Study/raw/refs/heads/main/%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B%E5%AD%A6%E4%B9%A0%E6%8C%87%E5%8D%97/UPC-Cpp-Guide.html)，保存后用浏览器打开，可按实际路径生成 VS Code 配置。
- [查看五页 PDF](UPC-Cpp-Guide.pdf)
- [下载练习包](https://github.com/memorykiller/UPC-Study/raw/refs/heads/main/%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B%E5%AD%A6%E4%B9%A0%E6%8C%87%E5%8D%97/UPC-Lab.zip)，解压后打开 UPC-Lab 文件夹。

## 第一次独立运行 C++ 程序

1. 在电脑上[下载例题包](https://github.com/memorykiller/UPC-Study/raw/refs/heads/main/%E5%AD%A6%E6%A0%A1%E8%AF%BE%E7%A8%8B%E5%A4%8D%E4%B9%A0%E8%B5%84%E6%96%99/C%2B%2B/%E6%9C%9F%E6%9C%AB%E5%A4%8D%E4%B9%A0/CPP-Examples.zip)，先解压。用已配置编译器的 IDE 打开 case01.cpp，单独编译这一个文件，标准选 C++17。
2. 在运行窗口输入下面三行，最后按回车。

```text
2
3 4
-1 5
```

应分两行输出 7 和 4。第一行的 2 代表两组数据。将它改成 3 再试，程序会等待第三组。补上 0 0，观察输出。

## 不知道错在哪时

| 现象 | 先做什么 |
| --- | --- |
| 找不到编译器 | 检查 IDE 的编译器设置。安装编辑器本身并不代表已有编译器。 |
| 多个 main | 新建空项目，只加入当前一道题的文件。 |
| 窗口一直等待 | 数清组数和每组数据，检查循环是否推进。 |
| 样例通过但提交失败 | 测一次 0、负数、相同值和最大长度，再检查额外提示语与换行。 |

[继续做 30 道例题](../学校课程复习资料/C++/期末复习/README.md) · [分享排错经验](../CONTRIBUTING.md)