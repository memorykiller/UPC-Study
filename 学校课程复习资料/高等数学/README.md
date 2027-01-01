[课程目录](../README.md) · [仓库首页](../../README.md) · [教师课件](教师课件/README.md)

# 高等数学

## [高数 2-1 历年期末真题与参考答案](历年真题/高数2-1/README.md)

第一学期，覆盖 18 个学年。[用手机查卷](https://memorykiller.github.io/UPC-Study/#gaoshu) · [直接打开 2024–2025 试题](历年真题/高数2-1/2024-2025/2024-2025-试题.pdf)

## 极限里的等价替换

遇到加减法，先看最低次项会不会抵消。

## 一道容易算成零的题

求 $x\to 0$ 时 $\frac{x-\sin x}{x^3}$ 的极限。

如果直接把 $\sin x$ 换成 $x$，分子就变成了零。问题在于两项的一次项刚好抵消，被忽略的三次项决定了结果。

由泰勒展开，

$$
\sin x=x-\frac{x^3}{6}+o(x^3)
$$

因此分子是 $\frac{x^3}{6}+o(x^3)$，除以 $x^3$ 得极限 $\frac16$。

## 自测

求 $\lim_{x\to0}\frac{\tan x-\sin x}{x^3}$。

<details>
<summary>展开看不用泰勒公式的解法</summary>

把分子改写成乘积，再分别求极限。

$$
\frac{\tan x-\sin x}{x^3}
=\frac{\sin x}{x}\cdot\frac{1-\cos x}{x^2}\cdot\frac1{\cos x}
\longrightarrow 1\cdot\frac12\cdot1=\frac12
$$

其中第二项可以用半角公式验证。

</details>
