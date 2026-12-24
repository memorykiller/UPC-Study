[课程目录](../README.md) · [仓库首页](../../README.md) · [教师课件](教师课件/README.md)

# 数据结构 · 二分查找第一个不小于目标值的位置

在升序数组 `[1, 3, 3, 7]` 中找第一个不小于 3 的元素，下标从 0 开始。遇到相等的元素就返回，可能会错过左边的另一个 3。

## 用左闭右开区间写

```c
int lower_bound_index(const int a[], int n, int target) {
    int left = 0, right = n;
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (a[mid] < target)
            left = mid + 1;
        else
            right = mid;
    }
    return left;
}
```

每轮开始时，left 左边都小于目标值，right 及其右边的数组元素都大于等于目标值。相等时把 right 移到 mid，保留这个候选位置，继续检查左侧。

| 查找区间 | mid | 中间值 | 下一步 |
| --- | --- | --- | --- |
| [0, 4) | 2 | 3 | right = 2 |
| [0, 2) | 1 | 3 | right = 1 |
| [0, 1) | 0 | 1 | left = 1 |

最后返回 1。时间复杂度为 O(log n)，额外空间为 O(1)。

## 提交前测四组边界

| 数组 | 目标 | 返回值 |
| --- | --- | --- |
| 空数组 | 3 | 0 |
| [3, 3] | 3 | 0 |
| [1, 3, 3, 7] | 4 | 3 |
| [1, 3, 3, 7] | 9 | 4 |

返回 n 表示没有符合条件的元素，此时不能访问 a[n]。
