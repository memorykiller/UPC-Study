[课程目录](../README.md) · [仓库首页](../../README.md) · [教师课件](教师课件/README.md)

# 数据库 · 没有选课记录的同学去哪了？

练习用两张表。学生表 students 有两行，id 分别为 1 和 2。选课表 enrollments 有两行，student_id 都是 1，course_id 分别为 10 和 20。

**目标**　统计每位同学的选课数，没选课也要显示 0。

```sql
SELECT s.id, COUNT(e.course_id) AS course_count
FROM students AS s
LEFT JOIN enrollments AS e ON s.id = e.student_id
GROUP BY s.id
ORDER BY s.id;
```

| id | course_count |
| --- | --- |
| 1 | 2 |
| 2 | 0 |

- 用 INNER JOIN 会漏掉 2 号同学。
- LEFT JOIN 会给 2 号同学保留一行，右表字段为 NULL。COUNT(*) 会把这一行也算上，COUNT(e.course_id) 则只统计非空课程编号。这里假设课程编号非空且每人每门课只记录一次。

## 自测

如果只统计课程 10，同时保留没选这门课的同学，筛选条件应该放在哪里？

<details>
<summary>查看答案</summary>

在 ON 条件后追加 `AND e.course_id = 10`。如果写进 WHERE，右表没有匹配记录的行也会被过滤掉。两位同学的计数应分别为 1 和 0。

</details>
